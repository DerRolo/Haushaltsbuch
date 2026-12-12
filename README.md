# Haushaltsbuch und Krypto-Buch

Zwei Apps in einer: ein **Haushaltsbuch** für Einnahmen, Ausgaben, Konten und Auto, und ein **Krypto-Buch** für Coins, Wallets, Börsen und die Steuer darauf. Beide laufen als **Android-App** (APK) und als **Web-App im Browser** (PC, Mac, iPhone, jedes Handy). Beide arbeiten mit denselben Daten, wenn du sie synchronisierst.

Es gibt kein Konto, keinen Server und keine Werbung. Deine Daten liegen in einem **privaten GitHub-Repository**, das dir gehört.

## Das Wichtigste in Kürze

- **Eine App, zwei Bereiche:** Oben rechts wechselst du mit einem Tipp zwischen Haushaltsbuch und Krypto-Buch.
- **Überall nutzbar:** Android-App, PC-Browser, iPhone-Browser. Die Web-Version lässt sich zum Home-Bildschirm hinzufügen und verhält sich dann wie eine App.
- **Synchron auf allen Geräten:** Handy und PC sehen dieselben Daten. Ein Kopplungscode verbindet ein neues Gerät in Sekunden.
- **Deine Daten bleiben bei dir:** Es gibt keinen fremden Server. Der Zugang wird auf dem Gerät gespeichert.
- **Rückgängig statt Angst:** Fast jede Aktion hat ein „Rückgängig". Gelöschtes kommt mit einem Tipp zurück.
- **Deutsch und Englisch**, umschaltbar in den Einstellungen.
- **Datensicherung** als Datei jederzeit möglich (Einstellungen).

---

## Haushaltsbuch

Für den Alltag: schnell buchen, übersichtlich auswerten, nichts doppelt pflegen.

### Buchen (Tab „Eintragen")
- Eine Buchung hat **Datum, Betrag, Von, Nach, Info** und **genau eine Kategorie**. Dazu optional **Zusätze** (mehrere Schlagworte), eine **Steuer-Rubrik** und einen **Beleg-Hinweis**.
- Die Kategorie wählst du in zwei Schritten: erst **Ausgabe, Einnahme oder Intern**, dann nur die passenden Kategorien dazu. Das ist auf dem Handy viel übersichtlicher.
- Die App **merkt sich** zu jedem Empfänger die letzte Kategorie, den Zusatz und die Steuer-Rubrik. Meist tippst du nur Betrag und Empfänger.
- Auch das zuletzt benutzte Konto und das zuletzt gewählte Datum bleiben stehen.
- Ein schwebender **„Buchen"-Knopf** unten rechts erscheint, solange der eigentliche Knopf außerhalb des Bildschirms ist.
- Selten gebrauchte Felder sind in Ausklappbereichen („Zusatz, Steuer, Beleg" und „Auto / Scheckheft"). Die App merkt sich, ob du sie offen gelassen hast.
- **⛽ Tanken** legt den Tankvorgang und die Buchung in einem Schritt an. **🔁 Serie nachtragen** bucht vergessene Zahlungen von … bis … auf einmal.
- **Am PC:** Enter springt zum nächsten Feld, Strg+Enter bucht sofort.

### Konten
- Girokonto, Bargeld, PayPal, Depot: Der Stand ist die Summe aller Buchungen.
- **Kontostand abgleichen:** Du gibst den echten Stand ein, die Differenz wird als „Ausgleich" gebucht. Ausgleich zählt weder als Einnahme noch als Ausgabe.
- Konten lassen sich in **Gruppen** zusammenfassen, **umbenennen** (alle alten Buchungen ziehen mit), **archivieren** oder löschen.

### Regelmäßige Zahlungen
- Miete, Abos, Versicherungen, Gehalt: einmal anlegen, die App bucht jede fällige Zahlung **beim Öffnen automatisch**.
- Wahlweise mit „manuell bestätigen", dann erscheint sie als Hinweis und du bestätigst oder überspringst sie.
- Oben siehst du, wie viel Fixkosten und feste Einnahmen pro Monat anfallen.

### Buchungen und Auswertung
- **Buchungen:** durchsuchen, filtern, bearbeiten, löschen.
- **Auswertung:** Einnahmen, Ausgaben und Übrig pro Monat, Jahr oder gesamt. „Wofür das Geld ging" nach Kategorien und die Entwicklung über die Zeit.
- **Export:** Auswertung als PDF, alle Buchungen als CSV, Jahresübersicht als PDF.

### Steuer (Haushaltsbuch)
- Alles, was du beim Buchen für die Steuererklärung markierst, landet automatisch in der passenden Rubrik, mit **Summe pro Jahr**.
- Buchungen mit Zusätzen wie Bildung, Spenden oder Versicherungen schlägt die App als Kandidaten vor.
- **Fahrten** (zum Beispiel zur Uni) mit Kilometern und einstellbarer Pauschale pro km. Tankkosten zählen nicht doppelt.
- **PDF** als Übersicht für das Finanzamt.

### Auto
- Mehrere **Fahrzeuge** (Auto, Motorrad), alte lassen sich archivieren.
- **Tankbuch** mit Verbrauch und Kosten pro 100 km, als druckbare Tabelle (PDF).
- **Scheckheft:** Inspektion, HU/TÜV, Reparatur, Reifen mit Datum und Kilometerstand. Die App merkt sich, wann etwas wieder fällig wird.
- **Fahrtenbuch** und **Kostenübersicht** (gesamt, pro Jahr, pro Monat).

---

## Krypto-Buch

Ein vollständiges Buch für deine Coins, gebaut für die deutsche Steuer, aber auch einfach als Übersicht nutzbar.

### Börse oder Wallet anlegen, Proxy für alle Börsen (ab 4.142)
- **Börse anlegen:** Art „Börse“ wählen, dann „Anbindung per API (optional)“: Börse antippen (Binance, KuCoin, Gate.io, Crypto.com), Schlüssel und Secret eintragen (KuCoin zusätzlich die Passphrase). Nach dem Speichern öffnet sich die API-Einstellung, abgerufen wird erst auf Knopfdruck. Unvollständige Angaben werden nicht gespeichert. Der Schlüssel liegt nur auf dem Gerät, nicht in den Wallet-Daten, nicht in GitHub und nicht in der JSON-Sicherung.
- **Wallet anlegen:** Die Zeile für die öffentliche Adresse steht sofort bereit (Netzwerk wählen, Adresse einfügen).
- **Proxy für Börsen:** Mehr → „Proxy für Börsen“. Eine Adresse gilt für alle Börsen und alle Konten. Das Feld im API-Formular entfällt, dort steht nur noch die aktuelle Adresse mit „Ändern“. Alte Einträge je Börse werden beim ersten Abruf übernommen. In der Android-App braucht es keinen Proxy.
- **Mehrere Konten bei derselben Börse (zum Beispiel zwei Gate.io):** Jedes Konto hat seinen eigenen Schlüssel-Platz. Ein Eintrag ohne Zuordnung fragt jetzt zuerst „Welche Börse ist es?“. Bis 4.141 konnte stattdessen das Fenster eines anderen Eintrags erscheinen, und der neue Schlüssel überschrieb den der ersten Börse. Wer das erlebt hat, trägt den Schlüssel der betroffenen Börse einmal neu ein.
- **Gate.io:** Lehnt Gate einen Schlüssel ab, steht in der Meldung jetzt auch die Begründung der Börse.
- **Gate.io EU (ab 4.143):** Eigene Börse in der Auswahl. Gate.io EU hat eigene Konten, eigene Schlüssel und die Adresse `api.gateeu.com`; Schlüssel von Gate.io international funktionieren dort nicht (und umgekehrt). Wer den Web-Proxy nutzt, muss den Worker mit `tools/crypto-proxy.js` neu deployen (neuer Pfad `/ge/`). Die APK braucht keinen Proxy.

