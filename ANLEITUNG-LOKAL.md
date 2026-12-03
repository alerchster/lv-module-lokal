# LV-Module lokal mit Anmeldung (ohne Server)

Diese Variante läuft wie bisher aus einem Ordner (Doppelklick auf `index.html`), aber nur nach Anmeldung mit **Passwort und Microsoft Authenticator**. Die Benutzer stehen in `daten\benutzer.js`.

> **Wichtig:** Das ist eine **Zugangsschranke**, kein Schutz wie über den Webspace. Wer den Ordner mit einem Texteditor bearbeiten kann, kann die Prüfung umgehen. Was sie leistet:
> - Die Module starten nur nach Anmeldung.
> - Jeder sieht nur die Module seiner Gruppen.
> - Der Name wird als Sachbearbeiter vorgeschlagen.
> - Passwörter liegen nur als Hash in der Datei, die Authenticator-Schlüssel verschlüsselt.

## Ordner

```
lokal\
  index.html           Anmeldung, Module, Konto, Administration
  lv-viewer_5150.html   lv-digbtb_1140.html   lv-abrechner_1150.html   lv-gutschrift_1110.html   (mit Zugangsprüfung)
  lib\                 Bibliotheken, zugang.js, Schriften, gemeinsame Programmteile der Module (lv-*.js)
  daten\               benutzer.js (entsteht bei der Einrichtung), firmendaten.js, nummernkreise.json,
                       gutschrift-firmendaten.js, gutschrift-nummernkreise.json (LV-Gutschrift),
                       lizenz.js (Lizenzdaten für alle Module, Anzeige in der Fußzeile)
```

