/* LV-Module – lokale Anmeldung ohne Server (Weg C)
   Zugangsschranke für den Betrieb aus einem Ordner (file://). Kein Schutz gegen jemanden,
   der den Ordner bearbeiten kann – aber Passwort + Microsoft Authenticator für den normalen Start.
   • Benutzer: daten/benutzer.js (window.LV_ZUGANG), Passwörter PBKDF2-SHA256,
     Authenticator-Schlüssel mit dem Passwort bzw. den Wiederherstellungscodes verschlüsselt (AES-GCM).
   • Sitzung: localStorage 'lvZugangSitzung', mit HMAC über den Schlüssel der Installation.
   • In den Modulen (window.LV_ZUGANG_PFLICHT = true) prüft dieses Skript die Sitzung vor dem Anzeigen. */
(function () {
  'use strict';
  const enc = new TextEncoder(), dec = new TextDecoder();
  const b64 = u8 => { let s = ''; u8.forEach(b => { s += String.fromCharCode(b); }); return btoa(s); };
  const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const zufall = n => crypto.getRandomValues(new Uint8Array(n));
  const gleich = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i]; return d === 0; };
  const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  function b32(u8) {
    let bits = ''; u8.forEach(b => { bits += b.toString(2).padStart(8, '0'); });
    let o = ''; for (let i = 0; i < bits.length; i += 5) o += B32[parseInt(bits.slice(i, i + 5).padEnd(5, '0'), 2)];
    return o;
  }
  function unb32(s) {
    s = String(s).toUpperCase().replace(/[^A-Z2-7]/g, '');
    let bits = ''; for (const c of s) bits += B32.indexOf(c).toString(2).padStart(5, '0');
    const o = []; for (let i = 0; i + 8 <= bits.length; i += 8) o.push(parseInt(bits.slice(i, i + 8), 2));
    return new Uint8Array(o);
  }
  const ITER_PW = 310000, ITER_CODE = 120000;
  // 64 Byte: die ersten 32 als Prüfwert (gespeichert), die zweiten 32 als Schlüssel (nie gespeichert)
  async function ableiten(geheim, salt, iter) {
    const k = await crypto.subtle.importKey('raw', enc.encode(geheim), 'PBKDF2', false, ['deriveBits']);
    return new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: iter }, k, 512));
  }
  async function geheimNeu(geheim, iter) {
    const salt = zufall(16);
    const d = await ableiten(geheim, salt, iter);
    return { rec: { salt: b64(salt), iter, hash: b64(d.slice(0, 32)) }, key: d.slice(32) };
  }
  async function geheimPruefen(geheim, rec) {
    if (!rec || !rec.salt) return null;
    const d = await ableiten(geheim, unb64(rec.salt), rec.iter);
    return gleich(d.slice(0, 32), unb64(rec.hash)) ? d.slice(32) : null;
  }
  async function verschluesseln(keyBytes, text) {
    const k = await crypto.subtle.importKey('raw', keyBytes, 'AES-GCM', false, ['encrypt']);
    const iv = zufall(12);
    return b64(iv) + '.' + b64(new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, enc.encode(text))));
  }
  async function entschluesseln(keyBytes, wert) {
    try {
      const [iv, c] = String(wert).split('.');
      const k = await crypto.subtle.importKey('raw', keyBytes, 'AES-GCM', false, ['decrypt']);
      return dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(iv) }, k, unb64(c)));
    } catch (e) { return null; }
  }
  async function hmac(hash, keyBytes, data) {
    const k = await crypto.subtle.importKey('raw', keyBytes, { name: 'HMAC', hash }, false, ['sign']);
    return new Uint8Array(await crypto.subtle.sign('HMAC', k, typeof data === 'string' ? enc.encode(data) : data));
  }
  // TOTP (RFC 6238, 30 s, 6 Stellen, SHA-1) – Microsoft Authenticator
  async function totpCode(geheimnis, schritt) {
    const m = new Uint8Array(8); let x = schritt;
    for (let i = 7; i >= 0; i--) { m[i] = x & 255; x = Math.floor(x / 256); }
    const h = await hmac('SHA-1', unb32(geheimnis), m);
    const o = h[19] & 15;
    const n = (((h[o] & 127) << 24) | (h[o + 1] << 16) | (h[o + 2] << 8) | h[o + 3]) % 1000000;
    return String(n).padStart(6, '0');
  }
  async function totpPruefen(geheimnis, code, letzter) {
    code = String(code || '').replace(/\s+/g, '');
    if (!/^\d{6}$/.test(code)) return null;
    const t = Math.floor(Date.now() / 30000);
    for (let d = -1; d <= 1; d++) {
      const s = t + d;
      if (s <= (letzter || 0)) continue;
      if (await totpCode(geheimnis, s) === code) return s;
    }
    return null;
  }
  const totpGeheimnisNeu = () => b32(zufall(20));
  function codeNormal(c) {
    const s = String(c || '').toUpperCase().replace(/[^0-9A-F]/g, '');
    return s.length === 10 ? s.slice(0, 5) + '-' + s.slice(5) : null;
  }
  function codesNeu() {
    return Array.from({ length: 10 }, () => { const h = Array.from(zufall(5)).map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase(); return h.slice(0, 5) + '-' + h.slice(5); });
  }

  // ─── Module und Rechte ───
  const MODULE = {
    viewer: { name: 'LV-Viewer', praefix: 'lv-viewer' },
    digbtb: { name: 'LV-digBtb', praefix: 'lv-digbtb' },
    abrechner: { name: 'LV-Abrechner', praefix: 'lv-abrechner' },
    gutschrift: { name: 'LV-Gutschrift', praefix: 'lv-gutschrift' },
  };
  // Rolle im Bautagebuch aus den Gruppen ('AG', 'AN', 'AG,AN' oder ''); ältere Benutzerdateien ohne Rolle: nach dem Gruppennamen
  const ROLLE_STD = { auftraggeber: 'AG', gutschrift: 'AG', baustelle: 'AN', abrechnung: 'AN' };
  function gruppenRolle(g) { return g.rolle !== undefined ? (g.rolle === 'AG' || g.rolle === 'AN' ? g.rolle : '') : (ROLLE_STD[String(g.name || '').toLowerCase()] || ''); }
  function rolleVon(db, u) {
    const r = new Set();
    (u.gruppen || []).forEach(gid => { const g = (db.gruppen || []).find(x => x.id === gid); const x = g && gruppenRolle(g); if (x) r.add(x); });
    return ['AG', 'AN'].filter(x => r.has(x)).join(',');
  }
  function moduleVon(db, u) {
    if (u.admin) return Object.keys(MODULE);
    const r = new Set();
    (u.gruppen || []).forEach(gid => { const g = (db.gruppen || []).find(x => x.id === gid); if (g) (g.module || []).forEach(m => { if (MODULE[m]) r.add(m); }); });
    return Object.keys(MODULE).filter(m => r.has(m));
  }

  // ─── Sitzung ───
  const SK = 'lvZugangSitzung';
  const LEERLAUF_MIN = 60, MAX_STUNDEN = 12;
  async function sitzungSig(db, s) {
    return b64(await hmac('SHA-256', unb64(db.schluessel), [s.uid, s.sv, s.seit, (s.module || []).join(','), db.id].join('|')));
  }
  function sitzungLesen() { try { return JSON.parse(localStorage.getItem(SK) || 'null'); } catch (e) { return null; } }
  function sitzungSchreiben(s) { try { localStorage.setItem(SK, JSON.stringify(s)); return true; } catch (e) { return false; } }
  function sitzungEnde() { try { localStorage.removeItem(SK); } catch (e) { /* ohne Speicher */ } }
  async function sitzungNeu(db, u) {
    const s = { uid: u.id, sv: u.sv || 1, name: u.name, email: u.email, firma: u.firma || '', module: moduleVon(db, u), seit: Date.now(), aktiv: Date.now() };
    s.sig = await sitzungSig(db, s);
    sitzungSchreiben(s);
    return s;
  }
  // Prüft die Sitzung gegen die Benutzerdatei. Ergebnis: { ok, grund, s, u }
  async function sitzungPruefen(db) {
    const s = sitzungLesen();
    if (!db || !Array.isArray(db.benutzer)) return { ok: false, grund: 'einrichtung' };
    if (!s) return { ok: false, grund: 'anmelden' };
    const jetzt = Date.now();
    if (jetzt - (s.aktiv || 0) > LEERLAUF_MIN * 60000 || jetzt - (s.seit || 0) > MAX_STUNDEN * 3600000) return { ok: false, grund: 'abgelaufen' };
    const u = db.benutzer.find(x => x.id === s.uid);
    if (!u || u.status !== 'aktiv' || (u.sv || 1) !== s.sv) return { ok: false, grund: 'anmelden' };
    let sig = '';
    try { sig = await sitzungSig(db, s); } catch (e) { sig = ''; }
    if (!s.sig || sig !== s.sig) return { ok: false, grund: 'anmelden' };
    // Rechte nach aktuellem Stand der Benutzerdatei
    s.module = moduleVon(db, u);
    return { ok: true, s, u };
  }
  function sitzungAktiv() {
    const s = sitzungLesen();
    if (s) { s.aktiv = Date.now(); sitzungSchreiben(s); }
  }

  window.LVZ = { b64, unb64, zufall, b32, geheimNeu, geheimPruefen, verschluesseln, entschluesseln, totpCode, totpPruefen, totpGeheimnisNeu,
    codesNeu, codeNormal, ITER_PW, ITER_CODE, MODULE, moduleVon, rolleVon, gruppenRolle, sitzungNeu, sitzungLesen, sitzungPruefen, sitzungEnde, sitzungAktiv, LEERLAUF_MIN };

  // ═══ Sperre in den Modulen ═══
  if (!window.LV_ZUGANG_PFLICHT) return;
  const datei = decodeURIComponent((location.pathname.split('/').pop() || ''));
  const modul = Object.keys(MODULE).find(k => datei.toLowerCase().startsWith(MODULE[k].praefix));
  const zurStart = grund => {
    location.replace('index.html#anmelden?grund=' + encodeURIComponent(grund) + '&weiter=' + encodeURIComponent(datei));
  };
  const db = window.LV_ZUGANG;
  sitzungPruefen(db).then(r => {
    if (!r.ok) { zurStart(r.grund); return; }
    if (modul && !r.s.module.includes(modul)) { zurStart('recht:' + modul); return; }
    sitzungAktiv();
    document.documentElement.style.visibility = '';
    window.LV_BENUTZER = { name: r.u.name, email: r.u.email, firma: r.u.firma || '', telefon: r.u.telefon || '', rolle: rolleVon(db, r.u), admin: !!r.u.admin };
    const leiste = () => {
      const d = document.createElement('div');
      d.id = 'lvSitzung';
      d.style.cssText = "position:fixed;left:10px;bottom:6px;z-index:2147483000;display:flex;gap:10px;align-items:center;font:11px/1.4 'DM Mono',ui-monospace,monospace;background:rgba(23,22,20,.92);color:#c0b8ae;border:1px solid #4a4642;border-radius:5px;padding:4px 9px;max-width:calc(100vw - 20px)";
      const n = document.createElement('span'); n.style.color = '#f2eee8'; n.textContent = '\u{1F464} ' + r.u.name; n.title = r.u.email;
      const a1 = document.createElement('a'); a1.href = 'index.html#start'; a1.target = 'lvStart'; a1.textContent = 'Module'; a1.style.cssText = 'color:#e8702f;text-decoration:none';
      const a2 = document.createElement('a'); a2.href = 'index.html#abmelden'; a2.textContent = 'Abmelden'; a2.style.cssText = 'color:#e8702f;text-decoration:none';
      a2.addEventListener('click', e => {
        if (typeof _LV_DIRTY !== 'undefined' && _LV_DIRTY && !confirm('Es gibt ungespeicherte Änderungen. Trotzdem abmelden?')) e.preventDefault();
      });
      d.append(n, a1, a2);
      document.body.appendChild(d);
      // Sachbearbeiter vorschlagen, dazu die Telefonnummer (nur wenn der angemeldete Benutzer der Sachbearbeiter ist)
      setTimeout(() => {
        const setzen = (el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); };
        [['db-sb-abrechnung', 'db-tel-abrechnung'], ['db-sb-bautagebuch', 'db-tel-bautagebuch']].forEach(([a, b]) => {
          const sb = document.getElementById(a), tel = document.getElementById(b);
          if (sb && !sb.value && !sb.readOnly && !sb.disabled) setzen(sb, r.u.name);
          if (!sb || !tel || tel.readOnly || tel.disabled || sb.value.trim() !== r.u.name) return;
          const t = tel.value.trim();
          if (r.u.telefon && (!t || t.includes('@'))) setzen(tel, r.u.telefon);
          else if (t && t === r.u.email) setzen(tel, '');   // E-Mail-Adresse gehört nicht ins Telefonfeld
        });
      }, 1500);
    };
    if (document.body) leiste(); else document.addEventListener('DOMContentLoaded', leiste);
    // Aktivität merken (Abmeldung nach 60 Minuten ohne Arbeit)
    let zuletzt = 0;
    ['keydown', 'pointerdown', 'wheel'].forEach(ev => window.addEventListener(ev, () => {
      const t = Date.now(); if (t - zuletzt > 60000) { zuletzt = t; sitzungAktiv(); }
    }, { passive: true, capture: true }));
  }).catch(() => zurStart('anmelden'));
})();