### Design
In den Einstellungen beider Apps wählst du **Hell, Dunkel oder System** und ein **Farbschema**: Standard, Ozean, Wald, Sonnenuntergang, Lavendel, Rosé, Graphit, Sepia oder AMOLED-Schwarz. Jedes Schema gibt es in hell und dunkel. Die Wahl gilt für beide Apps zusammen.

### Verbinden
Beim ersten Start fragt jede App nach dem Daten-Repository: entweder per **Kopplungscode** von einem schon verbundenen Gerät oder **von Hand** mit GitHub-Name, Repository-Name und Zugangs-Token (leere Felder, Vorgaben als graue Platzhalter). Das Krypto-Buch kann zusätzlich den **Zugang des Haushaltsbuchs** übernehmen. Es legt dafür ein eigenes Repository `krypto-daten` an, damit sich die Apps nicht überschreiben.

**Getrennte Repositories:** Haushaltsbuch und Krypto-Buch brauchen **jeweils ein eigenes** Repository. Die Apps verweigern das Verbinden mit einem Repository, das Daten der anderen App enthält (geprüft am Namen, am Inhalt und vor jedem Synchronisieren), und schreiben dort nichts. So können Haushaltsdaten nie versehentlich überschrieben werden.

### Automatische Sicherungen (ab 4.28)
- Beide Apps legen höchstens einmal pro Tag eine Sicherung im eigenen Daten-Repo ab (`backup/h-1…5.json` im Haushalts-Repo, `backup/k-1…5.json` im Krypto-Repo, dazu `…-index.json`). Es gibt 5 Plätze, der älteste wird überschrieben. Die Dateien liegen außerhalb von `data/` und werden deshalb nicht auf die Geräte synchronisiert.
- Einstellungen → „Sicherungen“: Liste mit Datum und Anzahl der Buchungen, „Wiederherstellen“ (mit Rückfrage; der jetzige Stand wird vorher gesichert, außer er ist leer), „Jetzt sichern“. Haushaltsbuch zusätzlich „Aus Datei“ (nimmt die JSON-Sicherung aus „Komplette Sicherung“). Das Krypto-Buch hat „Wiederherstellen“ aus Datei weiter unter „Sichern (JSON)“.
- Wiederherstellen gilt für alle Geräte, sobald sie synchronisieren. Haushalt/Krypto-Wächter sperren die jeweils fremden Sicherungsnamen (`backup/k-`, `backup/h-`).
- Größe: etwa 220 Byte pro Eintrag, also bei 10.000 Einträgen etwa 2 MB je Sicherung.

### „Bald fällig“ einklappbar, einheitlicher Stift (ab 4.26)
- Die Vorschau über dem Eintragen-Formular ist standardmäßig zu („🔁 Bald fällig (2) ▾“), damit schnelle Buchungen nicht nach unten scrollen müssen. Antippen klappt die Liste auf, der Zustand bleibt gespeichert. Die Zeilen sind nur Anzeige, nichts darin führt woanders hin. Vorlauf: 7 Tage.
- Das Stift-Symbol ist überall das schlichte aus der Wallet-Zeile (Krypto-Reiter „Eintragen“, Haushalt „Bearbeiten“).

### Hinweise in Reitern, Zurück-Taste, Vorschau (ab 4.25)
- **Glocke (Haushalt):** Reiter „Doppelt · Namen · Auffällig · ⚡“ mit Zahl. Grau = nichts zu tun. Beim Öffnen springt sie zum ersten Reiter mit Inhalt. Die roten Zahl an der Glocke zählt weiter nur Doppelte, Namen und wartende Schnell-Einträge, nicht die auffälligen Buchungen.
- **Auffällige Buchungen** erscheinen wieder (vorher waren sie durch die strengere Regel aus 4.20 fast immer leer): ab 6 Buchungen beim Empfänger, mehr als das Fünffache des üblichen Betrags und mindestens 100 € darüber, nur die letzten 60 Tage, höchstens 15.
- **Zurück-Taste:** Sie schließt jetzt Fenster und Glocke, statt die App zu verlassen. Ursache war ein Namenskonflikt (eine eigene Funktion `history` verdeckte das Browser-`history`), dadurch funktionierten die Rückschritt-Einträge nie. Das gilt für alle Fenster im Haushaltsbuch.
- **Reiter mit Symbolen** (Eintragen-Seite im Haushaltsbuch: Buchung, Tanken, Serie, Schnell; im Krypto-Buch unter Buchen: Eintragen, Schnell, Regel, Import). Alle in einer Zeile, Symbol über dem Namen.
- **Bald fällig:** Über dem Formular zeigt das Haushaltsbuch Regelbuchungen, die in den nächsten 7 Tagen anstehen (bis zu vier, Tippen führt zu „Regelmäßig“).

### Prüfen: klare Knöpfe (ab 4.24)
- Farben überall gleich: **grün ✓ Passt so**, **rot 🗑 Löschen**, **orange ✎ Bearbeiten**, blau = Hauptaktion (zum Beispiel „Alle zu diesem“, „Buchen“).
- **Doppelbuchungen:** Jede Zeile hat ihr eigenes Löschen-Symbol. So gibt es keine Verwechslung mit „Erste/Zweite“.
- **Ähnliche Namen:** Zwei Spalten. Links immer der häufigere Name (blauer Knopf), rechts der seltenere. Jeder „Alle zu diesem“-Knopf steht direkt unter seinem Namen.
- **Auffällige Buchungen:** neu mit Löschen (Rückgängig im Hinweis möglich). Löschen in der Prüfliste lässt sich auch bei Doppelten rückgängig machen.
- Krypto-Buch: Der Knopf „Spam“ in den Buchungsvorschlägen ist jetzt rot mit Papierkorb-Symbol.

### Coin zuordnen, Kopfzeile, Update-Hinweis (ab 4.23)
- **Krypto-Buch, Übersicht:** Coin aufklappen → „Coin zuordnen“. Name oder Kürzel eintippen, „Suchen“, den richtigen Treffer antippen (Kürzel-Treffer stehen oben, mit Rang). Der Kurs wird danach über diese Zuordnung geladen. Ohne Treffer bleibt „Kurs ändern“ für die Eingabe von Hand.
- **Kopfzeile Krypto:** wie im Haushaltsbuch. „Gesamtwert“ und der Betrag fett, dahinter in Klammern, was investiert ist. Die Methode (FIFO) steht nur noch in den Steuer-Einstellungen.
- **Update-Hinweis:** Die APK sucht bei jedem Start nach einem Update (nicht mehr nur alle 12 Stunden) und zeigt ein Banner. „Später“ gilt nur bis zum nächsten Start. Neben der Versionsnummer oben steht dann ein ⬆.
- **Einstellungen:** Die Version mit „Was ist neu“ steht in beiden Apps ganz unten, unter der Sicherung.
- **Haushaltsbuch, Zuletzt-Liste:** Auf dem Handy ist „Rückgängig“ nur noch ein ↩-Symbol, damit die Kategorien mehr Platz haben.

### „Was ist neu“ in den Einstellungen (ab 4.22)
- Unter „Version … Details und Updates“ steht jetzt eine kurze Änderungsliste (Neu / Besser / Behoben), die letzten drei Versionen offen, ältere unter „Ältere Versionen“. Sie ist in der App eingebaut und funktioniert offline, in APK, Web-App und Browser gleich.
- Quelle ist `changelog.json`. `python3 gen_changelog.py` erzeugt daraus `www/changelog.js` (Anzeige) und `CHANGELOG.md`. Bei jedem Update zuerst dort die Zeilen eintragen, dann das Skript laufen lassen.

