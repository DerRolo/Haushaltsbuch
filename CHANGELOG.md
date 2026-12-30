# Änderungen

Quelle: `changelog.json`. Daraus entstehen `changelog.js` (Anzeige in den Einstellungen) und diese Datei (`python3 gen_changelog.py`).

## 4.160 (30.12.2026)

**Neu**
- Börse bearbeiten: Auswahl, ob die Gebühr bei Auszahlungen zur Menge dazukommt oder darin enthalten ist

**Behoben**
- Einzahlungen bei einer Börse wurden verworfen, wenn kurz vorher eine fast gleich große Auszahlung bei einer anderen gebucht war. Dadurch fehlten sie und erschienen als Abweichung
- Abweichungen: Knöpfe stehen nebeneinander statt untereinander

## 4.159 (30.12.2026)

**Behoben**
- Binance: Bei Auszahlungen wurde die Gebühr doppelt abgezogen, dadurch blieb ein Restbestand stehen. Neue Abrufe rechnen richtig
- Schon gebuchte Auszahlungen lassen sich unter Prüfen mit „Binance-Gebühr korrigieren“ nach Bestätigung berichtigen

## 4.158 (30.12.2026)

**Neu**
- Krypto-Buch: Auszahlung bei einer Börse und passende Einzahlung bei einer anderen (per API) werden beim Abruf automatisch zu einem Transfer verbunden, wenn es genau einen Partner gibt

## 4.157 (30.12.2026)

**Behoben**
- Krypto-Buch: Auszahlungen ohne bekanntes Ziel wurden als Börse → dieselbe Börse angezeigt. Jetzt steht dort „Ziel unbekannt“, bei Einzahlungen „Herkunft unbekannt“
- Krypto-Buch: Beim Bearbeiten eines Transfers bleibt eine unbekannte Seite unbekannt, statt still das erste Wallet zu übernehmen
- Binance: Euro-Ein- und Auszahlungen mit Status „Finished“ werden nicht mehr übersprungen
- Börsen-Abruf: Hinweise und Fehler stehen nach dem automatischen Eintragen im Protokoll

## 4.156 (25.12.2026)

**Neu**
- Finanzplan: Ziele (Monatsrate bis zum Termin), Rücklagen mit Notgroschen-Empfehlung und Machbarkeitsprüfung gegen den Überschuss
- Finanzplan: Kreditrechner (Rate, Laufzeit, Zinsen, Sondertilgung, Jahresübersicht) und Sparplan-Rechner mit Kosten, Steuer und Inflation
- Finanzplan: Szenarien (zum Beispiel Gehalt +10 %) im Vergleich zum Plan, ohne den Plan zu ändern
- Finanzplan: Steuern und Inflation. Die Inflation holt die App einmal im Monat selbst (EZB). Steuerregeln kommen mit den App-Updates, „Regeln prüfen“ sucht ein Update
- Finanzplan: Soll-Ist-Vergleich mit den Buchungen im Haushaltsbuch (nach Kategorie)
- Finanzplan: Glocke mit Erinnerungen, in der Android-App auch als Benachrichtigung um 9 Uhr
- Finanzplan: Update-Bereich und Tutorial
- Beim ersten Öffnen nach diesem Update erscheint einmalig ein Fenster mit den Neuerungen (Web und App)

## 4.155 (20.12.2026)

**Neu**
- Übersicht (Krypto-Buch): Bei einem aufgeklappten Coin lassen sich die Käufe nach Datum oder Menge sortieren und mit einem Tipp umdrehen (älteste oder neueste zuerst). „… N weitere Käufe anzeigen“ klappt jetzt auf, „Weniger anzeigen“ wieder zu

**Verbessert**
- Übersicht: Die Haltefrist steht schlicht als Text („frei ab 12.03.27 · noch 8 Monate“ oder „steuerfrei“) statt als farbige Pille

## 4.154 (20.12.2026)

**Verbessert**
- Krypto-Buch: Euro-Einzahlungen zeigen „Bank / extern → Wallet“, Euro-Auszahlungen „Wallet → Bank / extern“, statt eines leeren Strichs

**Behoben**
- Euro-Einzahlungen und -Auszahlungen im Krypto-Buch: Automatische Ausgleichsbuchungen zeigten „– → –“ ohne Betrag. Jetzt steht dort der Betrag, auch bei schon vorhandenen Buchungen. Neue Ausgleiche bekommen das Euro-Feld gleich mit

## 4.153 (20.12.2026)

**Verbessert**
- Gate.io und Gate.io EU: Der Sync meldet jetzt immer eine Diagnosezeile (wie viele Ein- und Auszahlungen, wie viele davon Euro, welche Codes das Euro-Kontobuch enthält). Damit lässt sich sehen, warum Euro-Einzahlungen fehlen

## 4.152 (20.12.2026)

**Behoben**
- Börsen-Schlüssel: Die Karte „Alle Börsen-Schlüssel sichern“ im Krypto-Buch (Mehr) fehlte, weil die Sync-Datei die nötigen Funktionen nicht hatte. Jetzt werden die Schlüssel aller Börsen, auch Gate.io EU, mit deinem Passwort verschlüsselt (AES-256) im privaten Krypto-Repo gesichert und am Handy mit „Alle wiederherstellen“ geholt. Klartext liegt nie in GitHub

## 4.151 (19.12.2026)

**Behoben**
- Gate.io und Gate.io EU: Bank-Einzahlungen in Euro fehlten weiter, weil Gate sie nicht bei den Einzahlungen ausliefert. Der Abruf liest jetzt zusätzlich das Euro-Kontobuch und bucht Euro-Ein- und Auszahlungen daraus (nie doppelt, wenn sie schon bei den Einzahlungen stehen). Was darin nicht erkannt wird, steht beim Sync als Warnung mit Code, Anzahl und Summe

## 4.150 (19.12.2026)

**Neu**
- Vorschläge: Das Feld Info (Haushaltsbuch: Eintragen, Bearbeiten, Regeln) und das Feld Notiz (Krypto-Buch) schlagen jetzt frühere Texte vor. Im Haushaltsbuch stehen Infos zum gleichen Empfänger oben. Im Krypto-Buch kommen nur selbst getippte Notizen in die Liste, keine Import- oder Sync-Texte

**Verbessert**
- Vorschläge: Die Leertaste übernimmt wie in Excel den markierten Vorschlag, bei Von und Nach im Haushaltsbuch sowie bei Coin und Tag im Krypto-Buch. Umschalt+Leertaste tippt ein normales Leerzeichen, zum Beispiel für einen neuen Namen, der mit einem vorhandenen beginnt

**Behoben**
- Gate.io und Gate.io EU: Euro-Einzahlungen und -Auszahlungen werden jetzt als Euro-Buchung (ein/aus in €) eingetragen. Vorher wurden sie als Coin „EUR“ behandelt und fehlten dadurch im Euro-Bestand, sodass sie als Zubuchung nachgetragen werden mussten. Liefert die Schnittstelle trotz Euro-Guthaben keine Einzahlung, steht beim Sync eine Warnung

## 4.149 (14.12.2026)

**Verbessert**
- Neues App-Icon: das Buch mit Münze, sauber neu gezeichnet. Jeder Teil hat seine eigene Münze: € im Haushaltsbuch, ₿ im Krypto-Buch, ein Tortenstück im Finanzplan (Browser-Tab und Startbildschirm)

## 4.148 (11.12.2026)

**Neu**
- Finanzplan: Neues drittes Modul mit eigener Seite (finanz.html). Bereiche: Übersicht, Plan (Einnahmen und Ausgaben), Ziele, Investieren und Mehr. Ziele, Investitionen, Rücklagen, Finanzierungen, Szenarien sowie Steuern und Inflation folgen in den nächsten Updates
- Finanzplan, Plan: Planpositionen für Einnahmen und Ausgaben, einmalig, wöchentlich, monatlich, vierteljährlich, halbjährlich oder jährlich, mit Beginn und Ende. Alles wird auf einen Monatswert umgerechnet, Einmaliges steht getrennt
- Finanzplan, Zuordnung: Regelmäßige Buchungen aus dem Haushaltsbuch lassen sich einer Planposition zuordnen (Suche, Mehrfachauswahl, schon zugeordnete sind markiert). Die Beträge folgen live dem Haushaltsbuch. Ändert oder löscht du dort eine Regel, zeigt der Plan eine Warnung und du kannst die Änderung übernehmen. Es entstehen weder Kopien noch Buchungen
- Modul-Menü: Der Knopf oben rechts („Haushalt ▾“, „Krypto ▾“, „Finanzplan ▾“) wechselt zwischen den drei Modulen und merkt sich das zuletzt benutzte
- Sicherung: Enthält jetzt auch die Daten des Finanzplans. Beim Wiederherstellen werden nur Finanzplan-Dokumente zurückgeschrieben, die in der Sicherung stehen

**Behoben**
- Das Krypto-Buch verweigert jetzt auch ein Repository, das Finanzplan-Daten enthält (wie schon bei Haushaltsbuch-Daten)

## 4.147 (10.12.2026)

**Neu**
- Auto, Kosten: Jede Kostenart ist antippbar und öffnet eine Liste aller zugehörigen Buchungen (neueste zuerst, mit Summe). Auch die Zellen der Jahres- und Monatstabelle öffnen die Liste für dieses Jahr bzw. diesen Monat. Eine Buchung antippen zum Ansehen, Bearbeiten oder Löschen, danach bist du wieder in der Liste. Tankvorgänge öffnen das Tankbuch-Formular
- Auto, Anschaffung: Neue Arten „Kaufpreis“, „Anschaffungsnebenkosten“, „Umbau/Investition“ und „Außergewöhnliche Einmalzahlung“ (beim Buchen unter „Art“). Sie zählen nicht zu den laufenden Kosten. Die Übersicht zeigt „Laufende Kosten“, „Anschaffung“ und „Gesamt inkl. Anschaffung“ getrennt, Durchschnitte und Kosten pro Kilometer beruhen nur auf den laufenden Kosten

**Behoben**
- Auto, Kostenübersicht: Buchungen mit einer Art, die nicht in der Liste stand, fehlten in der Aufstellung, obwohl sie in der Summe mitzählten. Sie erscheinen jetzt auch in der Liste

## 4.146 (10.12.2026)

**Neu**
- Proxy für Börsen: Knopf „Worker prüfen“ zeigt, ob dein Cloudflare-Worker den aktuellen Code hat (Abfrage nur auf Tipp, nur an deinen eigenen Worker). Dazu ein Knopf „Cloudflare öffnen“ und ein Hinweis, was nach einem App-Update zu tun ist
- Der Worker-Code heißt jetzt überall tools/crypto-proxy.js (Version 4, meldet seine Version unter /version)

**Behoben**
- Offline-Liste (Service Worker) enthielt calcin.js nicht, die Rechenfelder im Krypto-Buch fehlten dadurch ohne Netz

## 4.145 (10.12.2026)

**Behoben**
- Euro-Abgleich mit der Börse: Die Einbuchung („Euro-Guthaben mit Börse abgeglichen“) bekam das Datum von jetzt und stand damit hinter allen Käufen. Darum meldete die Lückenprüfung jeden Kauf als „fehlt in …“. Jetzt wird die Einzahlung kurz vor den Zeitpunkt gesetzt, an dem das Euro-Guthaben erstmals ins Minus rutscht. Gilt auch für „Euro-Guthaben abgleichen“ von Hand und für „Alle von der Börse übernehmen“. Bereits gebuchte Ausgleiche lassen sich über Bearbeiten auf das richtige Datum setzen

