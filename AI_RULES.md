# AI_RULES.md – Verbindliche Arbeitsregeln für Haushaltsbuch und Krypto-Buch

Diese Datei ist bei jeder KI-gestützten Arbeit an diesen Apps zu lesen und als verbindliche Leitlinie zu behandeln. Sie soll verhindern, dass Anforderungen wiederholt erklärt werden müssen, Änderungen nur lokal umgesetzt werden oder sich die Apps uneinheitlich entwickeln.

Das Projekt besteht aus zwei Apps, die sich wie **eine** App anfühlen sollen:

- **Haushaltsbuch** (`index.html`): Buchungen, Konten, Auswertung, Regelmäßiges, Steuer, Auto.
- **Krypto-Buch** (`krypto.html`): Wallets und Börsen, Buchungen, Verlauf, Steuer, Synchronisieren.

Beide laufen als Android-App (Capacitor-APK) und als Web-App (GitHub Pages, auch auf dem iPhone und am PC). Beide synchronisieren über private GitHub-Repositories (`gh.js`, `ghk.js`).

## 1. Grundprinzip: Einheitlichkeit ist der Standard

- **Eine Änderung gilt grundsätzlich app-weit für alle vergleichbaren Stellen, und das schließt beide Apps ein.**
- Beschreibt der Nutzer ein Verhalten, ein Symbol, ein Layout oder eine Regel an einer Stelle, prüfe alle anderen Ansichten und Komponenten mit demselben Element oder derselben Funktion, in beiden Apps.
- Setze eine Änderung nicht nur an der genannten Stelle um, wenn sie sinnvollerweise eine gemeinsame Regel betrifft.
- Einheitlichkeit bedeutet: gleiche Funktion, gleiche Bedeutung, gleiche Bedienlogik, möglichst gleiche Darstellung. Unterschiede nur, wenn sie fachlich sinnvoll oder technisch nötig sind.
- Soll eine Änderung bewusst nur für eine Ansicht oder eine App gelten, muss der Nutzer das sagen oder es muss eindeutig aus dem Kontext hervorgehen.

### Beispiel
Sagt der Nutzer, in der Wallet-Liste solle die Checkbox „Abfragen erlauben" direkt in der Zeile stehen, prüfe, wo sonst Schalter für „erlauben/ausschalten" vorkommen (zum Beispiel im Wallet-Editor, in Einstellungen, im Haushaltsbuch), und halte Aussehen und Verhalten gleich.

## 2. Funktionsgleichheit und gemeinsame Muster

Gleiche Objekte und gleiche Aufgaben bekommen in beiden Apps gleiche Bedienung.

- **Eintragen und Bearbeiten:** Formular, Feldreihenfolge, Validierung, Meldungen und „Rückgängig" sollen sich in beiden Apps gleich anfühlen.
- **Listen:** Zeilenaufbau, Aufklappen, Stift zum Bearbeiten, Farben (Rot für Löschen und Verlust, Grün für Zugang und Gewinn) sind einheitlich.
- **Kopfbereich:** Oben rechts stehen in beiden Apps Glocke, „Wechsel zur anderen App“, „Einstellungen“ (Zahnrad) und der Synchronisationsstatus mit der Version. Einstellungen sind in beiden Apps über denselben Knopf erreichbar.
- **Hilfe:** Ein „i" öffnet eine kurze, verständliche Erklärung zum jeweiligen Tab.
- **Auswahl in zwei Schritten, wenn viele Optionen da sind:** zuerst die Art wählen (zum Beispiel Ausgabe, Einnahme, Intern), dann nur die passenden Einträge zeigen. Gilt als Muster für andere lange Auswahlen.
- **Ausklappbereiche für Seltenes:** Optionale Felder liegen in einem Ausklappbereich, der sich seinen letzten Zustand merkt.
- **Menüs und Dialoge:** Bottom-Sheets, Toasts und Bestätigungsdialoge haben immer dasselbe Aussehen und Verhalten. Es gibt einen Toast mit „Rückgängig", wenn eine Aktion Daten ändert.
- **Fehlende Aktionen** nicht stillschweigend akzeptieren: Erst prüfen, ob es einen echten Grund gibt. Bei Zweifeln nachfragen.
- **Kontextgerechte Konsistenz statt blindes Kopieren:** Nicht jede Funktion passt überall. Steuerrechnung für Krypto gehört nicht ins Haushaltsbuch, ein Tankbuch nicht ins Krypto-Buch. Wenn unklar ist, ob etwas übernommen werden soll, **gezielt nachfragen**.

## 3. Vor Umsetzung den Umfang bestimmen

Bei jeder Anforderung zuerst klären, ob sie betrifft:

1. Nur ein einzelnes Element.
2. Eine einzelne Ansicht.
3. Alle Ansichten mit diesem Element.
4. Beide Apps.
5. Globale Regeln: Daten, Synchronisation, Steuerberechnung, Navigation, Einstellungen.

**Nicht automatisch den kleinstmöglichen Umfang wählen.**

## 4. Rückfragen bei Mehrdeutigkeit

- Gibt es mehrere plausible Umsetzungen, die Bedienung, Daten, Steuerlogik oder Funktionsumfang wesentlich verändern, **vorher eine konkrete Rückfrage** stellen.
- Rückfragen gezielt halten und nur die tatsächlich offene Entscheidung betreffen.
- Für offensichtliche Folgeänderungen nicht nachfragen.
- Berührt eine Änderung eine frühere Nutzerentscheidung (siehe Abschnitt 13), diese berücksichtigen und bei echtem Konflikt nachfragen.
- Unvollständige oder widersprüchliche Wünsche (zum Beispiel eine abgebrochene Nachricht) nicht raten, sondern die offene Stelle benennen.

## 5. Einheitliches UI und Design

- Bestehende Muster sind Standards: Chips, Segment-Schalter, Karten, Bottom-Sheets, Toasts, Info-Dialoge.
- **Handy zuerst, Desktop gleichwertig.** Jede UI-Änderung auf schmalem Handy (ab 360 px), breitem PC-Fenster und beim Drehen prüfen. Nichts darf abgeschnitten werden oder horizontal scrollen, außer breite Tabellen mit sichtbarer Scrollleiste.
- Mit Touch gut zu treffen: Schaltflächen und Checkboxen mindestens so groß, dass sie mit dem Daumen sicher sitzen.
- Keine Funktion darf nur per Hover, Rechtsklick oder Tastatur erreichbar sein.
- Texte: deutsch, Du-Form, kurz und verständlich. Fachbegriffe nur, wenn nötig, und dann erklärt.
- Zahlen und Währung: deutsches Format (1.234,56 €), das Eurozeichen wird überall gleich gesetzt.
- Gemeinsame Komponenten bevorzugen. Keine Duplikate mit leichten Abweichungen.
- Bei neuen Elementen die Dichte nicht unnötig erhöhen: lieber ausklappbar als eine lange Seite.

## 6. Navigation und Kontext

- Zurück-Taste und Browser-Zurück führen immer dorthin, wo der Nutzer herkam (Liste, Editor, Unterseite), nicht pauschal zur Startseite oder in die andere App.
- Neue Unterseiten und Editoren legen einen Verlaufseintrag an und stellen den vorherigen Zustand wieder her (Filter, Aufklappzustand, Scrollposition, soweit machbar).
- Navigation nicht nur für den gemeldeten Weg korrigieren: verwandte Wege mitprüfen.
- Keine neue Navigationsstruktur erfinden, wenn die Zielstruktur unklar ist. Dann nachfragen.

