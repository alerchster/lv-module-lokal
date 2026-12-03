/* ═══════════════════════════════════════════════════════════════════════
   GUTSCHRIFT-FIRMENDATEN – Stammdaten des Auftraggebers (Aussteller der Gutschrift)
   ───────────────────────────────────────────────────────────────────────
   Wird von LV-Gutschrift per <script> geladen (daten\gutschrift-firmendaten.js).
   Gepflegt im Admin-Bereich der LV-Gutschrift oder hier im Texteditor.
   Format: siehe docs/Dateiformate.md, Abschnitt 13.

   MUSTERDATEN – vor dem Einsatz durch echte Werte ersetzen.
   ═══════════════════════════════════════════════════════════════════════ */
window.FIRMENDATEN = {
  version: 1,
  firmen: [
    {
      id: 'ag1',                                   // fix, nie ändern: Schlüssel für den Nummernkreis
      bezeichnung: 'KNG Klagenfurt',               // Anzeige in der Auswahl
      // Erkennung aus der ONLV (Block auftraggeber). Leere Felder werden nicht verglichen.
      onlv: { name: 'KNG-Kärnten Netz GmbH', plz: '9020', strasse: 'Arnulfplatz 2' },
      name: 'KNG-Kärnten Netz GmbH',
      strasse: 'Arnulfplatz 2', plz: '9020', ort: 'Klagenfurt am Wörthersee', land: 'AUT',
      telefon: '+43 50 525 0', email: 'abrechnung@example.at',
      uid: 'ATU00000000',
      firmenbuch: 'FN 000000x', gericht: 'Landesgericht Klagenfurt',
      zahlungsbedingungen: '14 Tage mit 3 % Skonto, oder 30 Tage netto',   // unten auf der Gutschrift
      // {jahr} = 4-stelliges Jahr, {nr:5} = laufende Nummer, 5-stellig
      // empfohlen: '{lieferantennr}{standort}{jj}{nr:4}' → z. B. 400123KL260001 (Standort aus den LV-Einstellungen, jj = Jahr von „gültig ab“)
      nummernkreis: { gutschrift: { muster: 'GS-{jahr}-{nr:5}', jaehrlichNeu: true } },
    },
  ],
  auftraggeber: [],
  // Gutschriftempfänger: Lieferantennummer (Pflicht auf der Gutschrift), UID, Bank – gehen den Angaben der .abrv vor
  auftragnehmer: [
    { onlvName: 'MUSTERFRAU Bau GmbH', lieferantennr: '400123' },
  ],
};