## 4.144 (10.12.2026)

**Behoben**
- Gate.io EU: Der Abruf scheiterte mit „Missing required header: Timestamp“, weil Gate EU schon die öffentliche Zeitabfrage ohne Zeitstempel ablehnt. Die App sendet ihn jetzt mit, und die Zeitabfrage ist bei Gate.io (EU und international) optional: Schlägt sie fehl, geht der Abruf trotzdem weiter

## 4.143 (10.12.2026)

**Neu**
- Krypto, Börsen-API: Neue Börse „Gate.io EU“. Gate.io EU ist ein eigenes Unternehmen mit eigenen Konten, eigenen API-Schlüsseln und eigener Adresse (api.gateeu.com). Ein Schlüssel von Gate.io international wird dort abgelehnt und umgekehrt. Beim Anlegen oder unter „API einbinden“ also je nach Konto „Gate.io“ oder „Gate.io EU“ wählen

**Behoben**
- Gate.io EU: Ein Schlüssel aus dem EU-Konto meldete bei „Gate.io“ immer „ungültig“, weil die App nur den internationalen Server fragte

## 4.142 (10.12.2026)

**Neu**
- Krypto, Börse anlegen: API gleich mit verbinden. Börse wählen (Binance, KuCoin, Gate.io, Crypto.com), Schlüssel und Secret eintragen, bei KuCoin die Passphrase. Nach dem Speichern öffnet sich die API-Einstellung, abgerufen wird erst auf Knopfdruck
- Krypto, Wallet anlegen: Die Zeile für die öffentliche Adresse steht sofort bereit
- Einstellungen: „Proxy für Börsen“. Die Proxy-Adresse gilt jetzt für alle Börsen und wird nur einmal eingetragen. Bisherige Einträge je Börse werden automatisch übernommen

**Behoben**
- Börsen-API: Hatte ein Eintrag noch keine eigene API-Zuordnung (zum Beispiel eine zweite Gate.io-Börse), konnte „Per API abrufen“ den Schlüssel einer anderen Börse zeigen und überschreiben. Jetzt fragt die App zuerst, welche Börse es ist, und speichert nichts ohne Zuordnung
- Gate.io: Wird der Schlüssel abgelehnt, steht in der Meldung zusätzlich der Grund der Börse

## 4.141 (07.12.2026)

**Verbessert**
- Krypto, Wallets: „Löschen“ jetzt direkt im Wallet-Menü (⋮). Ohne Buchungen sofort mit Rückgängig, mit Buchungen nach Rückfrage. Gespeicherte Stände und Einstellungen des Wallets werden mit entfernt

## 4.140 (07.12.2026)

**Neu**
- Haushaltsbuch, Konten: Anlagekonten (Gruppe wie Anlagen, Investieren, Depot, ETF, Krypto oder Haken beim Konto). Du trägst den aktuellen Wert ein, ohne dass gebucht wird. Die Konten-Ansicht zeigt Wert, eingezahlt und Plus/Minus in € und %, je Konto, je Gruppe und für alle Anlagen zusammen
- Gesamtvermögen (Kopfzeile, Konten, Vermögensverlauf) rechnet bei Anlagekonten mit dem eingetragenen Wert. Einzahlungen nach der letzten Eingabe werden dazugerechnet

## 4.139 (07.12.2026)

**Neu**
- Coin-Zuordnungen: „Automatisch suchen“ fragt CoinGecko für alle Coins ohne Zuordnung langsam nacheinander ab. Bei Überlastung wartet die App eine Minute und macht von selbst weiter, Stopp jederzeit. Ergebnis sind Vorschläge (sicher, wahrscheinlich, unsicher) mit Alternativen; zugeordnet wird erst mit ✓ oder „Alle sicheren und wahrscheinlichen übernehmen“
- „Alle fehlenden Verläufe laden“ lädt die Kursverläufe zugeordneter Coins in einer Warteschlange, ebenfalls mit Warten statt Abbruch. Nach dem Übernehmen startet das automatisch

## 4.138 (07.12.2026)

**Neu**
- Prüfen, Schritt 2: „Aus Storage zurück“. Fehlt in einem Wallet ein Coin, den du vorher aus genau diesem Wallet in ein Storage geschickt hast und der dort noch liegt, schlägt die App einen Rücktransfer vor (Kaufdatum und Einstandspreis bleiben). Auch archivierte Storages zählen
- Prüfen, Schritt 1: „Sieht doppelt aus“. Gleiche Ausgleiche mit mehr als 10 Minuten Abstand werden nur noch gezeigt, nie automatisch entfernt, und nur, wenn beim Löschen keine Lücke aufgeht
- Prüfen: Liste „Passt so“ mit allem, was du weggeklickt hast, und „Wieder zeigen“

**Behoben**
- „Passt so“ bei Stand-Abweichungen (vorher „Ignorieren“) ging beim nächsten Sync oder Neustart verloren. Jetzt im Repo gespeichert; es kommt nur wieder, wenn sich die Differenz ändert
- Einstellungen und Listen (Stichtage, Passt so, Ignoriert) konnten von einem anderen Gerät mit älterem Stand überschrieben werden. Jetzt werden beide Stände zusammengeführt (beide Apps, mit Test)
- Eine Toleranz für alle Stand-Vergleiche (Prüfen, Soll-Bestand, Wallet): Euro 1 Cent, Coins 1 Millionstel. Vorher meldete der Soll-Bestand Abweichungen, die Prüfen verschwieg

## 4.137 (07.12.2026)

**Neu**
- Prüfen: Karte „Stichtage“ mit Mehrfachauswahl. Wallets anhaken (oder „Alle auswählen“) und mit einem Tippen den Stichtag setzen oder entfernen, mit Rückgängig
- Soll-Bestand prüft jetzt auch Wallets mit öffentlicher Adresse automatisch (letzter Sync-Stand). Der Stand wird im Repo gemerkt und gilt damit auf allen Geräten

**Behoben**
- Prüfen: Die Zahlen bei „Stand“, am Reiter und bei den Wallet-Filtern (z. B. Binance 14, Gate.IO 8) wurden nur beim Sync gemerkt und nie neu gerechnet. Jetzt werden sie bei jeder Anzeige frisch gerechnet. Reiter-Zahl = Summe der drei Schritte
- Euro-Abweichungen unter 1 Cent werden nicht mehr gemeldet (vorher: Meldung, aber „Als Einzahlung“ sagte „Stimmt schon“)
- Bereinigen löschte gleich große Lückenfüllungen zu verschiedenen Zeitpunkten als „überflüssig“ (z. B. 9 mal 1 USDT bei Binance). Danach gingen die Lücken wieder auf, der Kreislauf begann von vorn. Jetzt gilt nur als doppelt, was höchstens 10 Minuten auseinanderliegt, und nichts wird entfernt, wenn dadurch eine Lücke aufgeht
- Bereinigen ändert nichts mehr vor dem Stichtag eines beteiligten Wallets; Euro-Lücken vor dem Stichtag werden nicht mehr gemeldet

## 4.136 (07.12.2026)

**Behoben**
- „Lücken füllen“ setzt keinen Stichtag mehr. Der Stichtag blendet alle Meldungen davor aus (Lücken, Tiefenprüfung, Chain-Vorschläge) und war bei dir auf allen Wallets automatisch gesetzt worden, sodass echte Fehler unsichtbar blieben. Bestände verändert er nicht

## 4.135 (07.12.2026)

**Behoben**
- Prüfen, Quelle ≠ Buchungen: Auf den Coin-Namen tippen zeigt sofort alle Buchungen dieses Coins in diesem Wallet im Verlauf, alle bereits aufgeklappt (bei Euro: alle Euro-Buchungen)
- Buttons deutlich kleiner und kürzer (Zubuchen, Abschreiben, Ausblenden); bei Euro heißt es „Als Auszahlung“ bzw. „Als Einzahlung“, weil das keine Abschreibung (Verlust) ist
- „Alle Abweichungen ausgleichen“ bleibt beim Scrollen oben stehen

## 4.134 (07.12.2026)

**Behoben**
- Stand-Abgleich: Eine Abschreibung wird je Wallet und Coin nur noch einmal gebucht. Vorher wurde dieselbe Differenz je Lücke erneut abgeschrieben (z. B. USDT 43 mal, BUSD und ADA je 4 mal) und erzeugte immer neue Meldungen und falsche Verluste
- Lücken bleiben einzelne Zubuchungen zu ihrem jeweiligen Zeitpunkt (das Zusammenfassen aus 4.133 ist zurückgenommen, weil es Haltefrist und Einkaufsdatum verfälschen würde)

## 4.132 (06.12.2026)

**Behoben**
- Solana-Adresse, Cardano- und Blockfrost-Schlüssel stehen jetzt auch in der Datensicherung und im Repo. Vorher lagen sie nur im Browserspeicher des jeweiligen Geräts und waren nach Gerätewechsel oder Neuinstallation weg

## 4.131 (06.12.2026)

**Behoben**
- Tiefenprüfung: Transfers innerhalb derselben Börse werden wieder als mögliches Staking vorgeschlagen (Earn/Flexible gibt es dort wirklich). Zwischen zwei verschiedenen Börsen schlägt die App nie Staking vor, weil das nie derselbe Wallet ist

## 4.130 (06.12.2026)

**Behoben**
- Bereinigen verschiebt bei Börsen-Transfers nur noch die Seite der Börse selbst. Bisher wurde auch das Gegen-Wallet (z. B. Binance bei einer KuCoin-Auszahlung) ins KuCoin-Wallet gezogen, dadurch entstanden Transfers „KuCoin → KuCoin“
- Tiefenprüfung (Staking-Erkennung): Transfers innerhalb einer Börse werden nicht mehr als Staking vorgeschlagen, und das Wort „Auszahlung“ allein gilt nicht mehr als Hinweis auf Staking

## 4.129 (06.12.2026)

**Verbessert**
- Chain-Wallets: Bewegungen, die älter sind als deine letzte Buchung im Wallet (z. B. aus dem Excel), werden nie mehr automatisch gebucht, sondern in einer eigenen eingeklappten Gruppe „Ältere Chain-Historie“ gezeigt, mit einem Knopf „Alle überspringen (schon gebucht)“
- Neue Chain-Bewegungen werden bei eindeutigen Fällen jetzt bei allen Wallets automatisch gebucht (vorher nur bei Wallets mit Auto-Schalter)
- Buchungsvorschläge: Abgänge und Überträge stehen oben, reine Gebühren unten; „Eindeutige buchen“ und die Zahl gelten nur für neue Vorschläge

## 4.128 (06.12.2026)

**Behoben**
- Handy-App: Sichern, PDF- und CSV-Export gehen wieder (Fehler „registerPlugin is not a function“). Gilt für Krypto-Buch und Haushaltsbuch
- Update-Suche in der App findet das Update-Plugin wieder

## 4.127 (06.12.2026)

**Behoben**
- Archiv/Neustart: Fehler „HTTP 422 – sha wasn't supplied“ behoben. Die App holt die Datei-Kennung jetzt frisch (ohne Zwischenspeicher, notfalls über die Ordnerliste) und versucht es bei 422/409 einmal neu

## 4.126 (06.12.2026)