### Schwebender Knopf auch bei Schnell, kürzere Texte (ab 4.21)
- Der schwebende Knopf unten rechts (er erscheint, sobald der Speichern-Knopf außerhalb des Bildschirms liegt) gibt es jetzt auch bei „⚡ Schnell“ (Haushaltsbuch und Krypto-Buch). Er heißt dort **Merken**. Im Krypto-Buch gibt es ihn auch im Formular „Eintragen“ („Speichern“).
- Der Schnell-Knopf heißt kurz „Merken“ statt „Zwischenspeichern“, der Erklärtext ist auf eine Zeile gekürzt. Die Reiter im Krypto-Buch heißen „Eintragen · Schnell · Regel · Import“, damit sie in einer Zeile bleiben.

### Weniger Hinweise, Regelbuchungen in „Zuletzt“ (ab 4.20)
- **Auffällige Buchungen** erscheinen nicht mehr in der Glocke und zählen nicht mehr im roten Zähler. Sie stehen nur noch im manuellen Prüfen (Menü). Außerdem sind sie viel strenger: nur Buchungen der letzten 45 Tage, bei Empfängern mit mindestens 8 Buchungen, mehr als das Sechsfache des üblichen Betrags und mindestens 150 € darüber. Betrag 0, negativ oder weit in der Zukunft bleiben im Prüfen. Die Glocke meldet nur noch mögliche Doppelbuchungen, ähnliche Namen und wartende Schnell-Einträge.
- **Regelmäßige Buchungen** erscheinen jetzt in „Zuletzt“ (Sortierung „zuletzt eingetragen“), sobald sie gebucht wurden. Schon gebuchte ältere Regelbuchungen werden nach ihrem Datum einsortiert.

### Schnell-Einträge im Krypto-Buch, eigene Datei je Eintrag (ab 4.19)
- **Krypto-Buch:** Buchen → „⚡ Schnell“. Art (Kauf, Verkauf, Tausch, Transfer, Reward), Wallet antippen (aktive Wallets, zuletzt genutzte zuerst), Coin (Vorschläge aus den letzten 120 Tagen), Menge, „Zwischenspeichern“. Gebucht wird nichts. In der Liste zeigt „fehlt noch“, was zum Buchen fehlt. „Buchen“ öffnet das normale Formular, nach dem Speichern verschwindet der Eintrag. Die Glocke meldet neue wartende Einträge.
- **Speicherung:** In beiden Apps ist jeder Schnell-Eintrag eine eigene Datei (`hschnell/<id>` im Haushalts-Repo, `kschnell/<id>` im Krypto-Repo). So überschreiben sich Handy und PC nicht mehr. Entfernte Einträge werden als Grabstein `{i,del:1}` markiert. Schnell-Einträge aus 4.18 (in der Konfiguration) werden beim ersten Start automatisch umgezogen.
- Ohne Verbindung zum Repo liegen die Krypto-Einträge lokal (`kb-quick`).

### Haushaltsbuch: Schnell-Einträge, Glocke, bessere Vorschläge (ab 4.18)
- **Schnell-Einträge:** Eintragen → „⚡ Schnell“. Betrag eintippen, ein Konto antippen, einen vorgeschlagenen Empfänger antippen (oder tippen), „Zwischenspeichern“. Es wird nichts gebucht. Unten steht die Liste „Zwischengespeichert“. „Buchen“ übernimmt einen Eintrag ins normale Formular (alles vorausgefüllt, du ergänzt, was fehlt). Nach dem Buchen verschwindet er aus der Liste. Das ✕ entfernt einen Eintrag (mit „Rückgängig“). Die Liste wird mit deinen Einstellungen synchronisiert und gesichert.
- **Glocke:** Wie im Krypto-Buch. Rote Zahl für Neues. Die Liste zeigt wartende Schnell-Einträge, mögliche Doppelbuchungen, ähnlich geschriebene Namen und auffällige Buchungen, jeweils mit Knöpfen zum Korrigieren („Zweite löschen“, „Alle zu …“, „Bearbeiten“, „Passt so“).
- **Vorschläge nach Gewohnheit:** Bei Von und Nach stehen die Konten und Empfänger oben, die du in den letzten 120 Tagen am häufigsten benutzt hast. Hast du eine Seite gewählt, kommen die dazu passenden Gegenstücke zuerst. Schon der Klick ins leere Feld zeigt die Liste.
- **Eingeklappte Bereiche:** Unter „Zusatz, Steuer, Beleg“ und „Auto / Scheckheft“ stehen die gewählten Werte als kleine Chips, auch wenn der Bereich zu ist.

### Kursansicht, Börsen-API-Zugang, zuletzt benutzte App (ab 4.17)
- **Kursansicht:** In der Übersicht bei den Beständen auf den unterstrichenen **Kurs** (oder „Kurs fehlt“) tippen. Von unten öffnet sich ein Diagramm mit 1T, 1W, 1M, 1J und Max (Quelle Binance, notfalls CoinGecko). Mit dem Finger über das Diagramm fahren zeigt den Kurs zu jedem Zeitpunkt. „Kurs von Hand ändern“ setzt den Kurs in der App.
- **API-Zugang:** Wallets → Börse bearbeiten → „Anbindung per API“ → „Binance per API abrufen“. Außerdem im aufgeklappten Börsen-Wallet der Knopf „Per API abrufen“. Das Ziel-Wallet ist dann schon vorausgewählt.
- **Zuletzt benutzte App:** Haushaltsbuch und Krypto-Buch merken sich, wo du zuletzt warst, und öffnen beim Start wieder diese App. Der Wechselknopf setzt das neu.

### Wallet-Zeile (ab 4.16)
Adressen zeigen statt des Netzwerknamens das Coin-Symbol (Name als Tooltip). Bei mehr als drei Adressen klappt „+N weitere Adressen“ die ganze Liste aus. Das Synchronisieren ist nur noch ein Symbol (⟳, ✓ wenn synchron) direkt neben „Abfragen erlauben“.

### Binance per API (ab 4.15)
Buchen → Importieren → **Binance (API)**. Die App ruft Binance direkt vom Gerät ab, ohne Server dazwischen.
- **Schlüssel:** In Binance unter Konto → API-Verwaltung einen Schlüssel mit **nur Leserechten** anlegen. Schlüssel und Secret liegen nur auf dem Gerät (`localStorage` `kb-bn`), nie im GitHub-Repository und nicht im Backup. „Schlüssel löschen“ entfernt sie.
- **Was geholt wird (einzeln abwählbar):** Ein-/Auszahlungen (Krypto mit Hash, Euro, Karten-/Bankkäufe), Spot-Trades, Convert, Kleinstbeträge (→ BNB), Rewards/Airdrops und Simple Earn. Zusätzlich die Bestände (Spot, Funding, Earn).
- **Vorschau statt Automatik:** Alles landet in der üblichen Import-Vorschau. Gebucht wird erst nach „Importieren“. Schon vorhandene Buchungen (auch aus der CSV) werden erkannt.
- **Gebühren:** Auszahlungen: Betrag minus Gebühr wird übertragen, die Gebühr getrennt beim Sender gebucht. Kartenkäufe: Gebühr getrennt vom Kaufpreis.
- **Abgleich:** Nach dem Import werden die Binance-Bestände mit dem Wallet verglichen. Abweichungen erscheinen bei den Auffälligkeiten.
- **Trades:** Binance liefert Trades nur je Handelspaar. Die App prüft Paare zu allen Coins, die sie bei Bestand, Ein-/Auszahlungen, Convert und Rewards findet. „Weitere Coins“ und „Gründlich“ erweitern die Suche für Coins, die komplett verkauft wurden.
- **EUR-Werte:** Aus Binance-Kursen zum Zeitpunkt (geschätzt). Mit „EUR-Werte später holen“ geht der Abruf schneller, die Werte fehlen dann zunächst.
- **Grenzen:** Nicht getestet gegen das echte Konto (Entwicklung ohne Netzzugang). Pro Abruf werden mehrere hundert Anfragen gestellt. Delistete Paare werden evtl. nicht gefunden. Nicht-EUR-Fiat wird übersprungen.

