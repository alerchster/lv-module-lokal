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
      bezeichnung: 'Standort Musterstadt',       // Anzeige in der Auswahl
      // Erkennung aus der ONLV (Block bieter_auftragnehmer). Ein Feld, das
      // hier leer bleibt, wird beim Vergleich nicht berücksichtigt.
      onlv: { name: 'MUSTERFRAU Bau GmbH', plz: '1000', strasse: 'Tiefbauweg 123a' },
      // Rechnungsanschrift (maßgeblich für Rechnung und abrv)
      name: 'MUSTERFRAU Bau GmbH',
      strasse: 'Tiefbauweg 123a', plz: '1000', ort: 'Musterstadt', land: 'AUT',
      telefon: '+43 1 000 00 00', email: 'tiefbau@musterfrau-bau.example',
      uid: 'ATU12345678',
      firmenbuch: 'FN 000000a', gericht: 'Landesgericht Musterstadt',
      iban: 'AT611904300234573201', bic: 'MUSTATW1', bank: 'Musterbank AG',
      zahlungsbedingungen: '14 Tage mit 3 % Skonto, oder 30 Tage netto',   // unten auf der Rechnung
      // Lieferantennummer beim jeweiligen Auftraggeber (Schlüssel = Name wie in der ONLV)
      lieferantennr: { 'Muster Netz GmbH': '400123' },
      // Nummernkreise: {jahr} = 4-stelliges Jahr, {nr:5} = laufende Nummer, 5-stellig
      nummernkreis: {
        rechnung:   { muster: '{jahr}-S1-{nr:5}',    jaehrlichNeu: true },
        abrechnung: { muster: 'AB-{jahr}-S1-{nr:5}', jaehrlichNeu: true }
      }
    },
    {
      id: 'standort2',
      bezeichnung: 'Standort Musterdorf',
      onlv: { name: 'MUSTERFRAU Bau GmbH', plz: '9999', strasse: '' },
      name: 'MUSTERFRAU Bau GmbH',
      strasse: 'Musterstraße 1', plz: '9999', ort: 'Musterstadt', land: 'AUT',
      telefon: '', email: '',
      uid: 'ATU12345678',
      firmenbuch: 'FN 000000a', gericht: 'Landesgericht Musterstadt',
      iban: 'AT611904300234573201', bic: 'MUSTATW1', bank: 'Musterbank AG',
      zahlungsbedingungen: '14 Tage mit 3 % Skonto, oder 30 Tage netto',   // unten auf der Rechnung
      lieferantennr: { 'Muster Netz GmbH': '400124' },
      nummernkreis: {
        rechnung:   { muster: '{jahr}-S2-{nr:5}',    jaehrlichNeu: true },
        abrechnung: { muster: 'AB-{jahr}-S2-{nr:5}', jaehrlichNeu: true }
      }
    }
  ],

  // Auftraggeber: Daten, die nicht in der ONLV stehen (Erkennung über den Namen)
  auftraggeber: [
    { onlvName: 'Muster Netz GmbH', uid: 'ATU00000000' }
  ]
};