**Verbessert**
- Neustart: Schlägt das Archivieren im Repo fehl, zeigt die App jetzt den echten Grund (z. B. 401/403) und bietet an, das Archiv stattdessen als Datei zu sichern und trotzdem zu leeren

## 4.125 (06.12.2026)

**Verbessert**
- Prüfen → Stand: Statt „Echt / App“ steht jetzt „Quelle / gebucht“, die Überschrift heißt „Quelle ≠ deine Buchungen“ mit ⓘ-Erklärung. Hat ein Wallet noch gar keine Buchungen (z. B. nach dem Neustart), steht ein Hinweis, dass „Alle Abweichungen ausgleichen“ den heutigen Stand als Startbestand einträgt

## 4.124 (06.12.2026)

**Neu**
- CSV importieren direkt am Wallet (Wallet-Menü → CSV-Import): ein Fenster, mehrere Dateien oder ZIP wählen, sehen wie viele Buchungen neu sind, dann „Buchen“. Das Ziel-Wallet steht schon fest, du bleibst im Reiter Wallets (kein Wechsel zu Buchen → Import mehr)

**Verbessert**
- Auffälligkeiten: Die Zahl am Wallet (! 55) und die Zahl im Aufklapp-Bereich (59) kommen jetzt aus derselben Zählung
- „Auffälligkeiten ansehen“ springt direkt zu diesem Wallet: richtiger Schritt in Prüfen, nur dieses Wallet gefiltert, Hinweisleiste „Nur <Wallet> · Alle anzeigen“
- Prüfen → Zusammen/Lücken: Der CSV-Import auf der Seite Buchen → Import bucht nicht mehr sofort, damit du dort mehrere Dateien sammeln kannst (der schnelle Weg ist das Wallet-Fenster)

## 4.123 (06.12.2026)

**Neu**
- API- und CSV-Buchungen werden automatisch eingetragen, ohne Bestätigung und ohne Glocken-Eintrag „warten auf deine Prüfung“. Das gilt auch für den ersten Import und für Buchungen ohne Kurs (dort steht dann „Wert fehlt“). Die Meldung hat „Rückgängig“
- CSV: Ist das Ziel-Wallet eindeutig (Name passt), wird sofort gebucht. Nur wenn kein passendes Wallet da ist, bleibt die Vorschau zur Auswahl
- Doppelte werden weiterhin übersprungen (gleiche Quelle oder gleiche Buchung im selben Zeitfenster). Mehrdeutiges (z. B. gleiche Menge bei zwei Börsen ohne gleichen Hash) erscheint wie bisher als Hinweis in Prüfen, wird aber nicht automatisch verbunden. Eindeutiges (gleicher Hash) verbindet die App selbst

## 4.122 (06.12.2026)

**Verbessert**
- Nach einem Neustart lädt der erste API-Abruf je Börse immer alles neu (ab dem Startdatum), auch wenn noch ein alter „zuletzt abgerufen“-Stand gemerkt war
- Klare Meldung statt „nichts Neues“: Hat die Börse im Zeitraum gar nichts geliefert, steht das mit dem Startdatum da. „Nichts Neues“ erscheint nur noch, wenn wirklich alle abgerufenen Buchungen schon vorhanden sind (mit Anzahl)

## 4.121 (06.12.2026)

**Verbessert**
- Import-Schutz: Ein API-Import (Binance, KuCoin, Gate.io, Crypto.com) lässt sich nicht mehr in ein Wallet einer anderen Börse buchen. Vorher gab es nur eine Rückfrage („Trotzdem dorthin importieren?“), jetzt wird hart abgebrochen mit Hinweis auf „API einbinden“
- Nach „Alle synchronisieren“ wird das gemerkte Ziel-Wallet zurückgesetzt, damit ein späterer Import nicht versehentlich im zuletzt abgefragten Wallet landet

## 4.120 (06.12.2026)

**Verbessert**
- KREISLAUF BEIM AUSGLEICHEN BEHOBEN (an deiner Diagnose-Datei gefunden): Zwei Funktionen glichen Gate.io mit zwei verschiedenen Ständen ab. „Soll-Bestand“ nutzte den frischen API-Stand, „Abweichungen ausgleichen“ einen veralteten Sync-Stand vom 04.12. und buchte wieder genau das ab. Jetzt gilt für jedes Wallet immer der neueste Stand, ein API-Abruf aktualisiert auch den alten Sync-Stand
- Ist der Stand der Quelle leer, wird nichts mehr abgebucht (vorher wurde der ganze Bestand als Verlust ausgeglichen)
- „Ohne Wallet“ geklärt: Binance-Auszahlungen an fremde Adressen landeten in einem Phantom-Wallet ohne Namen und zählten im Bestand und Gesamtwert (bei dir 5.334 USDT). Sie stehen jetzt getrennt unter „Ausgezahlt an unbekannt“ und zählen nicht mehr mit

## 4.119 (06.12.2026)

**Neu**
- Mehr → Fehlersuche: „Diagnose-Datei erstellen“ speichert Wallets, Buchungen, Bestände und Prüf-Ergebnisse als lesbare Datei, ohne API-Schlüssel und ohne Passwörter. So lassen sich Fehler an deinen echten Daten finden

## 4.118 (06.12.2026)

**Neu**
- Eine Kurs-Ansicht statt zwei: In der Übersicht steht nur noch eine Zeile („3 im Besitz · 9 nur Vergangenheit · Kurs fehlt“). Sie öffnet die Seite Coin-Zuordnungen, dort sind die Coins gruppiert in „Aktuell im Besitz“ und „Nur Vergangenheit“, jeweils mit dem Grund
- Schon zugeordnete Coins (z. B. HOT) werden nicht mehr als „unzugeordnet“ behandelt: Fehlt nur der Kursverlauf, steht dort „Zugeordnet, Kursverlauf noch nicht geladen“ mit Knopf „Verlauf laden“
- Coin-Zuordnungen: Liste aller Zuordnungen mit CoinGecko-ID (auch für Coins, die du nicht mehr hast), Suchfeld, „Ändern“ und Mülleimer zum Entfernen (mit Rückgängig)

**Verbessert**
- Coin-Suche: Bei Überlastung oder fehlender Verbindung versucht die App bis zu 3-mal automatisch und zeigt sonst eine klare Meldung, statt fälschlich „Nichts gefunden“ (das war der Grund für BUSD/LUNA „gibt es nicht“)

## 4.117 (06.12.2026)

**Neu**
- Archiv & Neustart (Mehr → Archiv): „Neustart: archivieren und leeren“ legt den ganzen Stand (Buchungen, Einstellungen, Wallet-Liste) mit Zeitstempel im Daten-Repo ab (backup/a-…) und leert danach alle Buchungen. Wallets, öffentliche Adressen und API-Schlüssel bleiben, die API-Startdaten werden zurückgesetzt, so kannst du verschiedene Datenwege neu ausprobieren
- Archive: unbegrenzt viele, „Zurückholen“ (der jetzige Stand wird vorher selbst archiviert) und endgültig löschen mit doppelter Warnung
- Sicherheit: Wird das Archiv nicht geschrieben, wird nichts gelöscht

## 4.116 (06.12.2026)

**Verbessert**
- Verlauf: Der Tag „Sync“ steht nicht mehr doppelt neben „manuell“. Buchungen aus der Blockchain-Abfrage zeigen nur noch „Sync“ (vorher fälschlich zusätzlich „manuell“)
- Verlauf: „Staking“ bei einem Transfer, bei dem weder Start noch Ziel ein Storage ist (z. B. OceanEx → Binance), erscheint als orange „Staking?“ mit Erklärung
- Bestände: Käufe eines nicht mehr vorhandenen Wallets stehen unter „Ohne Wallet“ (statt „?“), mit ⓘ-Erklärung und Kennung

## 4.114 (06.12.2026)

**Verbessert**
- Übersicht: „Kein Kursverlauf für … Coins“ lässt sich wieder aufklappen (der Klick wurde falsch ausgewertet und klappte immer zu)

## 4.113 (06.12.2026)

**Verbessert**
- Übersicht: Die zwei Hinweiszeilen sind jetzt gleich aufgebaut (Pfeil, ⓘ) und erklären den Unterschied: „Kein Kursverlauf“ = heutiger Kurs bekannt, nur die Vergangenheit im Diagramm fehlt. „Ohne aktuellen Kurs“ = Coin fehlt im Gesamtwert, es zählt der Einkaufswert
- Liste „ohne aktuellen Kurs“: Coin-Icons und Buttons haben wieder Abstand zum Rand

## 4.112 (06.12.2026)

**Neu**
- API pro Wallet: Wallets → Aktionsmenü → „API einbinden“, dann Börse wählen. Schlüssel, Verlauf und Stand gehören nur zu diesem Wallet. Zwei Gate.io-Konten (oder zwei Binance-Konten) laufen nebeneinander, ohne sich zu stören
- Wallet-Menü: „CSV-Import“ direkt am Wallet
- Rechnen in Betragsfeldern (Haushalt und Krypto): „14+6,5“, „12*3“, „(20-5)/3“, auch bei Coin-Mengen „0,0006587+0,0007875“. Unter dem Feld steht live „= Ergebnis“. Enter oder Feld verlassen übernimmt, Esc verwirft

**Verbessert**
- Bestehende Börsen-Wallets ohne eigenen Platz nutzen weiter den alten Schlüssel (das erste Wallet je Börse). Keine Umstellung nötig

## 4.111 (06.12.2026)

**Neu**
- Kompaktzahlen (0,0₅865) auch in der Bestände-Tabelle, bei Menge, Kurs und Ø Einkauf pro Einheit. Mit der Maus drüberfahren zeigt den vollen Wert, Antippen schaltet zwischen kompakt und voll um
- Staking-Rückkehr direkt im Abweichungs-Dialog: Ist beim Sync mehr da als gebucht und ging vorher dieselbe Menge in ein Storage, bietet die App „↩ Aus <Storage> zurück“ an (Transfer zurück, Rest als Ertrag) statt einer Zubuchung. Gilt bei Wallets, Börsen-Stand und in der Glocke
- Vorschau-Liste: Suche (Coin, Art, Notiz), Filter nach Art, Haken links zum Abwählen einzelner Buchungen, „Gezeigte abwählen“ und „Alle wählen“. Abgewählte werden nicht importiert und nicht wieder angeboten
- Mehrere Börsen-Vorschauen: Chips oben (Binance 12, KuCoin 5) zum schnellen Wechseln, jede Vorschau bleibt erhalten
- Auto-Sync (Einstellungen): Aus, 15, 30 Minuten oder 1 Stunde. Läuft, solange die App offen ist, und beim Zurückkehren in die App. Fragt nicht dazwischen, wenn du gerade etwas eingibst

**Verbessert**
- „Sync“ und Auto-Sync nutzen jetzt dieselbe Funktion

## 4.110 (06.12.2026)

**Neu**
- Verlauf: Aktionsmenü ⋮ als Icon-Kacheln mit Bearbeiten, Details, Ausblenden und Löschen (roter Mülleimer, mit Rückgängig)
- Ausblenden: Die Buchung wird diagonal durchgestrichen und zählt nirgends mehr mit (Bestand, Gewinn, Steuer, Prüfen). Filter oben: alle, ohne Ausgeblendete, nur Ausgeblendete
- Kompakte Kleinstzahlen wie bei Koinly: 0,00000865 wird 0,0₅865 (die Tiefzahl ist die Anzahl der Nullen nach dem Komma)
- Menü (Raster-Symbol) als Icon-Kacheln in Gruppen Daten, Prüfen, Steuer, Hier, Mehr; Wallet-Menü ebenfalls als Kacheln
- Tab-Leiste mit Icons