Der Ordner kann an beliebiger Stelle liegen, auch auf einem Netzlaufwerk für mehrere Anwender. Für den Abrechner die bisherigen `firmendaten.js` und `nummernkreise.json` nach `lokal\daten\` kopieren, oder den Inhalt von `lokal\` in den bisherigen Programmordner übernehmen.

## Einrichtung

1. `index.html` in **Chrome oder Edge** öffnen. Andere Browser können nicht in den Ordner schreiben.
2. Ersten **Administrator** anlegen: Name, E-Mail und Passwort mit mindestens 12 Zeichen.
3. Beim Speichern fragt der Browser nach einem Ordner. **Diesen Programmordner** wählen (den mit `index.html`) und „Dateien bearbeiten“ erlauben.
4. Anmelden und den **Microsoft Authenticator** einrichten: In der App **+** → „Anderes Konto“ → QR-Code scannen → Code eingeben.
5. Die 10 **Wiederherstellungscodes** ausdrucken.

## Abläufe

| Ablauf | So geht es |
|---|---|
| **Zugang beantragen** | Auf der Startseite „Zugang beantragen“. Der Antrag wird in `daten\benutzer.js` gespeichert; der Browser fragt dafür einmal nach dem Ordner. Mit **„Administrator per E-Mail verständigen“** öffnet sich eine fertige Mail im Mailprogramm. |
| **Freischalten** | Admin → Benutzer: Gruppen anhaken → **Freischalten**. Danach öffnet „✉ … per E-Mail verständigen“ eine Mail an den Benutzer. |
| **Erste Anmeldung** | Passwort, dann Authenticator einrichten und Wiederherstellungscodes ausdrucken. |
| **Anmelden** | Passwort und 6-stelliger Code aus der App. Statt des Codes geht auch ein Wiederherstellungscode. |
| **Passwort ändern** | Konto → bisheriges Passwort, neues Passwort, Code aus der App. |
| **Passwort vergessen** | Startseite → „Passwort vergessen?“ → E-Mail, ein **Wiederherstellungscode** und das neue Passwort. Der Authenticator bleibt gleich. |
| **Keine Codes mehr, neues Handy** | Admin → **Zugang zurücksetzen**. Der Admin sieht ein vorläufiges Passwort und gibt es persönlich weiter. Bei der Anmeldung legt der Benutzer ein eigenes Passwort fest und richtet den Authenticator neu ein. |
| **Sperren** | Admin → Sperren. Die Module starten für diesen Benutzer nicht mehr. Im Protokoll steht, wer wann gesperrt hat. |
| **Gruppen** | Admin → Gruppen und Rechte. Vorbereitet sind Auftraggeber (Viewer, digBtb), Baustelle (digBtb), Abrechnung (digBtb, Abrechner), Gutschrift (Viewer, digBtb, Gutschrift) und Alle Module. Je Gruppe die **Rolle im Bautagebuch** (Auftraggeber, Auftragnehmer, frei wählbar): Auftraggeber und Auftragnehmer führen in LV-digBtb getrennte Bautagebücher; der Auftraggeber kann Leistungen bestätigen. Ältere `benutzer.js` ohne Rolle: Auftraggeber/Gutschrift gelten als Auftraggeber, Baustelle/Abrechnung als Auftragnehmer. |

- Nach 5 falschen Passwörtern oder Codes ist die Anmeldung 15 Minuten gesperrt.
- Nach 60 Minuten ohne Arbeit in den Modulen ist eine neue Anmeldung nötig, spätestens nach 12 Stunden.

## Gut zu wissen

- **Module in neuem Tab:** Die Karten der Startseite öffnen jedes Modul in einem eigenen Tab. „Module“ in der Leiste unten links springt zurück zur Startseite.
- **Admin-Bereich der Module (⚙):** Er öffnet sich nur für angemeldete **Administratoren**, ohne eigenes Passwort.
- **Datenpakete (Austausch):** „Daten WFM“ (Viewer), „Zur Abrechnung weiterleiten“ (digBtb), „Abrechnung (.abrv) erstellen“ bzw. „Rechnung erstellen“ (Abrechner) und „Gutschrift erstellen“ (Gutschrift) legen zusätzlich ein Datenpaket (ZIP) im Projektordner unter `Austausch\` ab. Zum Übernehmen das Paket einfach auf das geöffnete Modul ziehen (auf dem Startbildschirm zusammen mit der ONLV). Das Modul prüft Vollständigkeit und Prüfsummen, legt die Dateien im Projektordner ab und lädt, was es braucht. Aufbau: `docs/Dateiformate.md`, Abschnitt 10d. Der Projektordner muss je Rechner nur einmal gewählt werden: Die anderen Module übernehmen ihn automatisch für dasselbe Projekt (erkannt an LV-Code bzw. BM-Nr./PE-Nr./Baulos); fehlt er, erscheint unter dem Kopf ein Hinweis zur Auswahl.
- **Optionsaufschlag und Abrechnungsverfahren:** Sie stehen in `daten\lv-einstellungen.js` und gehen den Angaben in der ONLV vor. Gepflegt werden sie im Admin-Bereich von Viewer oder Abrechner unter „LV-Einstellungen“. Der Optionsaufschlag kann je Stichtag gestaffelt werden (Spalte „gültig ab“, „＋“ legt die nächste Stufe an); abgerechnet wird mit dem Wert, der zu Beginn der ersten Leistung gilt, bis zur Schlussabrechnung. Der LV-Viewer zeigt den heute gültigen Wert. Die Spalte **Bestellnummer** (früher „Notiz“) ist auf Rechnung und Gutschrift Pflicht; sie gilt wie der Optionsaufschlag ab Beginn der ersten Leistung, eine neue Bestellung wird als neue Stufe mit „gültig ab“ angelegt. Die Lieferantennummer ist bei Rechnung und Abrechnung optional, auf der Gutschrift Pflicht.

- **Werte der Massenermittlung (LV-Viewer):** Leitungen, Trennziegel, Mindestbreiten und die zugeordneten LV-Positionen stehen in `daten\lv-massenermittlung.js`; gepflegt im Admin-Bereich des LV-Viewers (Aufbau: `docs/Dateiformate.md`, Abschnitt 9a).

- **Anmeldung je Browser:** Sie gilt für alle Module dieses Ordners im selben Browser (Chrome bzw. Edge, gleiches Benutzerprofil).
- **Ordnerfreigabe:** Für alles, was die Benutzerdatei ändert (Antrag, Freischalten, Passwort, Authenticator), braucht die Startseite Schreibzugriff. Chrome und Edge fragen danach; „Bei jedem Besuch zulassen“ erspart die Rückfrage.
- **Protokoll:** Reine An- und Abmeldungen werden nur eingetragen, wenn der Browser gerade ohne Rückfrage schreiben darf.
- **Neue Modulversion:** Die neue Datei mit `make_lokal.py` erzeugen (fügt die Zugangsprüfung ein) und in `index.html` oben bei `MODULE` Dateiname und Version anpassen.
- **Impressum, Datenschutz, Nutzungsbedingungen:** Links in der Anmeldung und in der Fußzeile; beim Zugang beantragen ist die Zustimmung Pflicht. Die Betreiberdaten unter Admin → Impressum eintragen (gespeichert in `daten\benutzer.js`).
- **Lizenz und Quellcode (GNU AGPL-3.0):** Link „Lizenz“ in der Fußzeile. Die LV-Module sind freie Software unter der AGPL-3.0-or-later; `LICENSE.txt` und `THIRD-PARTY-NOTICES.txt` liegen im Programmordner und bleiben bei jeder Weitergabe dabei. Die Adresse des Quellcodes unter Admin → Impressum eintragen.
- **Sprache Deutsch/Englisch:** Schalter DE/EN oben rechts, in der Startseite und in allen vier Modulen; daneben die Auswahl der Sprache für PDF und Excel. Die Rechtstexte gibt es auch als unverbindliche englische Übersetzung. Neu ist `lib\i18n.js`.
- **Barrierefreiheit:** Die Module sind mit Tastatur und Screenreader bedienbar (WCAG 2.1 AA, teilweise). Die Erklärung zur Barrierefreiheit mit allen Tastenkürzeln steht unter `index.html#barrierefreiheit` und in der Fußzeile.
- **Sicherung:** `daten\benutzer.js` regelmäßig mitsichern. Wird sie gelöscht, muss die Einrichtung neu gemacht werden.