## 7. Daten, Speicherung und Synchronisation (besonders vorsichtig)

- **Keine Daten unbeabsichtigt verlieren, überschreiben oder zurücksetzen.** Neue Felder müssen mit alten Datenständen funktionieren (Standardwerte, Umwandlung beim Lesen), ohne die Datei umzubauen.
- Nutzerdaten, Einstellungen und Aufklappzustände müssen dauerhaft gespeichert werden, wo sie einen Neustart überleben sollen.
- **Synchronisation:** Mehrere Geräte schreiben gleichzeitig. Änderungen werden zusammengeführt. Gelöschtes darf nicht wiederauferstehen, Neues nicht doppelt entstehen. Alles, was an `gh.js` oder `ghk.js` geändert wird, braucht einen Test mit simuliertem GitHub (Race-Fälle: Löschen auf Gerät A, Bearbeiten auf Gerät B, doppeltes Pushen).
- Jede Buchung hat eine eindeutige ID. IDs nie ändern.
- **Datensicherung (JSON) muss immer erhalten bleiben und alle Daten enthalten.** Bei neuen Datenfeldern prüfen, dass die Sicherung sie mitnimmt und wieder einliest. Ausgenommen sind nur Geheimnisse, die das Gerät nie verlassen (GitHub-Token, Binance-Schlüssel).
- Automatische Zuordnung, Heilung, Vorschläge und Importe dürfen **nie ohne Bestätigung buchen** (Ausnahme nur, wenn der Nutzer sie ausdrücklich für ein Wallet freigegeben hat und der Fall eindeutig ist).
- Importe müssen idempotent sein: derselbe Import zweimal ergibt keine Doppelbuchungen.
- Löschaktionen immer mit „Rückgängig" oder Bestätigung. Sammellöschungen (zum Beispiel „alle Korrekturen") zeigen vorher die Anzahl.
- Zustand muss in allen Ansichten gleich sein: Wird ein Objekt geändert, ändert sich jede Stelle, die es zeigt.

## 8. Steuer- und Rechenlogik (Krypto-Buch und Haushaltsbuch)

- Rechenregeln (FIFO/LIFO, Haltefrist, Freigrenze, Gebühren, Rewards, Transfers) **nie nebenbei ändern**. Änderungen daran nur auf ausdrücklichen Auftrag, mit Tests und mit Hinweis, was sich für bestehende Daten ändert.
- **Transfers zwischen eigenen Wallets sind keine Veräußerung.** Anschaffungsdatum und Anschaffungskosten gehen mit.
- Zubuchungen ohne bekannte Anschaffungskosten sind steuerlich konservativ und als solche zu kennzeichnen.
- Korrekturbuchungen (Ausgleich, Lücke ergänzt, Zubuchung, Sync) müssen erkennbar markiert sein (Tag) und im Steuerbericht-Anhang auftauchen.
- Die App liefert Hilfen, **keine Steuerberatung**. Texte dürfen das nie anders darstellen. Bei Steuerfragen auf einen Steuerberater verweisen.
- Rundung und Summen immer per Test prüfen (Summe der Teile = Gesamtsumme).

## 9. Netzwerk, Privatsphäre und Sicherheit

- **Nie Seed-Phrase oder Private Key abfragen oder speichern.** Nur öffentliche Adressen.
- Abfragen an fremde Dienste (Blockchain, Kurse, Börsen-API) laufen **nur auf Knopfdruck** und nur für Adressen oder Wallets, bei denen der Nutzer es erlaubt hat. Kein Hintergrund-Polling, kein Tracking, keine Analytics. **Einzige Ausnahme:** die Update-Prüfung beim Start der APK (liest nur das öffentliche GitHub-Release, ohne persönliche Daten, abschaltbar in den Einstellungen).
- Die Oberfläche sagt klar, wann ein fremder Dienst Adresse oder IP sehen kann.
- Zugangsdaten (GitHub-Token, Kopplungscode, Binance-Schlüssel und -Secret) bleiben nur auf dem Gerät und gehören nie in Logs, Fehlermeldungen oder Ausgaben.
- Fehler im Netz sind normal: Zeitüberschreitung, Rate-Limit, ausgefallener Dienst. Die App zeigt eine verständliche Meldung und läuft weiter. Ein Fehlschlag darf nie Daten verändern.
- Externe Dienste mit Rückfalloption bauen (mehrere Endpunkte). Fest einkodierte Schlüssel gehören nicht in den Code. Optionale Schlüssel trägt der Nutzer selbst ein.

## 10. Sprache und Übersetzung

- Alle sichtbaren Texte gibt es in Deutsch und Englisch. **Jeder neue oder geänderte deutsche Text braucht den passenden englischen Eintrag im Wörterbuch.** Ändert sich ein deutscher Satz, ändert sich sein Schlüssel im Wörterbuch mit, sonst fehlt die Übersetzung.
- PDF-Berichte dürfen auf Deutsch bleiben, das muss dann in der Doku stehen.

## 11. Änderungen sorgfältig umsetzen

- Zuerst bestehenden Code, Datenfluss und ähnliche Funktionen untersuchen.
- Gemeinsame Logik bevorzugt nutzen. Keine bloßen visuellen Workarounds.
- Änderungen gezielt halten. Keine unnötigen Umbenennungen oder Umbauten nebenher.
- Keine bestehenden Funktionen entfernen, nur weil sie gerade nicht gebraucht werden.
- Sonderzeichen in Namen nicht unterschätzen: Coin-Namen, Kategorien, Kontonamen dürfen `#`, Anführungszeichen, Klammern und Leerzeichen enthalten. Keine Selektoren oder IDs aus Nutzertext ungeprüft bauen.
- Für Dinge, die nur im Echtbetrieb prüfbar sind (Netzwerk, Android), Testdaten oder simulierte Antworten nutzen und die Grenze offen nennen.

## 12. Arbeitsablauf bei jedem Änderungsauftrag

1. **Anforderung verstehen:** Was ist das eigentlich gewünschte Verhalten, nicht nur die wörtlich genannte Stelle?
2. **Kontext prüfen:** Bestehende Implementierung, verwandte Ansichten in beiden Apps, geltende Regeln.
3. **Auswirkungsbereich bestimmen** (Abschnitt 3).
4. **Unklarheiten klären** (Abschnitt 4).
5. **Umsetzen**, konsistent und möglichst über gemeinsame Logik.
6. **Folgestellen prüfen:** vergleichbare Ansichten, beide Apps, Handy und PC, Englisch, Sicherung, Navigation.
7. **Validieren:** vorhandene Tests und eine Sichtprüfung in einem Browser. Fehler nicht als behoben darstellen, wenn sie nicht geprüft wurden.
8. **Version erhöhen und ausliefern** (Abschnitt 14).
9. **Berichten:** kurz sagen, was geändert wurde, was zusätzlich mitgezogen wurde, was geprüft wurde und was offen bleibt.

## 13. Bereits getroffene Nutzerentscheidungen (nicht ohne Rückfrage ändern)

Diese Punkte sind Entscheidungen des Nutzers oder feste technische Vorgaben. Nicht ohne Rückfrage ändern.

### Bedienung und Darstellung