**Verbessert**
- Verlauf im Koinly-Stil: Tageskopf, Wallet über dem Betrag, Wert und Profit unter dem Betrag, Chips rechts
- Von → Nach: Die Pfeile stehen jetzt in jeder Zeile an derselben Stelle, auch wenn eine Gebühr dabei ist
- Mülleimer sind überall rot
- Einstellungen mit weniger Text (Assistent-Karte entfällt, Schaubild eingeklappt)

## 4.109 (06.12.2026)

**Neu**
- Rohdaten-Schicht: Buchungen aus API, CSV und Chain werden nicht mehr still verändert. Wird eine umgedeutet (Transfer, Wallet, Menge, Hash …), merkt sich die App den Originalzustand
- Gelöschte Rohbuchungen landen im Papierkorb (letzte 200) statt endgültig zu verschwinden
- Prüfen → „Rohdaten und Korrekturen“: pro Wallet oder für alle „Rohdaten wiederherstellen“ (umgedeutete zurücksetzen, gelöschte zurückholen) und „Korrekturen entfernen“ (Ausgleiche, ergänzte Lücken, Zuordnungen), jeweils mit Rückgängig. Manuelle Buchungen bleiben immer unberührt
- Dreischichten-Modell: Roh (API, CSV, Chain) · Korrekturen (Lücke ergänzt, Ausgleich, Zuordnung) · manuell

**Verbessert**
- Funktioniert für alle Wege gleichzeitig (Paar, Storage, Bereinigen, Doppelte, Bearbeiten), ohne dass jede Funktion einzeln angepasst werden muss

## 4.108 (06.12.2026)

**Neu**
- HOTFIX Prüfen-Reiter komplett neu: drei Schritte statt fünf Stufen. 1 Zusammen, 2 Lücken, 3 Stand
- Schritt 1 Zusammen: Doppelte, Transfers zwischen Börsen, Wallets und Storages („Gehört zusammen“, nur auf Klick), Staking-Rückkehr und neu „Vermutlich im Storage“ (Abgang ohne Ziel, später kommt die Menge zurück) mit Auswahl: vorhandenes Storage oder neues anlegen
- Schritt 2 Lücken: Herkunft suchen, Tiefensuche, sonst „Lücke ergänzt“. Lücken tragen jetzt eine eigene Art und stehen in den Korrekturen als eigener Filter, getrennt vom Ausgleich
- Schritt 3 Stand: Abgleich mit Börse, Wallet oder Chain. Nur hier gibt es „Ausgleich“
- Bereinigen im Prüfen-Reiter: ein Durchlauf, entfernt nur Sicheres (Doppelte mit gleichem Hash, falsches Börsen-Wallet, doppelte Einzahlungen, überflüssige Ausgleiche), mit Rückgängig
- Quellen-Übersicht pro Wallet: API, CSV, Chain, manuell

**Verbessert**
- Kurzbeschreibung „So funktioniert das Prüfen“ statt des alten Schaubilds, das „Alles prüfen“ erklärte

**Behoben**
- Schleifen: Das automatische Paaren von Wallet-Transfers ist weg, es wird nur noch vorgeschlagen
- Schleifen: Die Hintergrund-Verknüpfung läuft nur noch, wenn Sync-Vorschläge warten, und nie doppelt gleichzeitig
- „Alles prüfen“ ist entfernt: Es hat in bis zu zwölf Runden selbst gebucht, Ausgleiche verworfen und neu erfunden. Das automatische Verwerfen und Neubewerten alter Ausgleiche gibt es nicht mehr

## 4.107 (06.12.2026)

**Neu**
- Verlauf im Koinly-Stil: Von → Nach mit Wallet, Menge und Coin-Icon, rechts Wert, Profit, Gebühr und Quelle; Klick klappt Details auf
- Sortieren nach Datum oder Wert (auf/ab)
- ⋮-Menü statt Stift bei jeder Buchung (Bearbeiten, Details, nur dieses Wallet zeigen) und bei Wallets
- Wallet-Menü: alle Buchungen als CSV exportieren (mit Saldo nach jeder Buchung, Wert, Profit, Gebühr, Quelle)

**Verbessert**
- Wallet-Liste ohne Stift, Aktionen im ⋮-Menü
- Handy: Buchungen als kompakte Karten mit Von/Nach nebeneinander

## 4.106 (04.12.2026)

**Neu**
- Alles prüfen verschiebt API-Buchungen, die im falschen Börsen-Wallet gelandet sind (z. B. KuCoin-Einzahlung in Gate.IO), ins passende Wallet
- Alles prüfen entfernt Einzahlungen ohne Herkunft, die schon als Transfer ins selbe Wallet gebucht sind (Betrag minus Gebühr)
- Import fragt nach, wenn das Ziel-Wallet nicht zur Börse passt, und wählt API-Ziele nach Börsennamen vor

**Verbessert**
- Neu-Bewerten der Ausgleiche läuft auch nach Verschieben/Entfernen von Buchungen

**Behoben**
- Endlosschleife Ausgleich → gegenläufiges Paar entfernt → Lücke wieder da: Paare werden nur noch entfernt, wenn sie höchstens 30 Tage auseinander liegen

## 4.105 (03.12.2026)

**Neu**
- Import: Ziel-Börse als Karten (nur Börsen) mit Name, aktuellem Wert, Zahl der Buchungen und letzter Buchung. Passende Namen (z. B. „KuCoin 2“) sind markiert
- Import: „+ Weitere Dateien“ fügt weitere ZIPs/CSVs hinzu, bevor importiert wird
- Import: „↶ Rückgängig“ für den letzten Import (im Import-Reiter und direkt nach dem Import)

## 4.104 (03.12.2026)

**Neu**
- CSV-Import erkennt Dateien selbst: ZIPs und einzelne CSVs (auch viele auf einmal, auch gemischt) werden am Inhalt erkannt. Passende werden genommen, falsche übersprungen, die richtige Quelle (Binance, KuCoin, Gate.io) stellt sich automatisch ein
- Alles prüfen merkt sich pro Wallet die Zahl der echten Buchungen. Kommen nach einem Sync neue dazu (oder fallen welche weg), werden die alten Ausgleiche dieses Wallets automatisch verworfen und neu bewertet, nicht nur nach CSV-Import

**Verbessert**
- KuCoin- und Gate.io-CSV erkennen später per API geholte gleiche Orders als schon vorhanden (kein Doppelt-Buchen)
- Quellenname „Import KuCoin/Gate.io/Binance (CSV)“
- Import wählt das Ziel-Wallet nach Börsennamen (KuCoin, Gate, Binance) vor, sonst „neues Wallet“ statt irgendeines ersten

## 4.103 (03.12.2026)

**Neu**
- Nach einem CSV-Import verwirft „Alles prüfen“ einmalig die alten Ausgleiche (Zubuchungen/Abschreibungen/Euro) dieses Wallets und bewertet neu. Es bucht dann nur noch, was nach dem Import wirklich fehlt. Rücknahme über „Alles zurücknehmen“

## 4.102 (03.12.2026)

**Neu**
- Gate.io-CSV-Import: Quelle „Gate.io“, Datei „spot_bill“ (Kontobuch aus dem Gate-Export). Mehrere Dateien auf einmal, überlappende Zeiträume werden entdoppelt

## 4.101 (03.12.2026)

**Neu**
- KuCoin-CSV-Import: Quelle „KuCoin“ im Import, Datei „Spot Orders → Filled Orders (Show Order-Splitting)“. Mehrere CSVs (z. B. je Jahr) lassen sich auf einmal auswählen. Fehlende EUR-Werte werden danach wie bei Binance nachgeladen

## 4.100 (03.12.2026)

**Neu**
- Bei jedem Vorschlag (Stufe 4 und Soll-Prüfung) gibt es ✓ Machen und ✕ Ignorieren. Ignoriertes steht in einer Liste „Ignoriert“ und kann wieder aktiviert werden. Alles prüfen überspringt Ignoriertes
- Mehrfach gleiche Ausgleiche (3x und mehr) werden bei Alles prüfen automatisch bereinigt, zusätzlich Knopf in den Korrekturen

**Behoben**
- BAT/DOGE-Schleife: Liegt der Überschuss im Earn/Storage-Wallet, wird der Ausgleich dort gebucht statt eine neue Lücke im Hauptwallet zu erzeugen. Wiederholtes Ausgleichen erzeugt keine Dauer-Buchungen mehr

## 4.99 (03.12.2026)

**Verbessert**
- Alle API-Börsen (Binance, KuCoin, Gate.io, Crypto.com) merken sich den letzten erfolgreichen Abruf und fragen danach nur noch ab dort (mit 14 Tagen Puffer). Auch ein Abruf ohne Neues schiebt das Datum weiter
- Zurücksetzen im ⋮-Menü gilt für alle API-Börsen

## 4.98 (03.12.2026)

**Neu**
- Binance: Folge-Abrufe fragen nur noch nach Neuem. Die App merkt sich je Handelspaar die letzte Trade-ID (im Repository) und prüft nur bekannte Paare plus Paare zu neuen Coins, statt jedes Mal ca. 1.100 Paare komplett
- Startdatum wird beim ersten Einbinden gesetzt und danach festgehalten
- Menü ⋮ → „API-Verlauf zurücksetzen“ (mit Warnung und Rückgängig); „Alles neu laden“ liest alles ab dem Startdatum

## 4.97 (03.12.2026)

**Neu**
- Soll (Σ): Zu jeder Abweichung steht jetzt die beste Lösung mit einem Knopf „Machen“. Dazu „Alle … hier machen“ und „Alle … besten Lösungen machen“. Das nutzlose „Ansehen“ ist weg, andere Wege sind eingeklappt

**Verbessert**
- „Alles prüfen“ entfernt gegenläufige Ausgleichspaare (gleiche Menge zugebucht und abgebucht), die sich aufheben

## 4.96 (03.12.2026)

**Behoben**
- Wallet-Zeile: Stift und ⋮ überdecken nicht mehr den Sync-Haken und den Betrag

## 4.95 (03.12.2026)

**Neu**
- Schaubild „So funktioniert das Prüfen“ unter Mehr (und als Link im Reiter Prüfen): zeigt Quellen, Stufen 0 bis Σ, die Schleife und die Regeln, die überall gelten

## 4.94 (03.12.2026)

**Neu**
- Soll-Bestand (Σ) ist für API-Börsen automatisch: Als Soll gilt der abgerufene Stand der Börse, nichts mehr eintippen. Die Eingabe von Hand steht eingeklappt für Wallets ohne API

**Verbessert**
- Coins, die die App führt, die Börse aber nicht (Soll 0), werden jetzt mitgeprüft
- Der Wallet-Zähler „≠ Börse“ und „Bestand weicht ab“ in Prüfen zählen jetzt gleich (Spam, Ignoriertes und Ausgeblendetes zählen in beiden nicht)

**Behoben**
- Ein älterer gespeicherter Soll überstimmt nicht mehr einen neueren Börsenstand
- Ausgleichsbuchungen werden nicht mehr als „doppelt“ vorgeschlagen. Vorher konnte der Ausgleich mit der echten Buchung zusammen als Doppelte erscheinen: Löschen der echten Buchung öffnete die Lücke wieder

