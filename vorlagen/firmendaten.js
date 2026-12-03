/* ═══════════════════════════════════════════════════════════════════════
   FIRMENDATEN – Stammdaten der Auftragnehmer-Firmen und Auftraggeber
   ───────────────────────────────────────────────────────────────────────
   Wird von LV-Abrechner (und später LV-Gutschrift) per <script> geladen.
   Gepflegt im Admin-Bereich des LV-Abrechners oder hier im Texteditor.
   Format: siehe docs/Dateiformate.md, Abschnitt 7.

   MUSTERDATEN – vor dem Einsatz durch echte Werte ersetzen.
   ═══════════════════════════════════════════════════════════════════════ */
window.FIRMENDATEN = {
  version: 1,

  // Eine Firma je Standort bzw. Gesellschaft, die abrechnet.
  firmen: [
    {
      id: 'standort1',                       // fix, nie ändern: Schlüssel für Nummernkreise
      bezeichnung: 'Standort Laibach',       // Anzeige in der Auswahl
      // Erkennung aus der ONLV (Block bieter_auftragnehmer). Ein Feld, das
      // hier leer bleibt, wird beim Vergleich nicht berücksichtigt.
      onlv: { name: 'MUSTERFRAU Bau GmbH', plz: '1000', strasse: 'Tiefbauweg 123a' },
      // Rechnungsanschrift (maßgeblich für Rechnung und abrv)
      name: 'MUSTERFRAU Bau GmbH',
      strasse: 'Tiefbauweg 123a', plz: '1000', ort: 'Lubljana', land: 'SLO',
      telefon: '+43 50 123 300201', email: 'kaernten.tb@MUSTERFRAU.at',
      uid: 'ATU12345678',
      firmenbuch: 'FN 000000a', gericht: 'Landesgericht Musterstadt',
      iban: 'AT611904300234573201', bic: 'BKAUATWW', bank: 'Musterbank AG',
      zahlungsbedingungen: '14 Tage mit 3 % Skonto, oder 30 Tage netto',   // unten auf der Rechnung
      // Lieferantennummer beim jeweiligen Auftraggeber (Schlüssel = Name wie in der ONLV)
      lieferantennr: { 'KNG-Kärnten Netz GmbH': '400123' },
      // Nummernkreise: {jahr} = 4-stelliges Jahr, {nr:5} = laufende Nummer, 5-stellig
      nummernkreis: {
        rechnung:   { muster: '{jahr}-S1-{nr:5}',    jaehrlichNeu: true },
        abrechnung: { muster: 'AB-{jahr}-S1-{nr:5}', jaehrlichNeu: true }
      }
    },
    {
      id: 'standort2',
      bezeichnung: 'Standort Klagenfurt',
      onlv: { name: 'MUSTERFRAU Bau GmbH', plz: '9020', strasse: '' },
      name: 'MUSTERFRAU Bau GmbH',
      strasse: 'Musterstraße 1', plz: '9020', ort: 'Klagenfurt am Wörthersee', land: 'AUT',
      telefon: '', email: '',
      uid: 'ATU12345678',
      firmenbuch: 'FN 000000a', gericht: 'Landesgericht Musterstadt',
      iban: 'AT611904300234573201', bic: 'BKAUATWW', bank: 'Musterbank AG',
      zahlungsbedingungen: '14 Tage mit 3 % Skonto, oder 30 Tage netto',   // unten auf der Rechnung
      lieferantennr: { 'KNG-Kärnten Netz GmbH': '400124' },
      nummernkreis: {
        rechnung:   { muster: '{jahr}-S2-{nr:5}',    jaehrlichNeu: true },
        abrechnung: { muster: 'AB-{jahr}-S2-{nr:5}', jaehrlichNeu: true }
      }
    }
  ],

  // Auftraggeber: Daten, die nicht in der ONLV stehen (Erkennung über den Namen)
  auftraggeber: [
    { onlvName: 'KNG-Kärnten Netz GmbH', uid: 'ATU00000000' }
  ]
};