### Version und Updates
- Oben rechts steht die Version (zum Beispiel `v4.9`). Unten in den Einstellungen zeigt „Version … Details und Updates“ App-Version, Build-Nummer der APK, Plattform und Repository.
- **Nach Update suchen** (nur sinnvoll in der Android-App) liest die neueste **Release** im öffentlichen GitHub-Repository. Gibt es eine neuere APK, erscheint „Update verfügbar“ mit **Installieren**. Die App lädt die Datei selbst herunter (mit Prozentanzeige) und startet die Installation. Du bestätigst nur noch einmal im Android-Dialog. Beim ersten Mal fragt Android, ob die App „Apps installieren“ darf. Ohne den eingebauten Installer (ältere APK) öffnet der Knopf stattdessen den Browser-Download. Optional sucht die App beim Start von selbst (höchstens alle 12 Stunden).
- **Sicherheits-Scans:** Android und der Hersteller (z. B. Xiaomi-Sicherheit, Google Play Protect) prüfen jede Installation selbst. Das kann die App nicht abschalten. In den Einstellungen dieser Systemdienste lässt sich die Prüfung für Apps aus anderen Quellen abschwächen oder ausschalten. Die Menünamen unterscheiden sich je nach Geräteversion.
- Updates lassen sich nur über die alte App installieren, wenn der **Signaturschlüssel gleich** bleibt. Dafür sorgt das Secret `KEYSTORE_B64`. Es darf nie geändert oder gelöscht werden.
- Die Web-Version aktualisiert sich beim Neuladen selbst.

### Benachrichtigungen (Glocke)
- Oben rechts zeigt die **Glocke** mit roter Zahl, was neu ist: neue **Auffälligkeiten** nach dem Synchronisieren und Coins, die **ab jetzt steuerfrei** sind (Haltefrist von einem Jahr erreicht). Antippen öffnet die Liste, die Zahl verschwindet. Ein Eintrag führt direkt zur Buchung oder Ansicht. Die Liste gilt pro Gerät und prüft beim Öffnen der App.
- **Einstellungen** sind in beiden Apps das **Zahnrad**. Der Wechsel zwischen Haushalt und Krypto sitzt direkt links davon.

### Haushaltsbuch: Buchen-Knopf
Der Buchen-Knopf ist grau, bis Datum, Betrag, Von, Nach und Kategorie ausgefüllt sind. Tippen zeigt, was noch fehlt. Der schwebende Knopf blendet sich aus, sobald der feste Knopf sichtbar ist oder du darunter bist.

### Kurse
- In der Übersicht lädt **„⟳ Kurse“** neben dem Gesamtwert die aktuellen Kurse (schnell). **„⟳ Verlauf“** neben 1W/1M/6M/1J/Max holt den Kursverlauf für die Grafik (dauert länger).
- Das **„i“** mit der Erklärung steht überall ganz rechts.

### Wallets und Börsen
- Beim Anlegen wählst du **Börse** (Binance, KuCoin …) oder **Wallet** (Ledger, MetaMask, Atomic Wallet …). Jedes hat seinen eigenen Bestand.
- Ein Wallet kann **mehrere öffentliche Adressen** in verschiedenen Netzwerken haben. Das Netzwerk wählst du aus einer Liste mit Logos.
- Ein Wallet kann einem anderen Menschen gehören („Verwahrt bei"), zum Beispiel Familie. Anteile lassen sich ausweisen („Mit anderen geteilt").
- **Vergleich bei ähnlichen Buchungen:** Fund aus der Blockchain und deine vorhandene Buchung stehen untereinander mit Pfeil, Menge, Datum und Hash. „Ja, dieselbe Transaktion“ verbindet beide und übernimmt Hash, Gegenadresse und Gebühr.
- **Netzwerk automatisch erkennen:** In der Netzwerk-Auswahl einer 0x-Adresse prüft **„🔍 Netzwerk automatisch erkennen“** alle EVM-Chains (Ethereum, BNB Chain, Polygon, Arbitrum, Optimism, Base, Avalanche) auf Guthaben und Transaktionen. Aktive Netzwerke lassen sich einzeln wählen oder alle zusammen übernehmen. Ein Netzwerkname im Feld passt nur, wenn die Adresse dazu passt.
- **Netzwerk:** Bei einer eingetragenen Adresse zeigt die Auswahl nur passende Netzwerke. BEP2-Adressen (`bnb1…`) werden erkannt, die Chain ist aber eingestellt; bitte die 0x-Adresse (BNB Chain, BEP20) nutzen.
- **Löschen oder zusammenführen:** Im Wallet-Editor gibt es **Zusammenführen** (Buchungen wandern in ein anderes Wallet) und **Wallet löschen** (mit Rückfrage und Rückgängig; Buchungen des Wallets werden mitgelöscht).
- **Status:** aktiv, archiviert, tot, gehackt, infiltriert. Tote und gehackte Wallets zählen nicht zum Portfolio, ihre Buchungen bleiben für die Steuer erhalten.

### Buchungen
- Kauf, Verkauf, Tausch, Transfer, Gebühr, Reward/Staking, Bestand, Verlust, Euro-Ein- und -Auszahlung.
- Ein Kauf kann auf Wunsch gleich die **Euro-Einzahlung** davor mitbuchen. Das Feld **Transaktions-Hash oder Link** ist überall verfügbar.
- **Regelmäßig:** Sparpläne und Staking-Rewards, die sich wiederholen.
- **Import per CSV:** Binance (Spot-Trade-History) und Atomic Wallet. Bereits vorhandene Buchungen werden erkannt und übersprungen.

### Übersicht
- Gesamtwert, investiertes Geld, Gewinn und Verlust, Verlauf als Grafik, Anteile pro Coin.
- Pro Coin: Menge, Kurs, Durchschnitts-Einkaufskurs und jede einzelne Anschaffung mit **„noch X Tage bis steuerfrei"**.
- Coins lassen sich **ausblenden**, als **verloren abschreiben** oder als **NFT / Sonstiges** markieren (zählt dann nicht in den Gesamtwert, bleibt aber für die Steuer erhalten).
- Kurse kommen aus der öffentlichen Binance-Abfrage, bei Bedarf auch von CoinGecko. Du kannst Kurse jederzeit von Hand überschreiben.

### Wallets abgleichen und Ordnung halten
- **Abgleichen** und **Auf 0 setzen** pro Coin und für das ganze Wallet, auch für das Euro-Guthaben.
- **Lücken und Korrekturen:** Eine eigene Ansicht zeigt, wo Bestand fehlt, und listet alle von der App oder dir eingetragenen Korrekturen mit Coin, Menge und Wallet. Einzelne oder ganze Gruppen lassen sich löschen.
- Die App schlägt **passende Buchungen** vor (zum Beispiel eine Abschreibung hier und eine fehlende Menge dort) und macht daraus auf Wunsch einen echten Transfer.
- **Stichtag** pro Wallet: Alles davor gilt als gesetzt und wird nicht mehr gemeldet.
- Mehrere Geräte gleichzeitig? Die Synchronisation führt Änderungen zusammen und verhindert doppelte oder wieder auftauchende Buchungen.