## 4.93 (03.12.2026)

**Neu**
- „Alles prüfen“: ein Knopf oben im Reiter Prüfen. Fragt Börsen und Wallets neu ab, entfernt eindeutige Doppelte, bucht Herkünfte und Tiefensuche, gleicht Lücken aus und setzt zuletzt den Bestand auf den Stand der Börse. Alles mit „Alles rückgängig“
- Quelle jeder Buchung sichtbar: API ✓, CSV ✓, Sync, manuell. Verlauf-Filter dazu

## 4.92 (03.12.2026)

**Behoben**
- „Bestand weicht ab“ und der Soll-Vergleich rechnen jetzt gleich: Earn/Storage-Anteile (z. B. ADA) und das Euro-Guthaben zählen mit
- Zwischenspeicher werden bei jeder Änderung geleert, es wird nichts Altes mehr angezeigt
- Ausgleichen aus dieser Liste behandelt Euro und Earn-Anteile richtig

## 4.91 (03.12.2026)

**Neu**
- Buchungen, die per API von der Börse kommen, tragen im Verlauf ein grünes „API ✓“
- Verlauf-Filter „Quelle“: nur per API bestätigt oder nur ohne API
- Buchungen mit ausgeblendeten Coins bleiben sichtbar, aber durchgestrichen

## 4.90 (03.12.2026)

**Verbessert**
- Das ⚠ in der Wallet-Zeile ist weg. „Hinweise zu Lücken ansehen“ steht jetzt im Menü ⋮

## 4.89 (03.12.2026)

**Neu**
- Aktionsmenü (⋮) neben dem Stift bei jedem Wallet: Bearbeiten, Synchronisieren, Per API abrufen, API-Schlüssel, Coin eintragen, Buchungen im Verlauf, Stichtag, Alles auf null

**Verbessert**
- Reiter-Reihenfolge: Übersicht, Buchen, Wallets, Verlauf, Prüfen, Steuer
- Aufgeklapptes Wallet zeigt nur noch die 5 größten Coins und die 5 neuesten Buchungen. Der Rest steht unter „Weitere Coins“ (inklusive Kleinstbeträge) und im Verlauf mit Filter
- Buchen → Import enthält nur noch CSV-Quellen. Börsen per API werden im Wallet abgerufen (⋮ → Per API abrufen)
- Die Mitteilung „neue Buchungen warten auf deine Prüfung“ öffnet jetzt direkt die Vorschau

**Behoben**
- Mitteilung zu neuen Buchungen führte zu einer leeren Importseite

## 4.88 (03.12.2026)

**Neu**
- Neue Buchungen von Börsen (API) werden beim Abruf automatisch eingetragen, mit „Rückgängig“ und Eintrag im Protokoll. Gilt ab dem zweiten Abruf. Der erste Import wird weiterhin zur Prüfung gezeigt. Abschalten: Haken „Neue Buchungen beim Abruf automatisch eintragen“ im Abruf-Formular
- Nur Buchungen ohne bekannten Kurs warten weiter auf deine Prüfung

**Verbessert**
- Keine Mitteilung „Neue Auffälligkeit“ mehr, nur weil sich die Zahl der Bestandsabweichungen geändert hat. Die Abweichungen stehen unter Prüfen → Σ Soll

## 4.87 (03.12.2026)

**Neu**
- Crypto.com (Exchange) per API (nur Lesen): Bestände, Ein- und Auszahlungen und Trades. Wallet mit „Crypto.com“ im Namen als Börse anlegen, dann Schlüssel und Secret eintragen. Gilt nur für das Exchange-Konto, die Crypto.com App hat keine API
- Proxy-Worker Version 3 (Crypto.com braucht POST): muss in Cloudflare neu bereitgestellt werden, wenn du im Web oder auf dem iPhone abrufst

## 4.86 (03.12.2026)

**Neu**
- Coin je Wallet ausblenden („Hier ausblenden“): Der Coin verschwindet in diesem Wallet aus der ganzen Auswertung (Übersicht, Steuer, Lücken, Prüfen, Soll). Die Synchronisation läuft weiter, die Daten bleiben erhalten
- Ausgeblendete Coins stehen im aufgeklappten Wallet unter „Ausgeblendet in diesem Wallet“ und lassen sich dort wieder einblenden
- Der bisherige Knopf heißt jetzt „Nur Übersicht“ (gilt für alle Wallets, nur Übersicht)

## 4.85 (03.12.2026)

**Neu**
- Stufe 4: Ist der echte Stand niedriger als die App, gibt es „Ausgleichen + X abschreiben“. Das schließt Lücke und Abweichung im Soll in einem Schritt

**Verbessert**
- Im Soll wird eine Zubuchung aus dem Ausgleich nicht mehr zum Entfernen vorgeschlagen, weil dann die Lücke zurückkommt

## 4.84 (03.12.2026)

**Neu**
- Stufenleiste mit „Weiter“-Knopf: springt zur ersten Stufe, in der noch etwas offen ist. Nach jeder Buchung wird alles von oben neu geprüft, der Soll-Bestand wird mit aktualisiert

**Verbessert**
- Stufe 1 heißt jetzt „Aufräumen“ und zählt nur Doppelte, Staking-Rückkehr, Tiefenprüfung und passende Buchungen
- „Bestand weicht ab“ (Vergleich mit dem echten Stand) steht jetzt ganz am Ende bei Σ Soll, als Kontrolle
- Die Lücken-Zeile in Stufe 1 entfällt, Lücken stehen in Stufe 2 bis 4

## 4.83 (03.12.2026)

**Neu**
- Prüfen läuft jetzt in vier Stufen, jede kennt alles aus den Stufen davor: 1 Prüfen, 2 Herkunft, 3 Tiefensuche, 4 Ausgleich (letzter Ausweg). Immer für Coins und Euro
- Neue Oberfläche: Stufenleiste mit Zählern, nur die aktive Stufe wird gezeigt, Zeilen mit Punkte-Badge, Betrag, Weg und Knopf „Buchen“, Details unter „Warum?“
- Protokoll: zeigt, was zuletzt gebucht wurde. Jede Buchung hat Rückgängig
- Tiefensuche arbeitet mit allen noch offenen Lücken (Coin und Euro) und mit alten Ausgleichsbuchungen, die sie durch echte Transfers ersetzen kann
- Soll-Bestand als kompakte Tabelle je Wallet: ✓ stimmt oder Abweichung mit Vorschlägen in Stufenreihenfolge, Ausgleich zuletzt

**Verbessert**
- Ausgleich erscheint nur noch für Lücken, die keine andere Stufe erklärt, und fragt vorher nach, solange Stufe 1 bis 3 offen sind
- Auswertung wird zwischengespeichert, die Seite reagiert schneller

## 4.82 (03.12.2026)

**Neu**
- Cardano über Koios mit eigenem kostenlosen Schlüssel (koios.rest, Free tier, 50.000 Abfragen pro Tag). Der öffentliche Koios-Zugang ohne Schlüssel ist für Web-Apps gesperrt, das war die Ursache für „Failed to fetch“. Eintragen unter ⋯ Mehr → Eigene Zugänge

**Verbessert**
- Blockfrost nimmt keine neuen Konten mehr an. Der Blockfrost-Schlüssel bleibt nur noch für bestehende Konten (zweite Wahl)

## 4.81 (03.12.2026)

**Neu**
- Soll-Bestand wird je Wallet gespeichert (auch nach dem Schließen und auf anderen Geräten) und kann bearbeitet oder gelöscht werden. „Alle gespeicherten simulieren“ rechnet mehrere Wallets zusammen. Ein Abgang wird dabei nur einmal vorgeschlagen
- Neue Karte „Eigene Zugänge“ im ⋯ Menü unter Mehr: eigene Solana-RPC-Adresse und Blockfrost-Schlüssel für Cardano. Das behebt die Fehler „HTTP 403“ (Solana) und „Failed to fetch“ (Cardano), wenn die öffentlichen Dienste Anfragen ablehnen. Die Eingaben bleiben nur auf dem Gerät

**Verbessert**
- Cardano: Ist ein Blockfrost-Schlüssel eingetragen, wird er zuerst benutzt, sonst Koios wie bisher. Die Fehlermeldung nennt den Ausweg

## 4.80 (03.12.2026)

**Neu**
- Krypto-Buch: Euro-Lücken. Wird in einem Wallet mehr Euro ausgegeben (Kauf, Auszahlung, Gebühr), als eingezahlt war, meldet die App das im Reiter Prüfen. Stufe 2 sucht dafür eine passende Euro-Auszahlung in einem anderen Wallet (mit Punkten, Begründung) und bucht sie als Euro-Übertrag. Stufe 3 ergänzt als letzter Ausweg eine Einzahlung (Ausgleich)
- „Lücken füllen“ und der Soll-Bestand berücksichtigen jetzt auch Euro (Zeile „EUR 215“ in der Simulation). Der rote Zähler am Reiter „Prüfen“ zählt Euro-Lücken mit

**Verbessert**
- Solana-Abfrage: Aufrufe nacheinander (weniger Ablehnungen), bei „zu viele Anfragen“ ein zweiter Versuch, Token-2022-Coins werden mitgeladen, ein Fehler bei den Tokens verhindert nicht mehr die SOL-Abfrage. Die Fehlermeldung nennt jeden Dienst mit seinem Grund

## 4.79 (03.12.2026)

**Neu**
- Krypto-Buch, Prüfen: Stufe 4 „Tiefensuche“. Sie sucht Ketten (A → B → C über ein Zwischen-Wallet), Sammel-Zugänge (Lücke = Summe aus 2 bis 3 Abgängen) und lockere Einzel-Zuordnungen (bis 6 % Abweichung, bis 90 Tage). Alles mit Punkten (bewusst nach oben begrenzt), Begründung und ohne Sammelbuchung: jeder Weg wird einzeln nach Rückfrage gebucht. Stufe 2 hat Vorrang, was dort vergeben ist, wird nicht nochmal gezeigt

**Verbessert**
- Übersicht: „Coins ohne Kurs“ unter dem Diagramm lässt sich jetzt aufklappen. Die Liste zeigt alle Coins ohne Kurs mit Menge und Einkaufswert, dazu „Zuordnen“ und „Kurs eintragen“. Vorher waren Coins unter 1 € Einkaufswert nicht zu sehen

## 4.78 (03.12.2026)

**Neu**
- Krypto-Buch, Reiter „Prüfen“: Ablauf in drei Stufen, jede kennt die vorherige. 1 Prüfen (Doppelte, Ähnliches, Vorschläge, Staking), 2 Herkunft und Zubuchung, 3 Ausgleich als letzter Ausweg
- Stufe 2: Fehlt Bestand in einem Wallet, sucht die App einen Abgang in einem anderen Wallet (Menge, Zeit, Hash, Netzwerk, Eindeutigkeit). Du siehst Punkte, Sicherheit (hoch, mittel, niedrig), Begründung, ausgeschlossene Alternativen und eine Coin-Fluss-Zeile. „Als Transfer buchen“ setzt nur die Zuordnung der Wallets, Hash, Gebühr und Zeit bleiben. „Alle mit hoher Sicherheit buchen“ und Rückgängig vorhanden
- Soll-Bestand simulieren: echten Bestand je Coin eintragen, die App rechnet die Differenz und zeigt Vorschläge mit Punkten, ohne zu buchen. Zuletzt bleibt ein Ausgleich