- **Das „i“ (Erklärung) sitzt überall ganz rechts**: in Karten-Überschriften, in der Zeile mit Liste/Karten (Verlauf), bei Gesamtwert, bei Wallets rechts neben „Synchronisieren“. Keine eigene Zeile „Hilfe zu diesem Tab“ mehr im Krypto-Buch.
- **Kleine Bedienelemente:** Haken und Schalter in Listen bleiben unauffällig (klein, gedämpfte Farbe). Große, auffällige Elemente sind für Hauptaktionen reserviert.
- **Betrag und Prozent** werden nur durch ein Leerzeichen getrennt, nie durch einen Punkt „·“ (wirkt wie ein Fehler). Gilt in beiden Apps.
- **Kopfzeile in beiden Apps:** Einstellungen ist überall das **Zahnrad** (ganz rechts). Links davon sitzt der Wechsel-Knopf („‹ Haushalt“ / „Krypto ›“, Aussehen unverändert), links davon die Glocke. Im Krypto-Buch steht zusätzlich ⋯ ganz links.
- **Eingeklappte Bereiche zeigen ihren Inhalt:** Ist in einem eingeklappten Bereich etwas gewählt (zum Beispiel Zusatz, Steuer-Kategorie, Beleg, Fahrzeug), steht es als kleine Chips unter der Überschrift. Man muss nicht aufklappen, um es zu sehen (`.dsum`, `.mini`, `updDsum`). Neue Ausklappbereiche bekommen dasselbe.
- **Vorschläge nach Gewohnheit:** Konto- und Empfänger-Vorschläge (Von/Nach) sind nach der Nutzung der **letzten 120 Tage** sortiert (`rankScore`), nicht nach der gesamten Zeit. Ist ein Gegenstück gewählt, zählt gemeinsame Nutzung mehr. Schon der Klick in ein leeres Feld zeigt die besten Vorschläge, nach der Wahl öffnet sich das nächste Feld mit passenden Vorschlägen.
- **Schnelle Einträge (Haushaltsbuch):** Reiter „⚡ Schnell“ unter Eintragen. Betrag, Konto antippen, Empfänger wählen, „Zwischenspeichern“. Gebucht wird dabei **nichts**. Jeder Eintrag ist eine **eigene Datei** `hschnell/<id>` (Löschen = Grabstein `{i,del:1}`, nie in die Konfiguration schreiben, sonst überschreiben sich Geräte) und werden in der Liste darunter geprüft und per „Buchen“ ins normale Formular übernommen, danach aus dem Zwischenspeicher entfernt. Wartende Einträge melden sich über die Glocke. Die Glocke meldet nur Dinge, die man sofort klären kann (Doppelbuchungen, ähnliche Namen, wartende Schnell-Einträge), keine Mengen-Hinweise wie „auffällige Buchungen“ (die nur im manuellen Prüfen). **Sicherungen:** Täglich automatisch, 5 rotierende Plätze (`backup/h-n` bzw. `backup/k-n`), nie unter `data/` (sonst landen sie auf allen Geräten). Wiederherstellen immer mit Rückfrage und vorheriger Sicherung des jetzigen Stands, die Wächter (`BADK`) sperren fremde Sicherungsnamen. Neue Daten-Arten müssen in der Sicherung (`bkSnap`) und im Wiederherstellen (`bkApply`) mit auftauchen. **Symbole:** Dasselbe Ding hat in allen Apps und Ansichten dasselbe Symbol. Stift (bearbeiten) = `PEN` aus dem Krypto-Buch (`M12 20h9` + Stiftpfad), Papierkorb, Haken und Stift stehen in `IC` (Haushalt). Neue Symbole zuerst dort nachsehen und wiederverwenden, nicht neu zeichnen oder Emojis/Sonderzeichen (✎ ✏️) nehmen. Reine Anzeigen (zum Beispiel „Bald fällig“) sind nicht antippbar zu etwas anderem. **Namenskonflikte:** Keine globalen Funktionen/Variablen mit Namen von Browser-Objekten (`history`, `location`, `name`, `status` und so weiter). Sie verdecken `window.*` ohne Fehlermeldung. **Fenster und Zurück-Taste:** Jedes Fenster/Sheet legt über `openModal` einen History-Eintrag an, die Zurück-Taste schließt es zuerst. Mehrere Kategorien in einem Fenster als Reiter mit Zahl, nicht als langer Scroll. **Knopffarben:** Grün mit ✓ = „Passt so“/bestätigen, Rot mit 🗑 = löschen (immer mit Rückgängig), Orange mit ✎ = bearbeiten, Blau = Hauptaktion. Knöpfe stehen direkt an dem, worauf sie wirken (kein „Erste/Zweite“-Raten); bei zwei Auswahlen immer gleiche Reihenfolge wie die Anzeige. **Änderungsliste:** Bei jedem Update zuerst einen Eintrag oben in `changelog.json` (kurz: Neu, Besser, Behoben), dann `python3 gen_changelog.py`; `changelog.js` gehört in `www/` und in die Service-Worker-Dateiliste. Neue Bedienelemente: möglichst wenig Text, kurze Knopfnamen, Erklärung nur über ⓘ. Der schwebende Knopf (`#fab`) gehört zu jedem Formular mit Speichern-Knopf unten (Haushalt: Eintragen und Schnell, Krypto: Eintragen und Schnell). Regelbuchungen bekommen beim Buchen ein `ts`, damit „zuletzt eingetragen“ sie zeigt. Krypto-Buch: dasselbe Muster mit `kschnell/<id>` (Reiter „⚡ Schnell“ unter Buchen, aktive Wallets nach Nutzung der letzten 120 Tage, Glocke meldet neue Einträge). Die Repo-Wächter (`BADP`) sperren das jeweils fremde Präfix.
- **Benachrichtigungen (Glocke, beide Apps):** rote Zahl für Ungelesenes, beim Antippen verschwindet die Zahl, die Liste bleibt abrufbar. Einträge führen zur Sache. Krypto-Buch: neue Auffälligkeiten nach dem Synchronisieren, steuerfrei werdende Bestände. Haushaltsbuch: mögliche Doppelbuchungen, ähnliche Namen, auffällige Buchungen (mit Korrekturknöpfen direkt in der Liste) und wartende Schnell-Einträge. Nur sparsam benachrichtigen, nie pro Kleinigkeit. Die Liste liegt pro Gerät (`kb-notif`, `hb-notif`).
- **Was die Glocke meldet, muss in der Ansicht auch stehen.** Zähler (Glocke, Menü) und Ansicht Auffälligkeiten nutzen dieselbe Filterung. Vorschläge werden pro Wallet gezeigt, auch wenn das Wallet archiviert ist oder keinen Abfragestand mehr hat.
- **Vergleichen statt Fließtext:** Wo die App etwas zuordnen soll (ähnliche Buchung), zeigt sie beide Seiten als Gegenüberstellung mit Pfeil (Quelle ➜ Menge ➜ Ziel), Datum und Hash. Beim Verbinden werden alle Informationen beider Seiten übernommen (Hash, Gegenadresse, Gebühr).
- **Wallet-Karten in Listen** (Auffälligkeiten) haben eine farbige Kopfzeile mit Initiale, großem Namen und Pfeil. Ein Tipp darauf öffnet das Wallet.
- **Haushalt „Buchen“-Knopf:** grau, solange Pflichtfelder fehlen. Tippen zeigt „Es fehlt noch: …“. Der schwebende Knopf erscheint nur, wenn der feste Buchen-Knopf weiter unten liegt, nie darunter.
- **Kategorien** werden in zwei Schritten gewählt: Ausgabe, Einnahme, Intern, dann die passenden Kategorien.
- **Eine Buchung hat immer eine Kategorie.**
- **Design:** Farben nur über die CSS-Variablen (`--bg`, `--surface`, `--ink`, `--accent` …), nie feste Farben in Bauteilen. Die Auswahl (System/Hell/Dunkel, Farbschema) liegt in `www/theme.js` und wird in beiden Apps gleich eingebunden (`<script src="theme.js">` ganz oben im `<head>`, Karte `THEME.html()` in den Einstellungen). Neue Farbschemata dort in der Liste `P` ergänzen, jeweils hell und dunkel.
- **Wallet-Zeile:** Adressen mit Coin-Icon statt Text, lange Listen ausklappbar (`XA`, Act `adrx`). Sync nur als Symbol neben „Abfragen erlauben“, keine Textbeschriftung.
- **Kursansicht:** Kurse in Beständen sind unterstrichen (`.klink`, Act `kurs`) und öffnen ein Bottom-Sheet mit Diagramm (`KURS`, `kursLoad`). Neue Orte, an denen ein Kurs steht, bekommen denselben Link.
- **Zuletzt benutzte App:** `localStorage` `last-app` (`krypto`/`haushalt`). Der Wechselknopf hängt `?a=h` bzw. `?a=k` an, damit die Weiterleitung beim Start nicht zurückspringt.