### Synchronisieren mit der Blockchain (auf Knopfdruck)
- Pro Wallet erlaubst du mit einer **Checkbox „Abfragen erlauben"**, dass der Stand abgefragt wird. Es wird nie dauerhaft im Hintergrund abgefragt.
- Mit **„⟳ Synchronisieren"** holt die App den aktuellen Bestand deiner Adressen und zeigt Abweichungen zu deinen Buchungen.
- Für Bitcoin und die Ethereum-Netzwerke (Ethereum, BNB Chain, Polygon, Arbitrum, Optimism, Base, Avalanche) schlägt sie dazu **Buchungen vor**: Transfers zwischen deinen Wallets werden als Transfer erkannt, Gebühren hängen an der Buchung. **Gebucht wird nur, was du bestätigst.**
- Wallets, denen du vertraust, können eindeutige Fälle **gleich automatisch eintragen**. Unklares (zum Beispiel ein Ausgang an eine fremde Adresse) bleibt immer offen.
- **Hash-Abgleich:** Stimmt der Transaktions-Hash mit einer deiner Buchungen überein, schlägt die App nichts doppelt vor, sondern fragt, ob es dieselbe Transaktion ist.
- **Auffälligkeiten:** Alles, was beim Synchronisieren auffällt, steht nicht in der Wallet-Liste, sondern in einer eigenen Ansicht über **⋯ → Auffälligkeiten**, nach Wallet sortiert: Buchungsvorschläge, Abweichungen („Bestand weicht ab"), Lücken und passende Buchungen. In der Wallet-Zeile bleibt nur eine Kurzinfo mit Link. Offene Vorschläge bleiben pro Gerät gespeichert.
- **Ähnliche Buchungen:** Bevor die App einen Transfer vorschlägt, sucht sie vorhandene Buchungen mit gleichem Coin, fast gleicher Menge (±2 %) und Datum (±10 Tage), zum Beispiel einen Verlust oder Bestand auf der Gegenseite. Du wählst: **„Ist dieselbe Transaktion"** (verbinden) oder **„Durch Transfer ersetzen"**. Beim Buchen eines Transfers warnt die App zusätzlich, wenn es beim Ziel-Wallet schon etwas Ähnliches gibt. So entsteht kein doppelter Abgang.
- **Spam:** Unerwünschte Token lassen sich markieren und werden danach überall ignoriert.
- Netzwerke mit Bestandsabfrage: Bitcoin, Ethereum, BNB Chain, Solana, Cardano, Tron, Polygon, Arbitrum, Optimism, Base, Avalanche, XRP, Celestia, Zilliqa, VeChain, Litecoin, Stellar, Cosmos, MultiversX (EGLD, früher Elrond).
- Bei jeder Abfrage sehen die öffentlichen Dienste die Adresse und deine IP-Adresse. Seed-Phrasen und Private Keys gehören nirgends in die App.

### Steuer (Krypto)
- Berechnung nach **FIFO oder LIFO**, wahlweise **je Wallet** oder **gemeinsamer Topf**.
- **Haltefrist von einem Jahr:** Veräußerungen danach sind steuerfrei, davor steuerpflichtig. Die Freigrenze ist hinterlegt (bis 2023: 600 €, ab 2024: 1.000 €).
- **Steuerbericht als PDF** mit großer Übersicht oben (steuerpflichtig, steuerfrei, Rewards), allen Veräußerungen, Rewards und Gebühren sowie einer **Anlage mit allen Korrekturbuchungen**.
- **CSV-Export** der Daten für Excel oder Steuersoftware.
- Export und Berechnungseinstellungen stehen im Steuer-Tab nebeneinander.
- **Wichtig:** Die App ersetzt keine Steuerberatung. Prüfe Ergebnisse und offene Lücken, bevor du etwas einreichst.

---

## Installation

### Android
1. Im Repository unter **Releases** die neueste Datei `Haushaltsbuch_v1.N.apk` laden.
2. Auf dem Handy öffnen, „Installation aus unbekannten Quellen" erlauben.
3. Beim ersten Start mit GitHub verbinden (Kopplungscode oder Zugang von Hand).

Updates: Neue APK laden und drüberinstallieren. Das klappt nur, wenn alle APKs mit demselben Schlüssel signiert sind (Secret `KEYSTORE_B64`, siehe unten). Ändert sich der Schlüssel, meldet Android einen Konflikt und die App muss einmal neu installiert werden.

### Web (PC, Mac, iPhone)
- Die Web-Version läuft über **GitHub Pages**. Link im Browser öffnen, optional „Zum Home-Bildschirm hinzufügen".
- Sie funktioniert auch auf Geräten, auf denen du keine APK installieren kannst (zum Beispiel iPhone).
- Nach einem Update einmal neu laden (Strg+F5 am PC). Die Versionsnummer steht ganz unten in den Einstellungen.

### Synchronisation einrichten
1. Zwei **private** GitHub-Repositories für die Daten anlegen: eines fürs Haushaltsbuch, eines fürs Krypto-Buch.
2. In der App einen Zugangstoken eintragen, oder auf einem schon verbundenen Gerät einen **Kopplungscode** erzeugen und ihn auf dem neuen Gerät einfügen.
3. Ab dann sind alle Geräte synchron. Oben rechts zeigt ein Punkt den Zustand („synchron", „lokal gespeichert").

---

## Technik

- Reine Web-Technik (HTML, CSS, JavaScript), kein Framework, jede App eine einzige Datei: `index.html` (Haushaltsbuch) und `krypto.html` (Krypto-Buch).
- Android-App: dieselbe Web-App in einer **Capacitor**-Hülle, gebaut von **GitHub Actions** (`apk.yml`). Jeder Lauf erzeugt eine nummerierte APK als Release.
- Web-Version: **GitHub Pages** (`web.yml`), läuft nach dem Android-Bau.
- Synchronisation: `gh.js` (Haushaltsbuch) und `ghk.js` (Krypto-Buch) speichern in deine privaten Repositories und führen Änderungen von mehreren Geräten zusammen.
- Offline-Fähigkeit über einen Service Worker (`sw.js`).
- PDF-Erzeugung mit jsPDF (im Ordner `vendor`).
- Netzzugriffe der Apps: GitHub (Sync), Binance und CoinGecko (Kurse), Icon-CDN (Coin-Logos, werden zwischengespeichert) und die Blockchain-Dienste, nur auf Knopfdruck.

### Schlüssel für Updates
Damit die APK sich über die alte installieren lässt, nutzt der Android-Bau immer denselben Signaturschlüssel. Er liegt als Secret `KEYSTORE_B64` in den Repository-Einstellungen (Settings → Secrets and variables → Actions). Die Fingerabdruck-Prüfsumme steht in den Release-Hinweisen. Sichere den Schlüssel, geht er verloren, muss die App neu installiert werden.

## Für Entwickler und KI-Helfer

Die verbindlichen Arbeitsregeln stehen in [`AI_RULES.md`](AI_RULES.md). Kurzfassung: Änderungen gelten app-weit für vergleichbare Stellen, beide Apps sehen und bedienen sich gleich, Daten und Einstellungen werden nie unbeabsichtigt überschrieben, und der Prüfstatus wird ehrlich gemeldet.

## 4.29 Binance-Status, Doppelte, Abschreibung entfernen
- Binance-API: Karte „API verbunden“ in Wallets, Leiste/Glocken-Puls während des Abrufs, Vorschau bleibt bei Wechsel/Neustart. Warnung beim Verlassen der App-Seite während des Abrufs. Echter Hintergrund-Abruf ist ohne natives Plugin nicht möglich (nur Wake Lock).
- Auffälligkeiten: Doppelte Buchungen (gleiche Wallet, ≤3 h, Menge ±0,5 %) → eine löschen oder „Passt so“.
- Bestandsabweichung: passende frühere Abschreibung/Zubuchung wird zum Entfernen angeboten.

## 4.30 Nur Neues laden
- Binance-Abruf lädt ab der letzten Übernahme (−14 Tage), Haken „Alles ab Startdatum neu laden“ für den vollen Abruf. Synchronisieren-Knopf groß oben.

## 4.32 Vergleich vor dem Import
- Binance-Vorschau zeigt „Jetzt / Nach Import / Nur API / Echt“ pro Coin und zählt, wie viele Coins mit dem Binance-Bestand übereinstimmen.

## 4.33 Ein Synchronisieren-Knopf
- Binance (API) läuft unter dem normalen „Synchronisieren“ (gesamt und pro Wallet, gleiches Symbol). Ergebnis wird als Vorschau zur Prüfung bereitgestellt, nichts wird ohne Bestätigung gebucht.

## 4.34 Schlüssel verschlüsselt sichern
- Binance-Formular: Karte „Schlüssel sichern“. Schlüssel+Secret werden mit Passwort (PBKDF2 250k, AES-256-GCM) auf dem Gerät verschlüsselt und als `backup/k-key.json` ins Krypto-Daten-Repo gelegt; „Wiederherstellen“ auf neuem Gerät.

## 4.35 Update-Knopf
- Grüner Pfeil neben der Glocke, nur sichtbar wenn ein Update bereitsteht (Web: lädt neu; APK: lädt und installiert). Beide Apps tragen immer dieselbe Versionsnummer.

## 4.36 API-Tag am Binance-Wallet
- Am Binance-Wallet sitzt ein antippbarer „API“-Tag (grün = verbunden, grau = nicht eingerichtet). Er öffnet Einrichten/Wiederherstellen/Abrufen. Die API-Karte oben in Wallets entfällt.

## 4.37 Binance im Web
- Binance blockiert Abrufe aus dem Browser (CORS). Im Web erscheint dazu eine klare Meldung, der Web-Sync überspringt Binance. Abrufen nur in der Android-App; Schlüssel wiederherstellen geht auch im Web.

## 4.38 Binance im Web/iOS über eigenen Proxy
- Seit 4.142 unter Mehr → „Proxy für Börsen“ (gilt für alle Börsen; vorher im Binance-Formular). Einrichtung: bei Cloudflare (kostenlos) einen Worker anlegen, Inhalt von `tools/crypto-proxy.js` einfügen, deployen, die Adresse (https://….workers.dev) eintragen. Das Secret verlässt das Gerät nie (Signatur lokal). Der Proxy leitet nur GET auf /api/ und /sapi/ weiter. Grenzen: Binance kann Cloudflare-IPs je nach Region ablehnen; ist der API-Schlüssel auf feste IPs beschränkt, passt der Proxy nicht.

## 4.41 API-Schiebemenü, Solana, BEP2
- „API“-Tag am Binance-Wallet öffnet ein Menü von unten (Formular, Sichern, Abrufen). Danach „Vorschau prüfen ›“.
- Solana: getBalance/Token einzeln statt Batch, Hosts publicnode, mainnet-beta, drpc, omniatech; Fehlermeldung listet jeden Host.
- BNB Beacon Chain (BEP2) eingestellt: erscheint als Hinweis, nicht als Fehler.

## 4.42 API-Einstellung (Schiebemenü)
- Kopf: Börsenname als Marke + „API-Einstellung“ + ⓘ + ▾ zum Einklappen; Inhalt scrollt; Handy-Zurück schließt das Menü. Schlüssel/Secret zeigen ✓ wenn gespeichert. Text steht hinter ⓘ. Das Formular ist börsenneutral gedacht; umgesetzt ist bisher nur Binance (weitere Börsen brauchen je einen Adapter).

## 4.43 Auffälligkeiten pro Wallet, Doppelte im Detail
- Leiste „Alle | Wallet n“ in den Auffälligkeiten; „!“-Marke am Wallet; Doppelte Buchungen als zwei Karten (Quelle, Uhrzeit, Hash, Gebühr, Richtung) mit je „Diese löschen“ und „Passt so, beide behalten“.

## 4.44 Lager (Staking) und Staking-Rückkehr
- Wallet-Art „Lager“: Zwischenstation (Staking, Sperre). Nicht abfragbar, Coins zählen weiter zu deinem Bestand.
- Buchen → Chip „Staking“: Transfer mit Lager-Auswahl (Von/Nach), „＋ Neues Lager anlegen“.
- Auffälligkeiten → „Mögliche Staking-Rückkehr“: Ein Ausgleich-Zugang, zu dem vorher ein Transfer in ein Wallet/Lager ging, wird als Rücktransfer + Reward vorgeschlagen (Datum änderbar). Ignorieren über cfg.retIgn.

## 4.45 Doppelte genauer, Rückkehr klarer, Vorschau haltbar
- Doppelte: gleicher Hash (+ gleiche Art/Coin/Ziel) = „sicher doppelt“. Zwei verschiedene Hashes oder ein anderes Transfer-Ziel sind nie doppelt.
- Staking-Rückkehr: Karte zeigt „Wird entfernt“ (alter Zugang) und „Wird gebucht“ (Transfer + Reward).
- Binance-Vorschau liegt in IndexedDB (kein 5-MB-Limit wie localStorage) und überlebt App-Neustarts.
- Großer Knopf heißt „Sync“.

## Binance-Vorschau im Repository (4.46)
Die Ergebnisse eines Binance-API-Abrufs (Vorschau vor dem Buchen) liegen zusätzlich in deinem privaten Krypto-Repo (`backup/k-preview.json`, außerhalb von `data/`). Auf anderen Geräten wird sie beim Start, beim Öffnen von „API" und über die Glocke geholt. Nach dem Buchen/Verwerfen wird sie als leer markiert.

## Spenden (4.48)
Unter der Versionsanzeige erscheint „☕ Projekt unterstützen“, führt zu ko-fi.com/derrolo. Der Link steht in `upd.js` bei `U.DON`; leer = Hinweis aus.

## 4.49
Fenster mit Einklapp-Balken und sauberer Zurück-Taste, Glocke mit „Alle entfernen“, Wallets-Knopf „Kurse“, „Kurs fehlt“ führt zur Coin-Zuordnung.

## 4.50
Coin-Suche mit Icons, „Infos zu diesem Coin prüfen“ (Icon, Name, Rang, Kurs, 7-Tage-Verlauf, Vertragsadresse) und sichtbarer, änderbarer Zuordnung (Entfernen möglich).

## 4.51
API-Beschriftungen nennen die jeweilige Börse. Die Abfrage selbst ist bisher nur für Binance eingebaut; bei anderen Börsen weist die App darauf hin.

## 4.52
Wallets ohne Bestand (unter 1 €, mit Buchungen, ohne offene Auffälligkeiten) stehen unter Aktiv und Archiviert in einem aufklappbaren Bereich. Bestandscheck: nach einem Binance-API-Abruf wird der Börsen-Stand gemerkt (`cfg.bnStand`) und im aufgeklappten Wallet pro Coin und für Euro mit ! gegen den App-Bestand geprüft.

## 4.53
Binance-Vorschau listet die einzelnen neuen Buchungen. Die Glocke zählt nur wirklich neue Buchungen; ohne Neues keine Meldung.

## 4.54
Coin-Aktionen überall: „Als Spam markieren“ und im Wallet der Knopf „⋯ Coin“ mit allen Aktionen. Icon nach Zuordnung sofort richtig.

## 4.56
Automatisches Verbinden läuft jetzt auch beim Start und nach jeder Änderung (`alkSoon` in `save()`). Gleicher Hash = dieselbe Transaktion, mehrere Teile (Tausch) werden über `hxs` verbunden.

## 4.57
**KuCoin und Gate.io (API, nur Lesen).** `kg.js` (`KCAPI`, `GTAPI`) liefert dieselbe Rohstruktur wie `bn.js` und nutzt `BNAPI.toDrafts(R,agg,{p,n})`. Börsen-Tabelle `EXI` (Name, Quellen-Präfix bn/kc/gt, Speicher `kb-bn/kb-kc/kb-gt`, Modul); die aktive Börse steht in `EXC` und wird über `exSet(walletId)` gesetzt. KuCoin braucht Passphrase. Schlüssel-Sicherung `backup/k-key.json` jetzt `{v:2,ex:{bn,kc,gt}}` (alter Binance-Stand wird gelesen). Der Worker `tools/crypto-proxy.js` (v2) leitet `/kc/` und `/gt/` weiter und muss neu bereitgestellt werden. Annahmen, nicht gegen echte Server geprüft: KuCoin-Auszahlung ohne Gebühr im Betrag, Gate mit Gebühr; Gate-Trades in 30-Tage-Fenstern; KuCoin-Fills nur ein Jahr; kein Earn/Staking.

**Gegenbuchungen über Wallets (`pairCross`)**: `verlust` bei A + `bestand` bei B → ein `transfer`. Bedingungen: ein Wallet verschieden, gleicher Coin, Menge B ≤ A und ≤ 2 % weniger (Rest = Gebühr), gleicher Hash oder höchstens 24 h Abstand, mindestens eine Seite aus Sync (`hx`, API-Quelle oder Tag Sync), Zugang ohne Anschaffungskosten, und auf beiden Seiten genau ein Partner. Läuft in `autoLinkRun` (nach jedem `save()`), also auch rückwirkend. Rückgängig über den Toast.

**Tiefenprüfung** (Transfer im selben Wallet) zählt in `NAUFF()` mit.

## 4.58
`BNST.ex` merkt sich die Börse des laufenden Abrufs; Anzeigen (`synSt`, API-Tag, `bnDif`) prüfen `IM.ex`/`BNST.ex` gegen `EXN(w)`. Je Börse speichert `BNSx` ein Feld `fail` (letzter Fehler) für die Tag-Farbe. Es gibt weiterhin genau eine Vorschau (`IM`) und einen Abruf (`BNST`) zugleich.

## 4.59
**Abgleich-Assistent** (`ASH`, `asAll`, `asHtml`): Sheet mit Wallet-Liste und je Wallet sechs Schritte; Zähler aus `PR`, Vorschau `IM`, `dupPairs`, `retList`, `deepList`, `gapScan`, `bnStand`. Schritt „Bestand“ gesperrt, solange Schritte davor offen sind. Sheet-System: `ASH='*'` Liste, sonst Wallet-ID (in `shOpen`/`shCloseTop`).
**Stichtag (`w.cut`)** gilt in `prClean`, `dupPairs`, `retList`, `deepList`, `pairCross`, Lücken und Import. Test: `tcut.js`.

## 4.60
Schlüssel-Sicherung je Börse: `db.bk.keyGet(id)`/`keyPut(id,o)` → `backup/k-key.json` (Binance, altes Format) und `backup/k-key-kc.json`, `k-key-gt.json`. Der Fehlertext von GitHub wird in `wr` an die Meldung gehängt.

## 4.61
**Bestandscheck:** `bnAdjOne(w,c)` / `bnAdjAll(w)` setzen den Bestand direkt auf den gemerkten Stand der Börse (`S.cfg.bnStand`) und buchen `Ausgleich` mit Rückgängig. Ziel = Börse minus Bestand der Lager dieser Börse (`lgHold`). Eurobetrag über `euAdjTo`.
**Lager einer Börse:** `lagersEx(w)` (Lager, deren Name zur Börse passt), `lagerOfEx(wid,create)` legt „<Börse> Stake“ an oder aktiviert es, `holdEx` = Wallet + Lager. Platzhalter `'$L'` in API-Entwürfen (`bn.js`) wird beim Import (`applyImport`), in der Vorschau (`imListHtml`, `simHold`) aufgelöst.
**Binance Earn:** `R.earnMoves` aus `simple-earn/{flexible,locked}/history/{subscriptionRecord,redemptionRecord}` → Transfer Wallet↔Lager, Tags Staking/Stop Staking, Quelle `bne:`. Antwortfelder aus der Binance-Doku übernommen, **nicht gegen echtes Konto geprüft**.
**Mehr Infos:** Adresse (`cp`) bei Ein-/Auszahlungen, Reward mit Tag „Bonus Reward“ und Notiz „Quelle: …“. Vorschau-Summe nennt Abrufzeitraum und neueste Buchung. Tests: `tearn.js`.
**Assistent:** Fortschrittsbalken, Karten je Schritt, letzter Schritt mit Abgleichsliste (`bnDifList`).

## 4.62
`EXN(w)` liefert für Lager (`k:'lager'`) nie eine Börse, damit „Binance Stake“ kein API-Tag/Abruf bekommt. Wallet-Reiter: `WT` (alle/boerse/wallet/lager, `kb-wt`), `WLH` Lager ausblenden (`kb-wlh`), Filter `fk` in `V.wallets`.

## 4.63
Icons in `IC` (wallet, head, tool, chart, list, cards, sync). Wallet-Kopfleiste `.wtop` (Icons + ⓘ rechts) und `.wtr` (Sync). `.cmtap` = Coin antippen → `cm`. `.wcol` sticky „Einklappen“ (braucht `.card.flat{overflow:clip}` und `--hh` = Höhe des Headers, in `render()` gesetzt), Aktion `wcol`. Knöpfe: `bnAdj` = „Börse übernehmen“, `adj` = Handeingabe.

## 4.64 (01.12.2026)
Begriffe: Storage (früher Lager), Exchanges, Null. Wallet-Leiste mit Sync-Symbol. Menü (Vierfeld-Symbol) enthält jetzt die dauerhaften Werkzeuge und die Ausblend-Schalter für Archiviert/Versteckt/Storage. Assistent-Schwebeknopf unten rechts. Verlauf zeigt Profit und Gebühr mit Coin-Menge. Buchungsformular kompakter. Einstellungen: Sicherung oben.

## 4.65 (01.12.2026)
Icons für Exchanges und Wallets (aus derselben Quelle wie die Coin-Icons, beim Anzeigen geladen und lokal gemerkt). Sync-Symbol je Wallet in fester Spalte. Coin-Fenster als Kacheln.

## 4.66 (01.12.2026)
Coin-Identität: S.cfg.ctr merkt je Kürzel den ersten gebuchten Vertrag. Abweichender Vertrag mit gleichem Kürzel → Name KÜRZEL·XXXX (idCoin). Gilt für Blockchain-Abfragen; ältere Buchungen ohne Vertrag werden nicht rückwirkend geprüft. Bestandsdialog vereinheitlicht („Bestand ändern“). Lücken-Auto-Zubuchung nur nach Rückfrage.

## 4.67 (01.12.2026)
Haushaltsbuch: Tabs Eintragen, Verlauf, Auswertung, Konten, Autos, Regelmäßig, Steuer. Auto → Diagramme, nächster Termin je Wartungsart (v.iv), Glocke „Gebucht“ (localStorage hb-autolog). Krypto: Profit des Jahres in der Kopfzeile, stabile Coin-Reihenfolge je geöffnetem Wallet.

## 4.68 (01.12.2026)
Krypto: Kopfzeile mit Umschalter Gesamtwert / Investiert / Profit (localStorage kb-hsm). Assistent → Lücken öffnet direkt das Wallet (WARNW).

## 4.69 (01.12.2026)
Gesamt-Sync robuster: Pool von 3 für Wallets, Börsen nacheinander mit Fehlersammlung, Zusammenfassung am Ende; hängende Läufe (>3 min) werden neu gestartet; Börsen-Vorschau je Wallet in IMX.

## 4.70 (01.12.2026)
Börsen-Abruf pro Börse getrennt: BNSTX[exchange] (Zustand), IMX[exchange] (Vorschau), BNST ist ein Proxy auf die aktuell gewählte Börse (EXC). bnRun hält lokal ST/im, damit parallele Läufe sich nicht überschreiben. Benachrichtigungen tragen ex.

## 4.71 (01.12.2026)
Bestände sortierbar (localStorage kb-srt). Kopfzeile: vier Ansichten. Kursverlauf: hist() lädt Binance-Tageskurse seitenweise (endTime) bis zur ersten Buchung, ergänzt über USDT/BTC; HP.v=2, alter Cache wird einmal neu geladen. Diagramm-Hinweis bei fehlenden Kursen.

## 4.72 (02.12.2026)
Kursverlauf: `hist()` nutzt für Coins mit Zuordnung (`cfg.cn`) zuerst CoinGecko (`histCG`, market_chart, 365 Tage, Pause zwischen Aufrufen, ein Wiederholversuch), USDT wird aus `EURUSDT` berechnet (1/Kurs). `histOne(c)` lädt nach `cgPick` den Verlauf des Coins nach. Hinweis unter dem Diagramm: Coins als `.cmtap`-Chips (Act `cm`) mit Coin-Menü. Netzwerk nicht getestet (Sandbox ohne Internet).

## 4.73 (02.12.2026)
Neue Ansicht `V.coinz` (Act `coinz`, Menü ⋯, Reiter Übersicht bleibt markiert): offene Coins (Kurs oder Kursverlauf fehlt) mit Zuordnen/Spam, Zugeordnetes in `sec('czdone')`. `ensureMapHist()` lädt beim Öffnen für Coins mit `cfg.cn` ohne `HP.p[c]` den Verlauf nach (einmal pro Sitzung, `MHT`). Hinweis unter dem Diagramm einklappbar (`sec`-Schlüssel `hmiss`). Kopfzeile „Kumuliert“. Assistent: Erledigtes in `sec('asdone')` bzw. `sec('asdoneS')`. Netzwerk nicht getestet (Sandbox ohne Internet), Oberfläche im Headless-Browser mit Testdaten geprüft.

## 4.74 (02.12.2026)
Tutorial-Fenster: gemeinsame `www/tutorial.js` (`window.TUT`, Einträge in `ITEMS` mit `app`, `t`/`h`, `te`/`he`, `v` für das Video). Haushaltsbuch: `A.tut` über `openModal` (Zurück schließt nur das Fenster). Krypto-Buch: Flag `TUTO` in der Sheet-Kette (`render`, `shOpen`, `shCloseTop`), Acts `tut`/`tutX`, Eintrag im ⋯ Menü. Videos liegen in `www/tutorial/` (mp4, H.264, kurz und komprimiert), `sw.js` lässt `/tutorial/` aus dem Cache heraus (Videos brauchen Range-Anfragen) und listet `tutorial.js`. Die Videos stecken in der APK mit, große Dateien vergrößern sie.

**Crypto.com (Exchange-API v1, nur Lesen).** `kg.js` (`CDAPI`): signierte POST-Anfragen (`private/user-balance`, `get-deposit-history`, `get-withdrawal-history`, `get-trades`), Quellen-Präfix `cd`, Speicher `kb-cd`. Gilt nur für das Exchange-Konto, die Crypto.com App hat keine API. Der Worker `tools/crypto-proxy.js` (v3) erlaubt dafür POST auf `/cd/` und muss neu bereitgestellt werden. Annahmen, nicht gegen den echten Server geprüft: Signatur und Feldnamen nach Dokumentation aus dem Gedächtnis, Auszahlungsbetrag ohne Gebühr, Trades in 30-Tage-Fenstern (Rückfall auf 1 Tag), kein Earn/Staking.

## Prüfen (ab 4.108)
Drei Schritte: **1 Zusammen** (Doppelte, Transfers zwischen Börsen/Wallets/Storages, Storage-Rückkehr), **2 Lücken** (Herkunft, Tiefensuche, Lücke ergänzt), **3 Stand** (Abgleich mit Börse/Wallet/Chain, Ausgleich). **Bereinigen** räumt nur Sicheres auf. Nichts wird ohne Klick gebucht.

## Rohdaten und Korrekturen (ab 4.109)
Roh (API, CSV, Chain) · Korrekturen (Lücke ergänzt, Ausgleich, Zuordnung) · manuell. Umgedeutete oder gelöschte Rohbuchungen lassen sich unter Prüfen → „Rohdaten und Korrekturen“ wiederherstellen.

## Verlauf (ab 4.110)
Menü ⋮ je Buchung: Bearbeiten, Details, Ausblenden (zählt nirgends mit, diagonal durchgestrichen), Löschen. Filter für Ausgeblendete oben neben der Ansicht.

## Auto-Sync (ab 4.111)
Einstellungen → Auto-Sync. Läuft nur bei offener App. Echter Hintergrund-Sync bei geschlossener App ist in der Web-App nicht möglich.

### 4.112
API-Einbindung je Wallet (Wallet-Menü → API einbinden), CSV-Import im Wallet-Menü, Rechnen in Betragsfeldern (`calcin.js`).

### 4.113
Übersicht: „Kein Kursverlauf“ und „ohne aktuellen Kurs“ einheitlich mit ⓘ-Erklärung.

### 4.114
Fix: „Kein Kursverlauf“ in der Übersicht aufklappbar.

### 4.116
Verlauf-Tags (Sync/manuell) bereinigt, „Staking?“-Hinweis, „Ohne Wallet“ in Beständen.

### 4.117
Archiv & Neustart: Stand mit Zeitstempel archivieren und leeren, zurückholen, endgültig löschen. Neue Datei im Repo: `backup/a-<Zeit>.json` + `backup/a-index.json`.

### 4.118
Coin-Zuordnungen: Kurs und Kursverlauf zusammen, gruppiert nach Besitz/Vergangenheit, alle Zuordnungen mit ID, robuste Suche.

### 4.119
Diagnose-Datei (Mehr → Fehlersuche), unverschlüsselt, ohne Schlüssel.

### 4.120
Stand-Quelle vereinheitlicht (frischester Stand gewinnt), Phantom-Wallet „Ohne Wallet“ → „Ausgezahlt an unbekannt“.

### 4.121
API-Import wird bei falschem Börsen-Wallet hart abgebrochen.

### 4.122
Erster API-Abruf nach Neustart immer vollständig.

### 4.123
API- und CSV-Buchungen automatisch, Rückgängig in der Meldung.

### 4.124
CSV-Import als Fenster am Wallet, Auffälligkeiten direkt je Wallet.

### 4.125
Stand-Abgleich mit klaren Begriffen (Quelle/gebucht), Hinweis bei Wallets ohne Buchungen.

### 4.126
Neustart: Fehlergrund beim Archivieren sichtbar, Datei-Sicherung als Ausweg.

### 4.127
Archiv/Neustart: 422-sha-Fehler behoben.

### 4.128
Handy: Export/Sichern wieder möglich.

### 4.129
Chain-Sync: ältere Historie getrennt, neue eindeutige Fälle automatisch.

### 4.130
Bereinigen und Tiefenprüfung: Börsen-Transfers nicht mehr verfälscht.

### 4.131
Tiefenprüfung: Same-Börse-Transfers wieder Staking-Kandidat.

### 4.143
Neue Börse „Gate.io EU“ (eigene Adresse api.gateeu.com, eigener Schlüssel-Platz, Proxy-Pfad /ge/).

### 4.142
Börse beim Anlegen per API verbinden, Proxy global unter Mehr, Schutz vor falschem Schlüssel-Platz (zweite Gate.io-Börse), Gate.io-Fehler mit Begründung der Börse.


## Finanzplan (ab 4.148)
- Eigene Seite `www/finanz.html`, erreichbar über den Modul-Knopf oben rechts („Haushalt ▾“ / „Krypto ▾“ / „Finanzplan ▾“).
- Die Daten liegen im selben GitHub-Repository wie das Haushaltsbuch unter `data/finanz/` (derzeit `finanz/plan`). Aus dem Haushaltsbuch wird nur gelesen (`fp-read.js` erlaubt Schreiben ausschließlich unter `finanz/`). Das Krypto-Buch verweigert ein Repository mit Finanzplan-Daten.
- Rechenlogik ohne Oberfläche: `fp-core.js` (Umrechnung, Zuordnung, Übersicht), `fp-data.js` (Schema, Migration), `fp-read.js` (Zugriffsschutz). Tests: `tests/tfp.js`.
- Bildschirmtests mit jsdom (`npm i jsdom`, dann `node tests/tfz.js` und `node tests/thb.js`). Ohne jsdom werden sie übersprungen.
- Die Sicherung des Haushaltsbuchs enthält die Finanzplan-Dokumente. Beim Wiederherstellen werden nur Dokumente zurückgeschrieben, die in der Sicherung stehen.