**Verbessert**
- Ausgleichen (Lücken füllen, Zubuchung eintragen) fragt vorher nach, solange in Stufe 1 oder 2 noch Punkte offen sind
- „Von der Börse übernehmen“ öffnet beim ersten Tippen zuerst die Simulation

## 4.77 (03.12.2026)

**Neu**
- Krypto-Buch: Eigener Reiter „Prüfen“ in der Leiste unten (nach „Buchen“). Er öffnet die Auffälligkeiten und zeigt als roten Zähler, wie viele Punkte offen sind. Der Weg über die Glocke und das ⋯ Menü bleibt

**Verbessert**
- Der Reiter „Prüfen“ bleibt auch auf der Seite „Lücken und Korrekturen“ markiert

## 4.76 (03.12.2026)

**Neu**
- Krypto-Buch: Wallet aufteilen. Im Wallet-Editor „Buchungen in anderes Wallet verschieben“: Buchungen markieren (mit Suche und „alle sichtbaren“), Ziel wählen oder neues Wallet anlegen, bestätigen. Mit „Rückgängig“ zurücknehmbar. Menge, Datum, Hash und Gebühr bleiben unverändert

## 4.75 (03.12.2026)

**Neu**
- Krypto-Buch: Ein gemeinsames Passwort für alle Börsen-Schlüssel (Binance, KuCoin, Gate.io). „Alle verschlüsselt sichern“ und „Alle wiederherstellen“ im ⋯ Menü und auf der Börsen-Seite

**Verbessert**
- Wechsel von Wallet auf Börse: Hat das Wallet Adressen, kommt vorher eine Rückfrage, denn beim Speichern als Börse werden die Adressen entfernt
- Hinweis im Wallet-Editor nennt jetzt alle eingebauten Börsen (Binance, KuCoin, Gate.io)

**Behoben**
- Ein Wallet (oder Lager), das nur so heißt wie eine Börse, wird nicht mehr als diese Börse behandelt. Vorher konnte „Synchronisieren“ nach Wallet → Börse → Wallet die ganze Binance-Börse neu laden
- Der Börsen-Bestand für den Bestandsvergleich wird nur noch der echten Börse zugeordnet, nicht mehr dem ersten Wallet mit passendem Namen

## 4.74 (02.12.2026)

**Neu**
- Tutorial in beiden Apps: Auf dem Startbildschirm (Verbinden) gibt es den Knopf „Tutorial“. Er öffnet ein eigenes Fenster von unten mit Erklärungen und Videos; Zurück oder „Schließen“ schließt nur dieses Fenster, nicht die App
- Krypto-Buch: Tutorial auch im ⋯ Menü
- Einträge und Videos werden in der gemeinsamen Datei tutorial.js gepflegt (Videos in www/tutorial/)

## 4.73 (02.12.2026)

**Neu**
- Neue Seite „Coin-Zuordnungen“ (⋯ Menü, auch über den Hinweis unter dem Diagramm): oben nur, was noch offen ist (Kurs oder Kursverlauf fehlt) mit „Zuordnen“ und „Spam“, bereits Zugeordnetes eingeklappt darunter; „Jetzt prüfen und laden“ holt alles Fehlende
- Beim Öffnen der Übersicht werden zugeordnete Coins ohne Kursverlauf automatisch nachgeladen

**Verbessert**
- Kopfzeile: Ansicht „Kumuliert“ ist kompakt (Titel, darunter Betrag und Prozent in Klammern auf einer Zeile, auch auf dem Handy)
- Hinweis unter dem Diagramm ist eingeklappt (eine Zeile mit Anzahl) statt einer langen Liste
- Assistent: Erledigte Wallets und erledigte Schritte sind eingeklappt unter „Erledigt“, offene stehen oben

## 4.72 (02.12.2026)

**Neu**
- Kursverlauf-Hinweis unter dem Diagramm: Die genannten Coins sind jetzt antippbar und öffnen das Coin-Menü (Coin zuordnen, Kurs eintragen, Kursverlauf, Ausblenden, Spam, NFT)

**Verbessert**
- Kursverlauf nutzt jetzt deine Coin-Zuordnung (CoinGecko), auch für Coins, die Binance nicht führt (bis zu 365 Tage zurück; ältere Tage zählen weiter mit dem Einkaufswert)
- Nach dem Zuordnen eines Coins wird sein Kursverlauf sofort nachgeladen

**Behoben**
- Coins mit gesetzter Zuordnung (z. B. VRA, PEAK, POL) standen trotzdem unter dem Diagramm, weil der Kursverlauf nur bei Binance gesucht hat und die Zuordnung nur für den aktuellen Kurs galt
- USDT bekam keinen Kursverlauf (Binance hat kein USDT/EUR-Paar); er wird jetzt aus EUR/USDT berechnet

## 4.71 (01.12.2026)

**Neu**
- Übersicht: Bestände sortieren nach Wert, Gewinn €, Gewinn %, Menge oder A–Z; nochmal tippen dreht die Richtung; wird gemerkt
- Kopfzeile: vierte Ansicht „Gewinn / Verlust gesamt“ (Euro und Prozent gegenüber investiert)

**Verbessert**
- Kursverlauf: Anzeige nennt jetzt Coins, für die zeitweise kein Kurs gefunden wurde

**Behoben**
- Kursverlauf-Diagramm: Es wurden nur die letzten 1000 Tage Kurse geladen (rund 2,7 Jahre). Davor galt der Einkaufswert statt des Kurses, deshalb sahen frühe Werte viel zu klein aus. Jetzt wird bis zur ersten Buchung zurück geladen, auch über USDT und BTC-Paare; der alte Verlauf wird beim ersten Start automatisch ergänzt

## 4.70 (01.12.2026)

**Neu**
- Börsen laufen wirklich parallel: Binance, KuCoin und Gate.io können gleichzeitig abgerufen werden, jede mit eigenem Fortschritt, eigener Vorschau und eigener Benachrichtigung
- Die Leiste oben und die Glocke zeigen alle laufenden Börsen

**Verbessert**
- Alle synchronisieren startet alle Börsen gleichzeitig (Wallets weiter höchstens drei auf einmal)

**Behoben**
- Während Binance lief, drehte sich das Sync-Zeichen bei KuCoin und Gate.io nicht und es kam nur eine Benachrichtigung von Binance (gemeinsamer Zustand für alle Börsen)
- Benachrichtigung „neue Buchungen“ öffnet die Vorschau der richtigen Börse

## 4.69 (01.12.2026)

**Verbessert**
- Alle synchronisieren: höchstens drei Wallets gleichzeitig (öffentliche Knoten drosseln sonst), Börsen nacheinander, am Ende steht, wie viele geklappt haben und woran es lag
- Die Vorschau jeder Börse bleibt erhalten, auch wenn danach die nächste Börse abgerufen wird

**Behoben**
- Alle synchronisieren: Wallets, deren letzter Lauf hängen geblieben war, wurden still übersprungen – jetzt wird nach 3 Minuten neu gestartet
- Alle synchronisieren: ein Fehler bei einer Börse stoppte den Rest und ließ den Knopf drehen

## 4.68 (01.12.2026)

**Neu**
- Krypto: Kopfzeile mit Umschalter – Antippen wechselt zwischen Gesamtwert, Investiert und Profit des Jahres (merkt sich die Auswahl); spart Platz

**Behoben**
- Assistent: „Lücke füllen“ und ähnliche Knöpfe öffnen jetzt direkt die Lücken dieses Wallets statt der allgemeinen Ansicht

## 4.67 (01.12.2026)

**Neu**
- Haushaltsbuch: Auto-Reiter „Diagramme“ (Spritkosten, Verbrauch, Literpreis, Kilometer – umschaltbar, mit Jahresfilter)
- Haushaltsbuch: Tippen auf Inspektion/HU/Reifen zeigt den nächsten Termin; Intervall in Monaten und km einstellbar (HU standardmäßig 24 Monate)
- Haushaltsbuch: Glocke zeigt regelmäßig automatisch gebuchte Zahlungen (Reiter „Gebucht“)
- Haushaltsbuch: Tippen auf „Vermögen aktive Konten“ öffnet Konten
- Krypto: Kopfzeile zeigt Profit des laufenden Jahres; Tippen auf Gesamtwert öffnet Übersicht, auf Profit den Steuerbericht
- Assistent steht nicht mehr in der Wallet-Leiste, sondern unten rechts, im Menü und in den Einstellungen

**Verbessert**
- Haushaltsbuch: Reiter „Buchungen“ heißt „Verlauf“, „Auto“ heißt „Autos“ und steht weiter vorn; Eintragen mit Stift-Symbol, Schnell an zweiter Stelle
- Krypto: Coin-Reihenfolge im aufgeklappten Wallet bleibt stabil, die Seite springt beim Auf- und Zuklappen nicht

## 4.66 (01.12.2026)

**Neu**
- Coin-Identität bei Blockchain-Abfragen: Der Vertrag (Contract) eines Tokens wird beim ersten Buchen zum Kürzel gemerkt. Kommt später ein anderer Token mit gleichem Kürzel, heißt er z. B. PEAK·BBBB, bekommt keinen fremden Bestand und keinen fremden Kurs, bis du ihn zuordnest
- Vertrag steht in der Notiz der Buchung
- Ein Dialog „Bestand ändern“: Zahl eintragen (Übernehmen) oder Null; direkt daneben „Börse übernehmen“

**Verbessert**
- Zeilen kürzer: „Börse übernehmen“ und „Ändern“ statt vier Knöpfe
- „Alle Lücken als Zubuchung eintragen“ fragt vorher nach und warnt, dass es Bestand erfindet
- Bestandsabfrage der Chain trennt gleiche Kürzel mit anderem Vertrag

## 4.65 (01.12.2026)

**Neu**
- Icons bei Exchanges (BNB, KCS, GT) und Wallets (nach Netzwerk, z. B. ETH), Storage mit Box-Symbol; geladen beim Anzeigen und im Gerät gemerkt
- Sync-Symbol je Wallet/Exchange an fester Stelle neben dem Wert (keine eigene Zeile mehr)
- Coin-Fenster als Kacheln mit Symbolen

**Verbessert**
- Fehlt ein Icon, bleibt der Buchstabe stehen

## 4.64 (01.12.2026)

**Neu**
- Wallet-Leiste: Sync als Symbol neben Kurse, Info ganz rechts
- Menü (Vierfeld-Symbol) mit Icons und dauerhaften Werkzeugen: Kurse laden, Auffälligkeiten, Lücken, Assistent, geschätzte Werte nachladen, Import
- Menü in Wallets: Archivierte/versteckte und Storage ausblenden
- Assistent als Schwebeknopf unten rechts
- Verlauf: Profit je Verkauf/Tausch (absolut, grün/rot), Gebühr mit Coin-Menge und Euro
- Buchungsformular kompakter: Menge und Coin nebeneinander, Seltenes unter „weitere“ und „Weitere Angaben“
- Speichern-Leiste bleibt in Fenstern unten sichtbar
- Euro-Guthaben: „Börse übernehmen“ wie bei Coins; „Alle … übernehmen“ oben