### Wallets, Börsen und Auffälligkeiten (Krypto-Buch)

- **Kein stilles Buchen.** Vorschläge der App (Lücken, Synchronisation, Zuordnungen) werden gezeigt und bestätigt. Vorfüllen darf rechnen, aber nicht buchen.
- **Lücken in Wallets** werden standardmäßig durch eine Zubuchung ausgeglichen („Fehlenden Bestand zubuchen"), nicht stillschweigend aus anderen Wallets gezogen. „Aus anderen Wallets holen" ist die ausdrücklich zuschaltbare Alternative.
- **Stichtag und „Auf 0 setzen"** pro Wallet bleiben erhalten: Was davor liegt, gilt als gesetzt.
- **Börse oder Wallet:** Börsen haben keine Adressen. Ihre Buchungen kommen per CSV oder, wenn die Börse eine API hat (Binance), per API-Abruf. Wallets haben Adressen und können abgefragt werden. Alte Wallets ohne Angabe werden aus ihren Daten abgeleitet.
- **Abfragen erlauben** ist eine Checkbox in der Wallet-Liste und im Editor. Beim Ausschalten wird gefragt, ob die Sync-Buchungen bleiben oder entfernt werden.
- **Synchronisieren** sitzt in der Wallet-Ansicht oben rechts neben dem „i“. In jeder Wallet-Zeile ist es nur ein Symbol (⟳, ✓ wenn synchron) direkt neben „Abfragen erlauben“ und nur sichtbar, wenn Abfragen für das Wallet erlaubt sind. Der Knopf oben erklärt, was zu tun ist, wenn noch nichts freigegeben ist.
- **Auffälligkeiten** (Sync-Ergebnisse, Abweichungen, Lücken, ähnliche Buchungen) gehören in die zentrale Ansicht ⋯ → Auffälligkeiten, nicht in die Wallet-Liste. Dort steht nur eine Kurzinfo mit Link.
- **Nie einen Transfer vorschlagen oder buchen, ohne vorher ähnliche vorhandene Buchungen zu prüfen** (gleicher Coin, ähnliche Menge, Datum ± einige Tage). Der Nutzer entscheidet: verbinden, ersetzen oder neu buchen. Nichts automatisch.
- **Netzwerke:** Neue Netzwerke (zuletzt MultiversX/EGLD) immer mit Adressprüfung, Namens-Erkennung und Bestandsabfrage eintragen.
- **Netzwerk-Auswahl** zeigt nur Netzwerke, die zur eingegebenen Adresse passen. BNB Beacon Chain (BEP2, `bnb1…`) ist nur noch ein Hinweis, die Chain wurde eingestellt.
- **Wallets lassen sich löschen** (Editor, mit Rückfrage, Anzahl der betroffenen Buchungen und Rückgängig). „Zusammenführen“ bleibt die Alternative, die Buchungen erhält.
- **Spam** muss sich überall markieren und wieder freigeben lassen.
- **NFTs und Sonstiges** zählen nicht in Gesamtwert und Anteile, bleiben aber für die Steuer erhalten.
- **Kurse:** „⟳ Kurse“ (schnell, aktuelle Kurse) steht bei Gesamtwert, „⟳ Verlauf“ (langsam, Kursverlauf für die Grafik) in der Zeile mit 1W/1M/6M/1J/Max.
- **API-Einstiege:** Jede Börse mit API bekommt „Anbindung per API“ im Bearbeiten-Dialog und einen Knopf im aufgeklappten Wallet (Act `bnOpen`).
- **Regelmäßige Buchungen** im Krypto-Buch stehen unter Buchen (neben Eintragen und Importieren), nicht in den Einstellungen. Importieren ebenso.
- **Export** (PDF, CSV) im Krypto-Buch liegt im Steuer-Tab neben der Berechnung, mit Symbolen zum Antippen. Der Steuerbericht beginnt mit einer großen Übersicht (steuerpflichtig, steuerfrei, Rewards).

### Technik, Updates und Sicherheit

- **Version und Updates:** Die Version steht oben rechts (zum Beispiel `v4.18` neben dem Sync-Status) und ausführlich unten in den Einstellungen („Version … Details und Updates“). Beide Apps nutzen dieselbe Datei `www/upd.js`. Bei jeder Änderung `APP_VER` in beiden Apps erhöhen und `CACHE` in `sw.js` mitziehen.
- **APK-Updates:** Der Workflow `apk.yml` schreibt `www/app-info.json` (Repository, Build-Code, Build-Name) in die APK und nimmt den Build-Code (Minuten seit 1970) als `versionCode`, damit er nie sinkt. Der Release-Text enthält `Build-Code: …`, daran erkennt die App ein neueres Release. Der Signaturschlüssel (`KEYSTORE_B64`) darf **nie** geändert werden.
- **Updater (Android):** `apk.yml` baut ein kleines Capacitor-Plugin `UpdaterPlugin` (Java) ein: lädt die APK in den Cache und startet den System-Installer über FileProvider. Schlägt der Build damit fehl, baut der Workflow automatisch ohne Plugin (Schutznetz), die App fällt dann auf den Browser-Download zurück. `upd.js` erkennt das Plugin über `Capacitor.Plugins.Updater`. Der Bestätigungsdialog von Android bleibt immer, das lässt sich nicht umgehen.
- **Verbinden-Ansicht in beiden Apps gleich:** Karte „Mit dem Daten-Repository verbinden“ (Kopplungscode + „Mit Code verbinden“), darunter „Oder von Hand“ (Benutzername, Repository-Name, Token, „Verbinden“), im Krypto-Buch zusätzlich ganz unten „Gleicher Zugang wie das Haushaltsbuch“. Felder sind **leer**, Vorgaben stehen nur als graue Platzhalter (z. B. `haushaltsbuch-daten`, `krypto-daten`) und gelten, wenn das Feld leer bleibt. Beide Apps brauchen **getrennte Repositories**, weil sie dieselben Dokumentnamen (`config/main`) benutzen.
- **Zwei getrennte Repositories, strikt.** Haushaltsbuch (`gh.js`, Schlüssel `hb-gh`) und Krypto-Buch (`ghk.js`, Schlüssel `kb-gh`) benutzen nie dasselbe Repository, denn beide schreiben nach `data/config/main`. Schutz: (1) Beim Verbinden wird der Repository-Name geprüft (`haushalt` bzw. `krypto` im Namen, gleiches Repository wie die andere App), (2) der Inhalt (Krypto: `data/orders/`, `wallets` in `config/main`; Haushalt: `data/monate|steuer|sprit/`, `config/main` ohne `wallets`), (3) vor **jedem** Synchronisieren, bevor etwas geschrieben wird. Bei Treffer: Fehlermeldung, nichts wird gespeichert, weitere Schreibversuche stoppen. Änderungen an `gh.js` und `ghk.js` immer in beiden Dateien gleich halten und `tguard.js` laufen lassen. Ein gemeinsames Repository wäre nur mit getrennten Unterordnern möglich (großer Umbau).
- **Börsen-API (`bn.js`):** Nur lesende Endpunkte, nie Handel oder Auszahlung. Schlüssel und Secret ausschließlich in `localStorage` `kb-bn`, nie in `S`, nie in GitHub, nie in Logs oder Fehlermeldungen. Die Antworten werden in Buchungsentwürfe mit `src` (`bn:`, `bnd:`, `bnw:`, `bnf:`, `bnp:`, `bnc:`, `bnx:`, `bnr:`) umgewandelt und laufen durch die Import-Vorschau (`IM`, `applyImport`). Nichts wird ohne Bestätigung gebucht. Neue Börsen bekommen ein eigenes Modul nach demselben Muster und einen Test mit simulierten Antworten (`tbn.js`). Die Abfragegrenzen (Gewicht, 90-/30-Tage-Fenster) einhalten.

## 14. Versionierung und Lieferumfang

- Jede Auslieferung erhöht die **Versionsnummer** sichtbar (unten in den Einstellungen).
- Android-Dateien heißen `Haushaltsbuch_v1.N.apk`, Update-Pakete werden nummeriert (zum Beispiel `Krypto-App-Update_v4.3.zip`). Alte Pakete werden ersetzt, nicht gesammelt.
- Der Service Worker erhält bei jeder Änderung einen neuen Cache-Namen, sonst sieht der Nutzer die alte Version.
- **Nur Dateien ausliefern, die sich geändert haben** (immer mit `www/sw.js` und der geänderten App-Datei), mit korrekten Projektpfaden und ohne unnötige Dateien. README.md und AI_RULES.md liegen bei, wenn es Neues gibt, ebenso ROADMAP.md, wenn sich Pläne ändern. Die Datei steht in der Nachricht, damit der Nutzer sie wiedererkennt. Ein Paket muss auf dem **aktuellen** Stand basieren, keine überholten Patches wiederverwenden.
- Die APK wird immer mit demselben Schlüssel signiert (Secret `KEYSTORE_B64`). Diesen Schlüssel nie ändern, sonst lassen sich Updates nicht installieren.
- Bei größeren Änderungen die betroffenen Bereiche kurz auflisten. `ROADMAP.md` führt die offenen Punkte und Pläne und wird bei jeder Auslieferung aktuell gehalten.

## 15. Checkliste vor Abschluss

- [ ] Ist die eigentliche Anforderung umgesetzt?
- [ ] Wurde sie an allen vergleichbaren Stellen und in beiden Apps umgesetzt?
- [ ] Funktioniert alles auf dem Handy und am PC, ohne abgeschnittene oder verschobene Elemente?
- [ ] Ist die Navigation inklusive Zurück-Weg geprüft?
- [ ] Bleiben bestehende Daten, Sicherung und Synchronisation unversehrt?
- [ ] Bucht nichts ohne Bestätigung, gibt es „Rückgängig" bei Datenänderungen?
- [ ] Sind Rechenregeln unverändert oder die Änderung bewusst, getestet und erklärt?
- [ ] Gibt es englische Texte für alles Neue?
- [ ] Sind Version, Cache-Name und Paketname erhöht?
- [ ] Wurde geprüft, was geprüft werden konnte, und sind nicht getestete Punkte (Netzwerk, Android, echtes Gerät) offen genannt?

## 16. Kommunikation

- Kompakt, sachlich, ehrlich, auf Deutsch in der Du-Form.
- Keine Erfolgsmeldung für Tests, Builds oder Funktionen, die nicht tatsächlich geprüft wurden.
- Klar sagen, wenn etwas nur gegen Testdaten geprüft wurde und im Echtbetrieb noch offen ist.
- Fehler zugeben und beheben, ohne Drama.
- Der Nutzer arbeitet oft spät und müde und hat viele Wünsche in einer Nachricht. Wünsche sauber aufteilen, nichts vergessen, am Ende kurz zusammenfassen, was erledigt ist und was noch aussteht.

## 17. Leitgedanke

**Der Nutzer beschreibt oft eine konkrete Stelle, meint aber eine allgemeine Regel.** Erkenne die Regel, übertrage sie auf beide Apps und halte die Konsistenz aktiv. Ist die Reichweite unklar, lieber eine gezielte Rückfrage als eine unvollständige oder uneinheitliche Lösung.

- Lange Abrufe (API, Sync) müssen Status in Wallet-Ansicht, Glocke und Importleiste zeigen und Ansichtswechsel überstehen (Vorschau persistieren, Verlassen warnen).
- Doppelte-Buchungen-Ignorierliste liegt in cfg.dupIgn.
- Synchronisieren ist EIN Knopf und EIN Symbol (SVG, identisch mit dem Lade-Symbol); neue Quellen (Börsen/APIs) hängen sich dort ein, keine eigenen „Abrufen“-Knöpfe.
- Börsen-Schlüssel gehen nie unverschlüsselt nach GitHub, nur als Passwort-verschlüsselte Datei backup/k-key.json (Krypto) – nie ins Haushalts-Repo, nie in data/.
- Versionsnummer: Bei jedem Update werden index.html UND krypto.html neu ausgeliefert (gleiche APP_VER), auch wenn sich nur eine Datei inhaltlich ändert.
- Prüf-Listen (Doppelte, Abweichungen) zeigen immer genug Kontext zum Entscheiden (Quelle, Uhrzeit, Hash, Gebühr, Richtung) und gruppieren nach Wallet. Gelöscht wird nie automatisch.
- Staking ist kein Verkauf/Abgang: Einlagern und Zurückholen sind Transfers von/zu einem Lager (Wallet-Art „Lager“); nur der Ertrag ist ein Reward. Ein Ausgleich-Zugang darf nicht das Kaufdatum neu setzen, wenn Coins aus einem Lager zurückkamen.

- Binance-Vorschau (IM, name 'Binance API') wird über `imPersist` → `db.bk.prevPut` (debounced) ins Repo gesichert, `pvRestore()` holt sie. Enthält Transaktionshistorie – nur im privaten Krypto-Repo.

- retList: Reward darf nicht größer sein als die gesendete Menge. dupPairs: Staking-/unterschiedliche Kategorien nie doppelt. dupDel übernimmt leere Felder (Hash/Notiz/Kategorie/Gebühr) in die behaltene Buchung.

- Spendenlink nur in `upd.js` (`U.DON`), dezent, nie als Pflicht oder Popup. Private Kontaktdaten stehen nicht im Code; der Nutzer trägt den Link selbst ein.

- **Fenster (Sheets) – Pflicht für jedes neue Fenster:** in die Kette in `render()` UND in `shOpen()`/`shCloseTop()` eintragen. Dann gilt automatisch: oben Einklapp-Balken (`shSync`), Zurück-Taste schließt nur das oberste Fenster (History-Marker `shx`), Antippen daneben schließt ohne Ansicht-Sprung. Keine eigenen `history.pushState`-Lösungen pro Fenster.
- Glocke: erledigte Auffälligkeits-Meldungen verschwinden automatisch (`ks` an der Meldung), „Alle entfernen“ vorhanden.
- „Kurs fehlt“ ist überall antippbar und öffnet die Coin-Zuordnung (`cgq`); Zuordnung liegt in `cfg.cn` (Repo-Sync), Kurse beim Start nachladen (`cgPrices`).

- Coin-Zuordnung (`cfg.cn[SYM]={id,n,img}`) muss immer sichtbar und änderbar/entfernbar sein; bei Auswahl Icon und Prüf-Infos zeigen.

- Texte zur API-Anbindung nie fest auf „Binance“ schreiben, sondern den Namen des Wallets/der Börse verwenden. Ist die Anbindung für eine Börse nicht eingebaut, ehrlich darauf hinweisen.

- Bestandscheck: `cfg.bnStand[walletId]={t,real}` wird bei jedem API-Abruf gesetzt; Abweichungen immer mit beiden Zahlen (Börse/App) zeigen, nie automatisch korrigieren.

- Jede Meldung „X warten auf Prüfung“ muss zu einer sichtbaren Liste dieser X Einträge führen. Zähler nur über wirklich neue/offene Einträge bilden.

- Coin-Aktionen (Kurs, zuordnen, ausblenden, Spam, NFT, abschreiben) müssen überall verfügbar sein, wo ein Coin mit Betrag steht (Übersicht UND Wallet). Neue Coin-Aktionen in `cmHtml()` UND in der Übersicht ergänzen.
- In `'use strict'`-Code keine nicht deklarierten Variablen zuweisen (war Fehler bei „ausblenden“).

- Eindeutiges (gleicher Hash, exakt gleiche Menge/Tag/Gegenseite) wird automatisch verbunden; nur Mehrdeutiges kommt in die Auffälligkeiten. Verbinden läuft nach jedem `save()` (entprellt). Sync-Daten gewinnen, Zuordnung der Buchung bleibt.

- Mehrere Börsen per API: immer über `EXI`/`EXC`/`exSet` gehen, nie „Binance“ fest schreiben. Quellen-Präfix (`bn`,`kc`,`gt`) steht in `src`; Prüfungen mit `apiSrc(src)` und `apiN(name)`. Neue Börse = Eintrag in `EXI`, Adapter mit derselben Rohstruktur, Worker-Pfad.
- Automatisches Paaren (`pairCross`) nur bei eindeutigem Partner und mindestens einer Sync-Seite; manuell+manuell oder Zugang mit Anschaffungskosten nie automatisch. Alles Mehrdeutige bleibt in den Auffälligkeiten.

- Anzeigen zum laufenden Abruf nie global (`BNST.busy`) verwenden, immer zusätzlich `BNST.ex===EXN(w)` prüfen.

- **Stichtag steht über allem:** Jede neue Prüfung, Meldung, Vorschlag oder automatische Änderung muss `afterCut(wallet, datum)` beachten. Buchungen vor dem Stichtag bleiben für die Steuer, werden aber nie mehr angefasst.
- Neue Sheets: Zustand darf nie ein leerer String sein (zählt nicht in `shOpen`), Liste = `'*'`.

- Beim Bestandsvergleich einer Börse immer das Lager der Börse mitzählen (`holdEx`/`lgHold`), sonst stimmen Earn-/Staking-Coins nie.
- Keine Ausrufezeichen-Balken in Zeilen: Abweichungen als kleine farbige Textzeile (`Börse …`), Aktionen mit einem Tippen und Rückgängig.
- Sync: so viele Infos wie möglich mitnehmen (Quelle, Art, Adresse, Order). Was die Börse nicht liefert, als „unbekannt“ kennzeichnen, nie raten.

- Börsen-Erkennung über den Namen (`EXN`) darf nie Lager treffen. Neue Wallet-Arten brauchen einen Reiter in der Wallet-Liste und die gleiche Aktiv/Archiviert-Logik.

- Zwei Arten, einen Bestand zu ändern, immer klar benennen: „Börse übernehmen“ (automatisch aus dem Stand der Börse) und „Abgleichen“ (Handeingabe). Nie beide „Abgleichen“ nennen.
- Aktionen auf Coins über Antippen von Icon/Name (`.cmtap`), keine eigenen „⋯“-Knöpfe pro Zeile.
- Sticky-Elemente in Karten: `overflow:hidden` bricht `position:sticky`, stattdessen `overflow:clip`.

- Tokens mit gleichem Kürzel werden über den Vertrag unterschieden (idCoin, S.cfg.ctr). Neue Importe müssen den Vertrag (ct) bis zu mkProps/bookItem durchreichen.
- Bestand ändern läuft über einen Dialog (adjHtml). Keine neuen parallelen Abgleichwege einbauen.

- Börsen-Abruf: nie globalen Zustand teilen. Laufzustand in BNSTX[ex], Vorschau in IMX[ex]; in bnRun nur lokale ST/im benutzen (nach einem await kann EXC/IMW ein anderes sein).

- Prüfen (ab 4.108): Nur drei Schritte: 1 Zusammen, 2 Lücken, 3 Stand. Prüfung und Vorschläge schreiben NIE selbst. Gebucht wird nur auf Klick (mit Rückgängig). Automatisch läuft nur: Sync, autoLink bei gleichem Hash (nur wenn PR-Vorschläge warten, ALKR-Sperre) und runRec. Kein automatisches Paaren (pairCross nur 'dry' als Vorschlag), kein automatisches Verwerfen/Neubewerten von Ausgleichen, keine Schleife über mehrere Runden. Lücken tragen ak:'luecke', Ausgleich auf den Börsenstand nicht.

- Rohdaten-Schicht (ab 4.109): Rohbuchung = isRaw(t) (API, CSV, Chain, Sync). Änderungen an ihren Kernfeldern (RAWK) speichert rawTrack() beim save() als t.rw0, Löschungen landen in S.cfg.trash. Neue Funktionen müssen dafür nichts tun, dürfen aber rw0/trash nie selbst löschen. Neue Felder, die Rohdaten beschreiben, in RAWK aufnehmen. Korrekturen (isFix) nie als Rohdaten behandeln.

- Ausgeblendete Buchung: t.hid=1 (und pairIgn=1, hpi merkt altes pairIgn). calc() filtert sie in whTx(); neue Rechenwege müssen whTx nutzen oder t.hid überspringen. Kleine Mengen mit qtyC() anzeigen (nie in Eingabefeldern). Mülleimer-Symbol immer IC.trash (rot). Menüs als Icon-Kacheln (.mt in .mgrid), kein langer Text.

- Auto-Sync: syncAllRun(silent) ist der einzige Sync-Weg (Knopf und Timer). Kein Render, wenn der Nutzer gerade tippt (asyRender). Kompaktzahlen: qtyC/prC nur zur Anzeige, qtyH/prH liefern HTML mit Auflösung (data-act=czx), nie in Eingabefelder oder textContent-Zuweisungen. Vorschau-Abwahl: IM.off[imKey(t)].

## 4.112
- Börsen-API ist pro Wallet: `w.xk` = Börsentyp, Registry `EXB` (Typen) und `EXI` (Instanzen, Schlüssel `typ_walletId`, wird per `exRegAll()` aufgebaut). Wallets ohne `xk` nutzen den Alt-Platz (erstes passendes Wallet). Neue Börsen-Logik immer über `EXI[EXC]`, nie über feste Typ-Kürzel.
- Betragsfelder: `calcin.js` (kein eval) wertet Rechnungen bei Enter/Blur aus; gilt für `<input inputmode="decimal">`, Opt-out `data-nocalc`. Neue Felder bitte mit `inputmode="decimal"` anlegen. Beide Apps laden calcin.js und sw.js listet es.

## 4.117
- Archive liegen unter `backup/a-*.json` (db.ar in ghk.js), nie in `data/` (kein Sync). Neustart löscht erst, nachdem das Archiv erfolgreich geschrieben ist. Wallets, Adressen und API-Schlüssel bleiben immer.

## 4.118
- Kurs-Lücken gibt es nur noch an einer Stelle: `kursScan()` (Übersicht-Zeile + Seite `coinz`). Ein zugeordneter Coin (S.cfg.cn[c].id) ohne Verlauf ist „load“, nicht „map“. CoinGecko-Fehler (429) nie als „nichts gefunden“ anzeigen.

## 4.120
- Stand einer Quelle immer über `effK(wid,CHK[wid])` lesen (frischester von bnStand/CHK). Nie `CHK[w].real` direkt zum Ausgleichen nutzen. Leerer Stand = nichts abbuchen.
- Transfers mit w2 leer/unbekannt gehören nicht in den Bestand (`holdings().ext`).

## 4.123 – Regeländerung
- API- und CSV-Importe werden AUTOMATISCH gebucht (Wunsch des Nutzers). Keine Bestätigungs-Vorschau mehr, wenn das Ziel-Wallet eindeutig ist. Pflicht: Doppel-Check (sameTx), Rückgängig in der Meldung, Eintrag im Protokoll (plog). Mehrdeutiges wird nur als Hinweis gezeigt, nie automatisch zusammengeführt. Ausgleiche und Stand-Abgleich bleiben Entscheidungen des Nutzers.

## 4.124
- Navigation: Aktionen eines Wallets öffnen ein Fenster (Sheet) und lassen den Reiter stehen (z. B. CSV-Import `CIS`, API einbinden `APB`). Kein `go()` aus einem Wallet-Menü, außer es ist ausdrücklich ein Sprung zu einer Liste, dann direkt gefiltert (`AUFW`, `STG` setzen).
- Auffälligkeiten je Wallet zählen über `wAufN(id)`, Sprungziel über `wAufStep(id)`.

- Fehler bei GitHub-Aktionen nie verschlucken: immer den echten Grund (HTTP-Status/Meldung) anzeigen und, wenn möglich, einen Ausweg anbieten.
- GitHub Contents-API: vor jedem PUT auf bestehende Datei die sha frisch holen (cache:no-store, Fallback Ordnerliste) und bei 422/409 einmal wiederholen.
- Capacitor im WebView ohne Bundler: Plugins über `Capacitor.registerPlugin` ODER `Capacitor.Plugins[Name]` holen (Fallback), nie nur registerPlugin annehmen. Am Handy testen, nicht nur im Browser.
- Chain-Sync: Bewegungen vor der letzten eigenen Buchung eines Wallets (`it.old`) werden nie automatisch gebucht, sondern getrennt gezeigt (Schutz vor Doppelbuchung mit Excel/CSV-Daten).
- Staking-Erkennung (Tiefenprüfung): nie für Transfers zwischen verschiedenen Börsen; innerhalb derselben Börse ist Staking (Earn) möglich. Wallet-Zuordnung von API-Transfers nur für die Seite der Börse korrigieren, nie die Gegenseite.

- **„Passt so“, „Nein“, „Ignorieren“** werden immer in `S.cfg` gespeichert (nie nur in `CHK` oder auf dem Gerät) und erscheinen in der Liste „Passt so“ im Reiter Prüfen mit „Wieder zeigen“. Stand-Abweichungen (`cfg.stIgn`) bleiben ausgeblendet, solange die Differenz gleich ist.
- **Zähler = Ansicht:** Reiter-Zahl Prüfen = Summe der drei Schritte; Stand-Zahlen werden bei jeder Anzeige frisch gerechnet (`standAll`), nie gemerkt.
- **Bereinigen** entfernt nur, was sicher überflüssig ist (Doppelklick ≤ 10 Min, gleicher Hash) und nie, wenn dadurch eine Lücke aufgeht (`rmSafe`), und nie vor einem Stichtag. Alles Unsichere ist ein Hinweis zum Bestätigen.
- **Sync von config und anderen Nicht-Monats-Dokumenten:** Dreiwege-Merge (`merge3`, Basis `bd`) in `gh.js` und `ghk.js` gleich; Test `tests/tmerge.js`.
- **CoinGecko-Abfragen in Mengen** laufen nur über die Warteschlange (`czRun`): Pause zwischen Anfragen, bei 429 warten und weitermachen, Stopp-Knopf, Fortschritt sichtbar. Automatische Suche liefert nur Vorschläge, zugeordnet wird erst nach Bestätigung.

## 4.142
- **Der Proxy ist global:** `PXG()` (localStorage `kb-px`), Karte `pxCard` unter Mehr. Nie wieder je Börse oder Wallet speichern oder abfragen. Alte Werte im Schlüssel-Platz (`px`) übernimmt `PXG()` und `pxSet()` entfernt sie. Adapter bekommen immer `proxy: PXG()`.
- **Kein Schlüssel-Platz ohne Zuordnung:** `exSet` lässt `EXC` unverändert, wenn `EXN(w)` leer ist. Darum öffnen `bnOpen` und `bnSh` für eine Börse ohne Zuordnung zuerst „API einbinden“ (`APB`), `bnSheet` zeigt dann die Börsen-Auswahl, und `bnRun` bricht ab, wenn `EXN(Wallet von IMW)!==EXC`. Neue Wege, die `bnRun` starten, setzen vorher `IMW` und rufen `exSet` auf.
- **Börse anlegen mit API:** `wApiNew`. Schlüssel liegen nur in `WKEY` (Speicher) und gehen beim Speichern in den Platz `kb-<typ>-<id>`. Nie in `W` oder `S`. Unvollständige Eingabe wird nicht gespeichert. Danach öffnet sich die API-Einstellung, abgerufen wird nichts von selbst.
- Ein neues Wallet startet mit einer leeren Adresszeile (`wsync` entfernt leere Zeilen beim Speichern).
- Gate.io-Fehler zeigen zusätzlich die Antwort der Börse (`message`).

## 4.150
- **Vorschlagslisten:** Feld mit Vorschlägen = `data-ac="1"` (Namen: Von/Nach, Coin, Tag) oder `data-ac="t"` (Freitext: Info im Haushaltsbuch, Notiz im Krypto-Buch). Im Haushaltsbuch laufen alle über `acKey`/`acItems`/`noteItems`, im Krypto-Buch über `<datalist>` plus den Tastatur-Listener am Ende von krypto.html. Neue Textfelder, in die man wiederkehrende Dinge tippt, bekommen eines von beiden.
- **Tasten (wie Excel):** Enter, Tab (Krypto) und Leertaste übernehmen den markierten Vorschlag, aber nur bei `data-ac="1"`. Freitext (`"t"`) wird nie ersetzt, dort wählt nur Enter aus der Liste. Umschalt+Leertaste tippt immer ein Leerzeichen. Test: `tests/tac.js`.
- **Gate.io/Gate.io EU und Fiat:** `/wallet/deposits` und `/wallet/withdrawals` liefern auch Euro. Fiat-Währungen (`FIAT` in kg.js) gehen nach `R.fiat` (wie Binance und Crypto.com), nie als Coin-Einzahlung. Fehlt trotz Euro-Guthaben jede Euro-Einzahlung, meldet der Sync eine Warnung. Test: `tests/tkg.js`.

## 4.151
- **Gate.io Bank-Einzahlung (SEPA):** `/wallet/deposits` liefert sie nicht (bei Gate EU belegt, Börsenstand stimmte, Einzahlung fehlte). Sie stehen nur im Spot-Kontobuch `/spot/account_book`. kg.js liest dort `currency=EUR` in 30-Tage-Fenstern (Seiten per `page`), erkennt Ein-/Auszahlung mit `GTLEDGER` (Code, Typ oder Text: dw, deposit, withdraw, fiat, sepa, bank; nie trade, fee, earn, convert u. Ä.) und legt sie nach `R.fiat`. Gleiche Beträge (±3 Tage) aus den Einzahlungen werden nicht doppelt gebucht. Nicht erkannte Zeilen (außer Handel und Gebühren) stehen als Warnung mit Code. **Offen:** Feldnamen und Codes des Kontobuchs sind aus der Gate-Doku nicht belegt, weil sie nicht abrufbar war. Wenn der echte Sync etwas anderes liefert, `GTLEDGER` anpassen.

## 4.152
- **Börsen-Schlüssel-Sync (Ausnahme zu „nie in GitHub“):** Schlüssel/Secret/Passphrase dürfen nur als `kcEnc`-Chiffretext (PBKDF2-250k + AES-256-GCM, Passwort bleibt auf dem Gerät) nach `backup/k-key-<id>.json` im privaten Krypto-Repo (`db.bk.keyPut/keyGet` in `ghk.js`). Nie Klartext, nie im Haushaltsbuch-Repo (`gh.js`). Wiederherstellen nur per Klick (Karte in Mehr). Test: `tests/tkey.js`.

## 4.153
- **Gate-Diagnose:** `run()` in kg.js hängt bei jedem Geldabruf eine Zeile „Diagnose“ an die Warnungen (Zähler Ein-/Auszahlungen, Euro-Anteil, Kontobuch-Codes). Nicht entfernen, solange die Gate-Euro-Felder nicht belegt sind.

## 4.154
- **Euro-Ein-/Auszahlung (`ein`/`aus`) in der Liste:** `txFT` ergänzt fehlendes Währungsfeld mit „€“ (alte Ausgleiche), `koiRow` zeigt die Gegenseite als „Bank / extern“ (`txDisp`, nur Anzeige, Salden bleiben unverändert). `euAdjTo` setzt `a:'€'`. Test: `tests/teuro.js`.

## 4.155
- **Käufe je Coin (Übersicht, `detail()`):** Zustand `LOT` (`m` Datum/Menge, `r` umgedreht, `n` Anzahl je `wallet|coin`), Aktionen `lsort`, `lmore`, `lless`; nur Anzeige, ändert keine Berechnung. Haltefrist als `.lf`-Text. Test: `tests/tlots.js`.

## 4.156 (Finanzplan Phase 6 bis 10)
- **Daten:** zweites Dokument `finanz/extra` (`FPDATA.emptyExtra/migrateExtra`): `ziele`, `ruecklagen`, `kredite`, `szenarien`, `profil`, `sp`. Der Plan (`finanz/plan`) bleibt unverändert. Ältere App-Stände ignorieren `extra`.
- **Rechenlogik** nur in `fp-calc.js` (rein, ohne DOM, `tests/tfp2.js`). Steuer- und Planungswerte nur in `fp-rules.js` (`RULES.stand`, `jahr`, `quellen` mit `geprueft`). Neue Steuerwerte kommen mit App-Updates. Im Januar eines neuen Jahres warnt die Glocke, solange `RULES.jahr` älter ist. Nur Werte, die gegen eine Quelle geprüft wurden, bekommen `geprueft:true`.
- **Machbarkeit:** Überschuss des Plans minus Raten von Zielen, Rücklagen und Krediten, die nicht mit `imPlan` markiert sind (kein doppeltes Abziehen).
- **Soll-Ist:** liest `monate/*` und `config/main` (Kategorie-Typen) nur lesend. Vergleich nach gleichem Kategorienamen. Der Finanzplan legt im Haushaltsbuch nie Buchungen an.
- **Inflation:** einmal pro Monat beim Öffnen, EZB-Reihe `ICP/M.DE.N.000000.4.ANR` (`FPCALC.INFL_URL`), Wert in `localStorage` `fp-infl`. Bei Fehler gilt der letzte Wert oder die Eingabe im Profil. Nicht gegen die echte Schnittstelle getestet (nur mit simulierter Antwort).
- **Benachrichtigungen:** Glocke (`erinnerungen`) in der App immer. Android: Plugin `@capacitor/local-notifications` (`package.json`, Recht `POST_NOTIFICATIONS` in `apk.yml`), geplant über `erinnerungsPlan` für 14 Tage um 9 Uhr. Beim Öffnen neu geplant, Schalter in der Glocke. Nicht auf einem Gerät getestet.
- **Neuerungen-Meldung:** `UPD.WN` in `upd.js`, einmal pro `key` und Gerät (`localStorage wn-<key>`). Beim nächsten Update `key`, Titel und Einträge ändern, sonst erscheint nichts Neues.
- **Namen in `A` (finanz.html):** Aktionsnamen sind global. Neue Aktionen nie wie vorhandene benennen (`rDel` gehört zur Zuordnung, Rücklage löschen heißt `rlDel`).
- Tests: `tests/tfp2.js`, `tests/tfz.js`, `tests/tfz2.js`, `tests/twn.js`.

## 4.157
- **Transfer mit leerer Seite:** Ein leeres `w`/`w2` nie durch das andere Wallet ersetzen (weder in der Anzeige noch im Formular). Anzeige: „Ziel unbekannt“ / „Herkunft unbekannt“. Test: `tests/ttransfer.js`.

## 4.158
- **Börse → Börse automatisch (Wunsch des Nutzers, Ausnahme zu „kein automatisches Paaren“):** `pairHalves()` läuft in `applyImport` und verbindet Abgang ohne Ziel mit Eingang ohne Herkunft (beide API, gleicher Coin, Menge netto oder netto+Gebühr, -1 h bis +48 h, Hash darf nicht widersprechen, genau ein Partner). Die zweite Quelle steht in `src2` (für `sameTx`). Test: `tests/ttransfer.js`.

## 4.159
- **Binance-Auszahlungen:** `amount` der Binance-API gilt als Menge ohne Gebühr (`net:true`, `fk=1` an der Buchung). KuCoin und Crypto.com übergeben weiter Menge inkl. Gebühr. Alte Buchungen werden nur per Knopf korrigiert (`feeFix`). Gate ist in diesem Punkt nicht geprüft.

## 4.160
- **`sameTx`:** Eingang (`w` leer) und Auszahlung (`w2` leer) sind nie Dubletten; API-Sätze verschiedener Börsen auch nicht. Sonst verschwinden Eingänge. Test dafür immer über `applyImport`, nicht nur über `pairHalves`.
- **Gebühr je Börse:** `wallet.fee` = '' / 'top' / 'in', angewendet mit `feeApply`.
