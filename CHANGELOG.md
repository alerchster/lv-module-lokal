# Änderungen

## Stand 17.11.2026 – Datenpakete, Projektordner, Optionsaufschlag, Bestellnummer

**Datenpakete (Austausch zwischen den Modulen)**
- „Daten WFM“ (Viewer), „Zur Abrechnung weiterleiten“ (digBtb), „Abrechnung (.abrv) erstellen“ / „Rechnung erstellen“ (Abrechner) und „Gutschrift erstellen“ (Gutschrift) legen zusätzlich ein ZIP mit `manifest.json` (Prüfsummen) im Projektordner unter `Austausch\` ab.
- Inhalt: Viewer PDF + Mengen-XML; digBtb Mengen-XML + `.dbtb` + Anlagen der Leistung; Abrechner (GS) Mengen-XML + `.abrv` + PDF-Aufstellung + Dokumentation; Rechnung bzw. Gutschrift die erzeugten Belege + Dokumentation. Nie im Paket: ONLV, `.lvabr`, `.lvgs`.
- Paketname nach Projektkennung des Auftraggebers: `Austausch_<Art>_<BM-Nr>_<PE-Nr>_<Baulos>[_<Beleg>]_<Zeit>.zip`.
- Laden per Drag & Drop auf das Modul (auf dem Startbildschirm zusammen mit der ONLV): Prüfsummen und Projektkennung werden geprüft, die Dateien im Projektordner abgelegt und in der richtigen Reihenfolge geladen.
- Mengen-XML aus einem anderen LV (z. B. neuer Auftragnehmer mit eigener ONLV): nur Hinweis statt Rückfrage.

**Projektordner für alle Module**
- Einmal gewählt, übernehmen die anderen Module den Projektordner automatisch für dasselbe Projekt (LV-Code bzw. BM-Nr./PE-Nr./Baulos); sonst Hinweis mit Auswahl der zuletzt verwendeten Ordner.

**LV-Einstellungen**
- Spalte „gültig ab“: Optionsaufschlag je Stichtag gestaffelt, „＋“ legt die nächste Stufe an. Abgerechnet wird mit dem Wert, der zu Beginn der ersten Leistung gilt – bis zur Schlussabrechnung; der LV-Viewer zeigt den heute gültigen Wert.
- Spalte „Bestellnummer“ (statt „Notiz“; vorhandene Notizen bleiben erhalten): **Pflicht auf Rechnung und Gutschrift**, optional in der `.abrv`; im Beleg-PDF und als `bestellnr` in XML/`.abrv`.
- Lieferantennummer: bei Rechnung und `.abrv` optional (bisher Pflicht), auf der Gutschrift Pflicht.

**LV-digBtb**
- Bautagebuch: Knöpfe „Sollmengen übernehmen“ und „Offene Sollmengen übernehmen“ (Soll minus bisherige Leistungen).

**Englisch**
- Übersetzungen ergänzt: LV-Status (Created / Released / …), Deckblatt-Bestätigung, Vorgabetext Abnahmeprotokoll, KI-Analyse der Massenermittlung, LV-Einstellungen, Meldungen in LV-Gutschrift.

## Stand 15.11.2026 (c) – Korrekturen Sprachumschaltung

- Offene Tabs und Fenster (Startseite, weitere Module) sowie mit „Zurück“ aufgerufene Seiten übernehmen eine Sprachumschaltung sofort.
- Impressum, Datenschutz, Nutzungsbedingungen, Barrierefreiheit (Webspace): Seite stellt sich ohne manuelles Aktualisieren auf die gewählte Sprache ein, auch bei veraltetem Cookie oder zwischengespeicherter Seite.
- Impressum: neues Feld „Unternehmensgegenstand auf Englisch“ für die englische Fassung (leer = deutscher Text).
- Module: doppelter Sprachknopf im Kopfbereich entfernt; PDF/Excel-Sprachauswahl mit richtiger Beschriftung für Bildschirmleser.

## Stand 15.11.2026 (b) – LV-Viewer 5.9.0 · LV-digBtb 1.8.0 · LV-Abrechner 1.8.0 · LV-Gutschrift 1.4.0

**Deutsch / Englisch (British English)**
- Schalter DE/EN in allen vier Modulen, auf Start-, Anmelde- und Admin-Seiten; Wahl bleibt gespeichert, ohne Wahl gilt die Browsersprache.
- Fachbegriffe nach Glossar (`docs/` bzw. Projekt: Glossar-DE-EN), z. B. Bill of Quantities, Employer, Change Order, Billing Period Entry, Self-Billing Invoice.
- PDF und Excel: Ausgabesprache im Kopf jedes Moduls wählbar („wie Oberfläche“, Deutsch, English).
- E-Mails im Webspace in der Sprache des Empfängers (Spalte `sprache` wird automatisch ergänzt).
- Rechtstexte zusätzlich als unverbindliche englische Übersetzung; es gilt die deutsche Fassung.
- LV-Inhalte, XML-Formate, Dateinamen sowie Zahlen- und Datumsformat bleiben unverändert.

## Stand 15.11.2026 – Auftragsverarbeitung

- Datenschutzerklärung und Impressum (Webspace): Hinweis auf den abgeschlossenen Auftragsverarbeitungsvertrag mit dem Hoster (Art. 28 DSGVO).

## Stand 14.11.2026 (b) – Barrierefreiheit

**Barrierefreiheit (WCAG 2.1 AA)**
- Alle Bedienelemente mit der Tastatur erreichbar, gut sichtbarer Fokusrahmen, Sprunglink „Zum Inhalt springen“.
- LV-Liste: Gruppen und Kurztexte als Schalter (Enter/Leertaste, ←/→ auf- und zuklappen), ↑/↓ springt in Mengenfeldern zur vorigen/nächsten Position, F4 öffnet den Mengenrechner, Alt+Enter die Position im Detail.
- Dialoge: Fokus springt hinein und bleibt dort, Esc schließt, danach Rückkehr zum Ausgangsfeld.
- Eingabefelder mit Namen für Screenreader (z. B. „Menge 01.02.03A Kurztext“), Tabellenköpfe ausgezeichnet, Meldungen werden vorgelesen.
- Kontraste in Hell und Dunkel mindestens 4,5 : 1, Links unterstrichen, Animationen aus bei „Bewegung reduzieren“.
- Neue Seite **Erklärung zur Barrierefreiheit** mit allen Tastenkürzeln, verlinkt in der Fußzeile.

## Stand 14.11.2026 – LV-Viewer 5.6.0 · LV-digBtb 1.5.0 · LV-Abrechner 1.5.0 · LV-Gutschrift 1.1.0

**Neu**
- **LV-Gutschrift** (Auftraggeber): Abrechnungen (.abrv) des Auftragnehmers importieren, Mengen prüfen und ändern (Begründung Pflicht), Teil-, Schluss- oder Gesamtgutschrift mit 20 % USt als PDF; bei Schluss- und Gesamtgutschrift zusätzlich `Gutschrift_<Nr>.xml`. Stammdaten des Auftraggebers und der Auftragnehmer (UID, Lieferantennummer, IBAN) im Admin-Bereich.
- **LV-Abrechner**: Leistungen auch ohne Bautagebuch erfassen, geplante Mengen aus der Leistungsverzeichnis.xml übernehmen, Bautagebuch-Mengen mit Begründung ändern.
- **Mengenrechner** (L × B × T) vor jedem Mengenfeld in LV-digBtb und LV-Abrechner.
- **LV-Viewer, Soll-Ist**: Ist-Mengen aus der XML einer Schlussrechnung/Rechnung bzw. Schlussgutschrift/Gutschrift übernehmen; Eingabe von Hand bleibt.
- **Bericht** (Deckblatt-PDF und Excel): geplante LV-Mengen, digitales Bautagebuch und Abrechnung mit Einheitspreis und Menge × EP; der Knopf „Daten WFM“ im Abrechner entfällt.
- **Lizenz** zentral in `daten/lizenz.js` statt in jedem Modul; Anzeige in allen Fußzeilen.
- **Impressum, Datenschutzerklärung, Nutzungsbedingungen**, verlinkt in Anmeldung, Zugangsantrag (Zustimmung Pflicht) und Fußzeile; Betreiberdaten unter Admin → Impressum.

**Geändert**
- Bezeichnungen je Abrechnungsverfahren: Teilrechnung / Schlussrechnung / Rechnung bzw. Teilgutschrift / Schlussgutschrift / Gutschrift (statt Teil-, Schluss-, Gesamtleistung).
- Berechnung: Teilbelege nur mit den Mengen dieser Leistung, ohne Abzug; erst der Schlussbeleg ist kumulativ abzüglich aller Teilbelege.
- Mengen in PDF und Excel immer mit drei Kommastellen; Zahlen in den PDFs bündig (Tausendertrennung), Summen ohne €.
- Datumsfelder im dunklen Design gut sichtbar; Lieferantennummer-Hinweis nur bei geladenem LV.
- Webspace: Sicherheitsprotokoll löscht IP-Adressen nach 90 und Einträge nach 365 Tagen.