**Verbessert**
- Begriffe: Lager heißt Storage, Börsen heißt Exchanges, „Auf 0“ heißt Null
- Reiter ohne Zahlen
- Einstellungen: Datensicherung oben, Personen eigene Karte, Etherscan-Schlüssel erklärt
- „Heute wert“-Vergleich im Verlauf entfernt, „geschätzt“-Marke nur noch bei fehlendem Wert

**Behoben**
- „Per API abrufen“ öffnet die API-Seite der jeweiligen Börse statt Buchen → Import
- Unteren Bestandscheck entfernt (doppelt)

## 4.63 (01.12.2026)

**Neu**
- Wallets: Symbolleiste (+ Wallet, Assistent, Lücken mit Zähler, Kurse als Kurve mit Sync-Zeichen), das ⓘ steht ganz rechts, Sync darunter
- Verlauf: Liste und Karten als Symbole
- Coin antippen (Icon oder Name) öffnet die Coin-Aktionen, der Knopf „⋯ Coin“ entfällt
- Beim Aufklappen eines Wallets schwebt oben ein „Einklappen“-Knopf, der einklappt und zum Wallet zurückspringt

**Verbessert**
- Zwei klar getrennte Knöpfe: „Börse übernehmen“ (sofort auf den Stand der Börse) und „Abgleichen“ (Handeingabe)
- Bestandscheck und Assistent heißen jetzt „Börse übernehmen“ / „Alle übernehmen“

## 4.62 (01.12.2026)

**Neu**
- Wallets: Reiter Alle · Börsen · Wallets · Lager (mit Anzahl) und „Lager ausblenden“. Aktiv und Archiviert bleiben wie bisher darunter. Lager zählen weiter zum Gesamtwert

**Behoben**
- Lager (z. B. „Binance Stake“) bekommen kein API-Zeichen mehr und werden nicht mehr als Börse mit Abruf behandelt, nur weil der Name „Binance“ enthält

## 4.61 (01.12.2026)

**Neu**
- Bestandscheck mit einem Tippen: „Abgleichen“ setzt den Coin direkt auf den Stand der Börse (mit Rückgängig), „Alle abgleichen“ für alle Abweichungen auf einmal. Kein Ausrufezeichen und kein großer gelber Balken mehr, stattdessen steht „Börse …“ unter dem Bestand
- Binance Earn: Ein- und Auszahlungen (flexibel und fest) kommen als Transfer ins Lager „Binance Stake“ und zurück (Tag Staking / Stop Staking). Das Lager wird automatisch angelegt. Der Bestandscheck zählt das Lager der Börse mit
- Sync nimmt mehr Infos mit: Adresse bei Ein- und Auszahlungen, Quelle und Art bei Rewards (Tag „Bonus Reward“, Notiz „Quelle: Binance · …“)
- Die Vorschau zeigt den Abrufzeitraum und die neueste Buchung, damit man sieht, ob die neuesten Daten da sind

**Verbessert**
- Assistent mit Fortschrittsbalken, Karten je Schritt und dem Bestandsabgleich direkt im letzten Schritt
- „≠ Börse“ statt riesigem Balken in der Wallet-Zeile
- „vor 1 Jahr“ statt „vor 1 Jahren“

## 4.60 (01.12.2026)

**Behoben**
- Schlüssel-Sicherung für KuCoin und Gate.io: jede Börse hat jetzt eine eigene Datei im Krypto-Daten-Repo (Binance bleibt unverändert in backup/k-key.json). Fehlermeldungen von GitHub werden mit Text angezeigt (z. B. „HTTP 422: …“)

## 4.59 (01.12.2026)

**Neu**
- Abgleich-Assistent (Wallets → „Assistent“): geht ein Wallet in fester Reihenfolge durch: Stichtag, neue Daten holen, Neues prüfen, Doppelte, Staking/Lager, Lücken. Der Bestandsabgleich ist gesperrt, bis davor nichts mehr offen ist. Gebucht wird nur nach deinem Tippen

**Verbessert**
- Der Stichtag steht jetzt über allem: Alles davor wird bei Auffälligkeiten, Doppelten, Rückkehr-Vorschlägen, Tiefenprüfung, automatischer Paarung, Sync-Vorschlägen und Lücken ignoriert (Buchungen bleiben für die Steuer erhalten)
- Beim Stichtag-Feld erklärt ein ⓘ die Wirkung

## 4.58 (01.12.2026)

**Verbessert**
- Die Sync-Animation läuft nur noch bei der Börse, die wirklich gerade abruft (nicht bei allen)
- API-Zeichen je Börse: grün = Schlüssel gespeichert und letzter Abruf ok, orange = Abruf fehlgeschlagen, grau = nicht eingerichtet; das „!“ ist weg
- Beim Gesamt-Sync laufen Blockchain-Wallets parallel zu den Börsen; Börsen werden nacheinander abgerufen (eine Vorschau gleichzeitig)
- Der Vergleich in der Vorschau nennt die echte Börse (nicht mehr immer „Binance“)
- KuCoin: verständliche Meldung bei der US-Sperre

**Behoben**
- „Bestand ≠ Börse“ verschwand, sobald die Vorschau einer anderen Börse offen war

## 4.57 (01.12.2026)

**Neu**
- KuCoin und Gate.io per API (nur Lesen): Ein- und Auszahlungen, Trades, Bestand. KuCoin braucht zusätzlich die Passphrase. Die Vorschau läuft wie bei Binance, gebucht wird erst nach deiner Bestätigung
- Gegenbuchungen über Wallets hinweg: Abgang bei A und Zugang bei B (gleicher Coin, gleiche Menge, nur ein möglicher Partner) werden automatisch zu einem Transfer, auch rückwirkend nach jedem Sync. Sync-Daten gewinnen, Rückgängig ist möglich
- Tiefenprüfung zählt jetzt in den Auffälligkeiten mit (Transfers im selben Wallet: Staking, Reward, Airdrop)

**Verbessert**
- Schlüssel-Sicherung gilt für alle Börsen (je Börse ein eigenes Paket, altes Binance-Backup bleibt lesbar)
- Alle Texte zur API-Anbindung nennen den echten Namen der Börse
- Cloudflare-Worker v2: leitet auch KuCoin und Gate.io weiter (neu bereitstellen)

**Behoben**
- Auffälligkeiten-Zähler und Liste stimmen jetzt überein

## 4.56 (01.12.2026)

**Neu**
- Sync-Vorschläge mit gleichem Transaktions-Hash werden automatisch verbunden, auch beim Start und nach jeder Änderung/Buchung (nicht nur direkt nach dem Sync)
- Tausch mit mehreren Teilen (z. B. ETH raus, Token rein) im selben Hash: alle Teile gelten als verbunden

## 4.56 (01.12.2026)

**Neu**
- Automatisch verbinden: gleicher Transaktions-Hash oder eindeutig dieselbe Buchung (gleicher Coin, gleiche Menge, gleicher Tag, genau ein Treffer) wird nach jedem Sync, Import und beim Start sofort mit den Sync-Daten (Hash, Adresse, Gebühr, genaue Uhrzeit) zusammengelegt; Zuordnung bleibt, alles mit Rückgängig
- Tiefenprüfung (unter Auffälligkeiten): Transfers im selben Wallet mit Coin-Verlauf, Einschätzung (Staking rein/raus) und Vorschlag „Abgang ins Lager“ / „Zubuchung aus Lager“

## 4.55 (01.12.2026)

**Verbessert**
- „Ähnliche Buchung gefunden“ sagt klar: Ziel bzw. Quelle deiner Buchung bleibt, nur Hash, Adresse (als Info) und Gebühr kommen dazu

## 4.54 (30.11.2026)

**Neu**
- Coin „Als Spam markieren“ (blendet aus und ignoriert bei Abfragen), in der Übersicht und neu auch im Wallet
- Wallet: Knopf „⋯ Coin“ an jedem Coin mit allen Aktionen (Kurs ändern, zuordnen, Kursverlauf, ausblenden, Spam, NFT, abschreiben)

**Behoben**
- Nach „Coin zuordnen“ erscheint sofort das Icon des gewählten Coins (ein altes, falsches Icon wird überschrieben)
- „Coin ausblenden“ aktualisierte die Ansicht nicht sofort (interner Fehler behoben)

## 4.53 (30.11.2026)

**Neu**
- Binance-Vorschau zeigt jetzt die einzelnen neuen Buchungen (neueste zuerst, mit Quelle, Betrag, Gebühr, Wert-Hinweis und „vor Stichtag“)

**Behoben**
- Glocke zählt nur wirklich neue Buchungen (nicht mehr alle abgerufenen); gibt es nichts Neues, kommt keine Meldung

## 4.52 (30.11.2026)

**Neu**
- Wallets: unter „Aktiv“ und „Archiviert“ stehen Wallets ohne Bestand oder mit unter 1 € in einem eigenen aufklappbaren Bereich (Wallets mit offenen Auffälligkeiten bleiben oben)
- Bestandscheck: nach einem Binance-API-Abruf merkt sich die App den Börsen-Stand und markiert im aufgeklappten Wallet jeden Coin und das Euro-Guthaben mit !, wenn dein Bestand abweicht (mit beiden Zahlen und „Abgleichen“)

## 4.51 (30.11.2026)

**Verbessert**
- API-Anbindung: Beschriftungen nennen die jeweilige Börse („Kraken per API abrufen“ statt immer Binance); jede Börse hat das API-Kürzel; Hinweis, dass die Abfrage bisher nur für Binance eingebaut ist

## 4.50 (30.11.2026)

**Neu**
- Coin-Suche zeigt die Icons der Treffer; das gewählte Icon wird für den Coin gemerkt
- Coin-Suche: „Infos zu diesem Coin prüfen“ zeigt Icon, Name, Rang, Kurs, 7-Tage-Verlauf und Vertragsadresse; bestehende Zuordnung sichtbar und änderbar/entfernbar

## 4.49 (30.11.2026)

**Neu**
- Glocke: „Alle entfernen“; erledigte Auffälligkeits-Meldungen verschwinden automatisch
- Kurs-Ansicht: Knopf „Coin zuordnen“ (Suche in der App) statt eines nutzlosen CoinGecko-Links
- Wallets: Knopf „Kurse“ lädt alle Kurse; „Kurs fehlt“ antippen öffnet die Coin-Zuordnung (wird gemerkt)

**Verbessert**
- Alle Fenster (Glocke, ⋯-Menü, Kurs, Coin zuordnen, Info …): oben ein Einklapp-Balken, Zurück-Taste schließt nur das Fenster und springt nicht mehr in eine Ansicht dahinter

**Behoben**
- Zugeordnete Coins (CoinGecko) holen ihren aktuellen Kurs beim Start auch auf dem Handy, wenn er dort noch fehlt

## 4.48 (30.11.2026)

**Neu**
- Spendenlink „☕ Projekt unterstützen“ (PayPal) unter der Versionsanzeige in beiden Apps – freiwillig, ändert nichts an der App

## 4.47 (30.11.2026)

**Verbessert**
- Staking-Rückkehr: Vorschlag nur noch, wenn der Reward nicht größer als die gesendete Menge ist (kein 550 USDT-Reward aus 0,95 USDT mehr)
- Text klarer: „…die du von A an B geschickt hast“, Quelle der zu entfernenden Buchung wird genannt, Knopf „Passt so, nicht ändern“
- Doppelte Buchungen: Staking-/Stop-Staking-Paare und Paare mit verschiedener Kategorie gelten nicht mehr als doppelt
- Beim Löschen einer Doppelten werden Hash, Notiz, Kategorie und Gebühr in die behaltene Buchung übernommen (rückgängig möglich)

**Behoben**
- Cardano-Abfrage mit zweitem Versuch und verständlicher Fehlermeldung bei „Failed to fetch“

## 4.46 (30.11.2026)

**Neu**
- Binance-Vorschau wird im Daten-Repository mitgesichert und auf anderen Geräten automatisch geholt (PC abrufen, am Handy prüfen)

## 4.45 (30.11.2026)

**Neu**
- Doppelte Buchungen: gleicher Hash = sicher doppelt (eigene Kennzeichnung)
- Staking-Rückkehr zeigt klar, was entfernt wird (alter Zugang) und was gebucht wird

**Verbessert**
- Verschiedene Hashes oder anderes Transfer-Ziel gelten nie als doppelt
- Binance-Vorschau wird in IndexedDB gespeichert (kein Speicherlimit, überlebt App-Neustart)
- Großer Knopf heißt jetzt „Sync“

## 4.44 (30.11.2026)

**Neu**
- Wallet-Art „Lager“ (Staking/Sperre): Zwischenstation, wird nicht abgefragt, Coins bleiben deine
- Buchen → „Staking“: Von/Nach mit Lager-Auswahl und „＋ Neues Lager anlegen“
- Auffälligkeiten: „Mögliche Staking-Rückkehr“ macht aus einem Ausgleich-Zugang einen Rücktransfer aus dem Lager plus Reward (altes Kaufdatum bleibt)

**Verbessert**
- Typ „Reward“ heißt jetzt „Reward (Staking-Ertrag, Bonus)“

## 4.43 (30.11.2026)

**Neu**
- Auffälligkeiten: Leiste „Alle / Wallet“ zum Durchschalten, Zähler pro Wallet
- „!“-Marke am Wallet (offene Punkte), Tipp springt direkt zu dessen Auffälligkeiten
- Doppelte Buchungen zeigen beide Buchungen mit Quelle (manuell/API), Uhrzeit, Hash, Gebühr und Transfer-Richtung; gelöscht wird nur, was du antippst

**Verbessert**
- Glocke „Binance … Prüfung“: ist die Vorschau weg, sagt die App das und räumt den Eintrag auf
- API-Tag zeigt „!“, wenn eine Vorschau wartet

## 4.42 (30.11.2026)

**Neu**
- API-Einstellung: Börsenname markant im Kopf, grüne Häkchen bei Schlüssel/Secret, Erklärung hinter ⓘ, ▾ zum Einklappen, scrollbar, Handy-Zurück schließt das Menü

**Verbessert**
- Option „EUR-Werte später holen“ entfernt, Beschriftungen gekürzt

## 4.41 (30.11.2026)

**Neu**
- „API“ am Binance-Wallet öffnet ein Schiebemenü von unten (Einrichten, Sichern, Abrufen) statt den Umweg über Buchen → Import

**Verbessert**
- Solana-Abfrage: einzelne Aufrufe statt Sammelanfrage, mehr Server, Fehlermeldung nennt jeden Server
- Eingestellte BNB Beacon Chain (BEP2) ist ein Hinweis, kein Fehler mehr

## 4.40 (30.11.2026)

**Verbessert**
- Klare Meldung, wenn der eigene Proxy nicht erreichbar ist

## 4.39 (30.11.2026)

**Behoben**
- Proxy-Adresse ohne „https://“ wird automatisch ergänzt

## 4.38 (30.11.2026)

**Neu**
- Binance im Web/iOS über eigenen Mini-Proxy (Cloudflare-Worker, Code in tools/binance-proxy.js); Secret bleibt auf dem Gerät

**Behoben**
- Binance: Marke „zuletzt übernommen“ ging bei jedem Abruf verloren – erneuter Abruf lud dadurch alles neu

## 4.37 (30.11.2026)

**Verbessert**
- Web: klare Meldung, dass Binance den Abruf aus dem Browser blockt (nur in der Android-App); Web-Sync überspringt Binance

## 4.36 (30.11.2026)

**Neu**
- „API“ am Binance-Wallet antippen: Schlüssel einrichten, wiederherstellen (auch im Web) oder abrufen

**Verbessert**
- Große Binance-Karte oben in Wallets entfernt; Lade-Status bleibt in Leiste, Glocke und Sync-Symbol

## 4.35 (30.11.2026)

**Neu**
- Update-Knopf (grüner Pfeil) neben der Glocke, nur wenn ein Update bereitsteht; Web lädt neu, APK installiert

**Behoben**
- Haushalt und Krypto haben wieder dieselbe Versionsnummer

## 4.35 (30.11.2026)

**Neu**
- Web-Version prüft beim Start selbst auf neue Version und lädt per „Neu laden“ den frischen Stand

**Behoben**
- Update-Knopf im Web lädt keine APK mehr herunter
- Haushalt und Krypto haben wieder dieselbe Version

## 4.34 (30.11.2026)

**Neu**
- Binance-Schlüssel mit Passwort verschlüsselt sichern (AES-256, im Krypto-Daten-Repo) und auf neuem Gerät wiederherstellen

## 4.33 (30.11.2026)

**Neu**
- Binance (API) läuft unter dem normalen Synchronisieren-Knopf, gesamt und pro Wallet

**Verbessert**
- Überall dasselbe Sync-Symbol (wie beim Laden)

**Behoben**
- Binance-Abruf: Fehler „reading 'checked'“ behoben

## 4.32 (30.11.2026)

**Neu**
- Binance-Vorschau: Vergleichstabelle Jetzt / Nach Import / Nur API / Echt (Bestand laut Binance) mit Zähler, wie viele Coins stimmen

## 4.31 (30.11.2026)

**Neu**
- Binance Erstabruf: Buchungen vor dem Stichtag werden gleich mit übernommen (abwählbar); danach Vergleich mit dem echten Binance-Bestand

## 4.30 (30.11.2026)

**Neu**
- Binance: erneuter Abruf lädt nur noch Neues (seit letzter Übernahme, 14 Tage Überlappung); „Alles neu laden“ als Haken

**Verbessert**
- Synchronisieren-Knopf größer, ganz oben, Symbol dreht sich mittig

## 4.29 (30.11.2026)

**Neu**
- Binance: Status „API verbunden“ in Wallets, Importleiste und an der Glocke
- Binance-Vorschau bleibt beim Wechsel/Neustart erhalten; Warnung beim Verlassen während des Abrufs
- Auffälligkeiten: doppelte Buchungen erkennen, eine löschen oder „Passt so“
- Bestandsabweichung: „Abschreibung/Zubuchung entfernen“, wenn eine frühere Buchung sie erklärt

**Verbessert**
- Glocke nennt die betroffenen Wallets
- Binance-Abruf hält das Gerät wach (Wake Lock)

## 4.28 (29.11.2026)

**Neu**
- Automatische Sicherungen: täglich, 5 Plätze im Daten-Repo, die ältesten werden überschrieben
- Einstellungen: Liste „Sicherungen“ mit Wiederherstellen, „Jetzt sichern“ (Haushalt auch „Aus Datei“)

**Verbessert**
- Wiederherstellen sichert vorher den jetzigen Stand
- Alle Tests wieder grün (veraltete Prüfungen angepasst)

## 4.27 (29.11.2026)

**Behoben**
- Krypto: „Als Zubuchung / Als Abschreibung“ im Blockchain-Abgleich tat nichts, funktioniert wieder

## 4.26 (29.11.2026)

**Verbessert**
- „Bald fällig“ ist einklappbar (Standard: zu), der Zustand bleibt gespeichert
- „Bald fällig“ nur noch Anzeige, kein Antippen mehr
- Überall derselbe Stift wie bei den Wallets

## 4.25 (29.11.2026)

**Neu**
- Haushalt: Vorschau „Bald fällig“ für Regelbuchungen der nächsten 7 Tage
- Hinweise (Glocke) in Reitern: Doppelt, Namen, Auffällig, Schnell

**Verbessert**
- Zurück-Taste schließt Fenster und Glocke (statt die App zu verlassen)
- Reiter mit Symbolen, in einer Zeile (beide Apps)
- Prüfen-Knöpfe kompakt nebeneinander, Reihenfolge wie die Anzeige

**Behoben**
- Auffällige Buchungen waren aus der Glocke verschwunden, jetzt wieder im Reiter (nicht im roten Zähler)

## 4.24 (29.11.2026)

**Neu**
- Auffällige Buchungen: Löschen (mit Rückgängig)

**Verbessert**
- Prüfen: eindeutige Farben (grün ✓ Passt so, rot 🗑 Löschen, orange ✎ Bearbeiten)
- Ähnliche Namen: links der häufigere Name, jeder Knopf steht direkt unter seinem Namen
- Doppelte: Löschen-Symbol direkt an jeder Zeile

## 4.23 (29.11.2026)

**Neu**
- Krypto: Coin selbst zuordnen (Name suchen, Treffer wählen)
- Update-Hinweis bei jedem App-Start

**Verbessert**
- Version steht ganz unten in den Einstellungen
- Krypto-Kopfzeile wie im Haushaltsbuch: Gesamtwert fett, investiert in Klammern
- Haushalt: Zuletzt-Liste breiter, Rückgängig nur als Symbol auf dem Handy

## 4.22 (29.11.2026)

**Neu**
- „Was ist neu“: Änderungsliste unter Version in den Einstellungen

## 4.21 (29.11.2026)

**Neu**
- Schwebender Knopf auch bei ⚡ Schnell (Merken)
- Schwebender Speichern-Knopf im Krypto-Buch

**Verbessert**
- Kürzere Texte und Knopfnamen
- Krypto-Reiter in einer Zeile

**Behoben**
- Knopf wurde von der unteren Leiste verdeckt

## 4.20 (29.11.2026)

**Verbessert**
- Auffällige Buchungen nicht mehr in der Glocke, deutlich strenger
- Regelmäßige Buchungen erscheinen in „Zuletzt“

## 4.19 (29.11.2026)

**Neu**
- ⚡ Schnell auch im Krypto-Buch
- Glocke meldet wartende Schnell-Einträge in beiden Apps

**Verbessert**
- Jeder Schnell-Eintrag ist eine eigene Datei, Handy und PC überschreiben sich nicht mehr

## 4.18 (28.11.2026)

**Neu**
- ⚡ Schnell-Einträge im Haushaltsbuch
- Glocke im Haushaltsbuch (Doppelte, ähnliche Namen)
- Vorschläge nach Gewohnheit (letzte Wochen, Hauptkonto zuerst)

**Verbessert**
- Geprüfte Kategorien unter eingeklappten Bereichen sichtbar

## 4.17 (27.11.2026)

**Neu**
- Kursverlauf als Diagramm beim Tippen auf den Kurs
- API-Zugang direkt an der Börse
- App merkt sich, ob zuletzt Haushalt oder Krypto offen war

## 4.16 (27.11.2026)

**Verbessert**
- Wallet-Zeile kompakter: Coin-Symbol statt Netzwerkname, weitere Adressen ausklappbar
- Sync-Symbol neben „Abfrage erlauben“

## 4.15 (26.11.2026)

**Neu**
- Binance-Anbindung (nur lesen, Schlüssel bleibt auf dem Gerät)
- Importierte Käufe, Verkäufe, Einzahlungen, Auszahlungen und Rewards als Entwürfe zum Bestätigen
