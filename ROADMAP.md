# ROADMAP

Wird bei jeder Auslieferung aktuell gehalten (siehe AI_RULES.md, Abschnitt 14).

## Erledigt (Auswahl)
- Binance per API (Bestände, Ein-/Auszahlungen, Trades, Convert, Earn) – 4.15
- Kursansicht mit Diagramm, Wallet-Zeile kompakt – 4.16/4.17
- Schnell-Einträge, Glocke und Vorschläge nach Gewohnheit im Haushaltsbuch – 4.18
- Schnell-Einträge im Krypto-Buch, je Eintrag eine eigene Datei (beide Apps) – 4.19
- Automatische Sicherungen (täglich, 5 Plätze) mit Wiederherstellen – 4.28
- Fix: Knopf „Als Zubuchung/Abschreibung“ im Blockchain-Abgleich (Krypto) – 4.27
- „Bald fällig“ einklappbar, einheitlicher Stift – 4.26
- Hinweise in Reitern, Zurück-Taste schließt Fenster, Vorschau „Bald fällig“, Reiter mit Symbolen – 4.25
- Prüfen mit Farben, Löschen bei auffälligen Buchungen, eindeutige Zuordnung bei ähnlichen Namen – 4.24
- Coin zuordnen per Namenssuche, Update-Hinweis bei jedem Start, Version unten in den Einstellungen – 4.23
- Änderungsliste „Was ist neu“ in den Einstellungen – 4.22
- Schwebender Knopf bei Schnell, kürzere Texte – 4.21
- Auffällige Buchungen aus der Glocke und strenger, Regelbuchungen in „Zuletzt“ – 4.20

## Geplant
- Weitere Börsen per API (nach Binance)
- Verlauf per Abfrage für weitere Netzwerke (SOL, ADA, TRX …)
- Karten „größte Gewinne / Verluste“ in der Übersicht
- Weitere Börsen-CSV-Importe
- Bezeichnungen „Airdrop“ und „Spende“ bei Buchungen

- ✅ 4.145: Euro-Ausgleich mit der Börse wird vor dem ersten Euro-Minus datiert statt auf „jetzt“ (keine Lücken mehr für alle Käufe davor).
- Offen: Gate.io EU liefert Euro-Einzahlungen (SEPA) nicht über die Wallet-Schnittstelle. Prüfen, ob es dafür eine Fiat-Abfrage gibt, damit der Euro-Ausgleich ganz entfällt.
- ✅ 4.144: Gate.io EU: Zeitstempel auch bei der Zeitabfrage, Zeitabfrage optional.
- ✅ 4.143: Gate.io EU als eigene Börse (api.gateeu.com), Proxy-Pfad /ge/.
- ✅ 4.148: Finanzplan als drittes Modul (finanz.html): Grundgerüst, Modul-Menü, Planpositionen, Zuordnung regelmäßiger Buchungen, Sicherung.
- ✅ 4.147: Auto-Kosten: Detailliste je Kostenart (antippen, bearbeiten, löschen), Anschaffungskosten getrennt von den laufenden Kosten.
- ✅ 4.146: Proxy für Börsen: „Worker prüfen“ (Versionsabfrage), Link zu Cloudflare, Hinweis nach App-Updates; Worker-Datei heißt crypto-proxy.js.
- Offen: Börse eines bestehenden Eintrags nachträglich umstellen (z. B. Gate.io zu Gate.io EU), ohne neuen Eintrag anzulegen.
- ✅ 4.142: Börse beim Anlegen per API verbinden, Proxy global unter Mehr, Schutz vor falschem Schlüssel-Platz (zweite Gate.io-Börse).
- Offen: Gate.io und Gate.io EU mit echtem Konto prüfen (Signatur und Proxy-Pfad sind mit simulierten Antworten korrekt, die Antworten der echten Börse fehlen noch). Seed-/Passphrase-Eingabe gibt es bewusst nicht.

## Ideen / offen
- Ein gemeinsames Daten-Repository mit Unterordnern (großer Umbau, bisher bewusst zwei getrennte Repositories)
- Atomic-Wallet-Adresse: Coin der Adresse nicht automatisch erkennbar
- Alte Testskripte (t5 bis t9) an die aktuelle Menüstruktur anpassen
- Feedback-Reiter (Fehler/Vorschlag als GitHub-Issue mit Version und Zeit): zurückgestellt. Kein Schreibschlüssel in der App, daher entweder vorausgefülltes Issue oder kleiner Zwischendienst.

- Offen: Fingerabdruck zum Entsperren (braucht natives Biometrie-Plugin im APK); echter Hintergrund-Sync; Stichtag-Helfer.
- Offen: Staking-Rückkehr auch direkt im Abweichungs-Dialog der Synchronisation vorschlagen (bisher nur für schon gebuchte Ausgleich-Zugänge).

- ✅ 4.46: Binance-Vorschau wird als `backup/k-preview.json` im Krypto-Repo gesichert (Gerätewechsel PC → Handy).

- ✅ 4.47: Rückkehr-Vorschlag nur bei plausiblem Reward; Doppelte-Prüfung ignoriert Staking-Paare; Merge beim Löschen.

- 4.48: Spendenhinweis eingebaut, Link vom Nutzer einzutragen (`U.DON`). Verhalten in der APK auf dem Gerät prüfen.

- ✅ 4.49: einheitliches Fenster-Verhalten (Balken + Zurück-Taste), Kurse/Coin-Zuordnung in Wallets. Haushaltsbuch nutzt eigene Modal-Logik (bereits mit Zurück-Taste).

- ✅ 4.50: Coin-Zuordnung mit Icons und Prüf-Vorschau.

- ✅ 4.51: dynamische API-Beschriftung. Offen: Adapter für weitere Börsen; Wallets als Gruppe/Collection zusammenfassen (Idee: nur Anzeige-Gruppe, rückgängig machbar).

- ✅ 4.52: Leer-Bereich in Wallet-Liste, Bestandscheck Binance. Offen: Bestandscheck im Hintergrund nach jedem Abruf melden (Glocke), Adapter weitere Börsen.

- ✅ 4.53: Einzel-Vorschau der Binance-Buchungen. Offen: Filter/Suche in dieser Liste, einzelne Buchungen abwählen.

- ✅ 4.54: Spam-Markierung, Coin-Sheet im Wallet, Icon-Fix.

- ✅ 4.55: Klartext im Dialog „Ähnliche Buchung gefunden“.

- ✅ 4.56: Auto-Verbinden nach jeder Änderung.
- Offen (vom Nutzer gewünscht): rückwirkende Gegenseiten-Paarung zwischen verschiedenen Wallets/Börsen nach neuem Sync; Tiefenprüfung mit Verlauf-Nachverfolgung und Lager-Einschätzung (gleiche Börse → gleiche Börse); API-Adapter KuCoin und Gate.io (nur Lesen, HMAC-Signatur, Proxy-Hostliste erweitern).

- ✅ 4.57: KuCoin/Gate.io-Adapter (ungeprüft gegen echte Server), Gegenseiten-Paarung über Wallets, Tiefenprüfung in Auffälligkeiten.
- Offen: Prüfung der KuCoin/Gate-Annahmen mit echten Konten, Earn/Staking dieser Börsen, Fingerabdruck-Entsperrung, echter Hintergrund-Sync, Stichtag-Hilfe, CSV-Import für KuCoin/Gate.

- ✅ 4.58: Sync-Anzeige und API-Tag je Börse, Bestand-≠-Börse bleibt sichtbar.
- Offen (Nutzerwunsch): Abgleich-Assistent je Wallet in festen Schritten (Sync → Gegenbuchungen/Doppelte → Tiefenprüfung → erst zuletzt Bestand angleichen); API-Abruf aus dem Import-Bereich ins Wallet verlegen; mehrere Börsen-Vorschauen gleichzeitig.

- ✅ 4.59: Abgleich-Assistent, Stichtag über allem.
- Offen: Alte Datenbank/Excel neu einlesen (Lager wie Binance Stake, Atomic Stake, Travala Stake), Stichtag mit „Bestand festschreiben“, Assistent: Bestand direkt im Assistenten angleichen.

- ✅ 4.60: Schlüssel-Sicherung für KuCoin/Gate.io je eigene Datei.

- ✅ 4.61: Bestandscheck mit einem Tippen, Binance Earn mit Lager, mehr Infos beim Sync, Assistent visuell.
- Offen: KuCoin/Gate.io gleiche Zusatzinfos und Earn, Binance-Abruf mit echtem Konto prüfen (Zeitraum, neueste Daten), Stichtag „Bestand festschreiben“.

- ✅ 4.62: Reiter Börsen/Wallets/Lager, Lager ohne API.

- ✅ 4.63: Symbolleiste, Coin antippen, Einklapp-Knopf, Börse übernehmen vs. Abgleichen.
- Offen (Vorschlag): Funktionen zum Bestand/Lücken zusammenführen (ein Ausgleichs-Dialog, Lücken füllen nur im Assistenten).

## Offen nach 4.64
Export-Icons der Börsen/Chains statt Platzhaltern, Kategorien (Reward/Staking/Airdrop) bei API-Import prüfen, Coin-Identität (Contract/CoinGecko-ID) statt Kürzel, Bestandsfunktionen zu einem Dialog zusammenlegen, Sync-Knopf pro Wallet mit Namen.

- ✅ 4.108 HOTFIX: Prüfen in drei Schritten (Zusammen, Lücken, Stand), Bereinigen, keine automatischen Buchungen außer gleichem Hash.
- Offen: Rohdaten (API/CSV/Chain) und eigene Korrekturen in getrennte Listen trennen (Schritt C), Quelle pro Buchung unveränderlich.

- ✅ 4.109: Rohdaten-Schicht (rw0, Papierkorb), Rohdaten wiederherstellen, Korrekturen entfernen.
- Offen: Verlauf-Markierung „umgedeutet“ pro Buchung mit Einzel-Zurücksetzen.

- ✅ 4.110: Ausblenden/Löschen im Verlauf, Kompaktzahlen, Icon-Menü, Koinly-Verlauf.
- Offen: Kompaktzahlen auch in Bestände-Tabelle und Kursen pro Einheit, Bestände im Koinly-Stil (Sparkline, Einkaufskurs).

- ✅ 4.111: Kompaktzahlen in Beständen (mit Auflösung), Staking-Rückkehr im Abweichungs-Dialog, Vorschau mit Suche/Abwählen, mehrere Vorschauen, Auto-Sync bei offener App.
- Offen: Echter Hintergrund-Sync bei geschlossener App braucht ein natives Capacitor-Plugin (Background Runner) und sichere Schlüsselablage; in der Web-App/PWA nicht möglich.

- ✅ 4.112: API pro Wallet (zwei Konten je Börse), CSV-Import im Wallet-Menü, Rechnen in Betragsfeldern.
- Offen: Alte gemeinsame Schlüssel-Plätze optional je Wallet umziehen; Rechnen auch in Zahlenfeldern ohne Dezimal-Tastatur.

- ✅ 4.113: Übersicht: Kurs-Hinweiszeilen vereinheitlicht und erklärt, Listenabstand.

- ✅ 4.114: Fix Aufklappen „Kein Kursverlauf“.

- ✅ 4.116: Tags Sync/manuell geklärt, „Staking?“-Hinweis, „Ohne Wallet“ in Beständen.
- Offen: Buchungen ohne Wallet per Knopf einem Wallet zuweisen; „Staking?“ mit Ein-Klick-Korrektur.

- ✅ 4.117: Archiv & Neustart (Mehr → Archiv). Offen: Archive ohne GitHub (nur lokal als Datei), Archiv-Namen vergeben, nur einzelne Wallets archivieren.

- ✅ 4.118: Kurs und Kursverlauf in einer Ansicht (Coin-Zuordnungen), Liste aller Zuordnungen mit ID, Suche mit Wiederholung.
- Offen: Kursverlauf automatisch nachladen mit Pausen (CoinGecko-Limit), Coin-Zuordnung auch für Coins ohne Buchung per ID eintragen.

- ✅ 4.119: Diagnose-Datei (Mehr → Fehlersuche). Nächster Schritt: Prüfen-Tab an den echten Daten nachstellen und die Kreisläufe beim Ausgleichen beheben.

- ✅ 4.120: Ein Stand je Wallet (effK), leerer Stand bucht nichts ab, Auszahlungen an Unbekannt getrennt.
- Offen: Auszahlungs-Transfers mit leerem Ziel (bnw:…) einem Wallet zuordnen oder Ziel anlegen; Gate.io-Euro-Ausgleich (Gate meldet kein EUR) nicht mehr automatisch vorschlagen.

- ✅ 4.121: Harter Import-Schutz gegen falsches Börsen-Wallet. Offen: Werkzeug „Buchungen im falschen Börsen-Wallet“ mit Vorschau und einzelnem Verschieben (automatisches Verschieben bricht Binance, siehe Test 06.12.).

- ✅ 4.122: Erster Abruf nach Neustart lädt alles, klarere Meldung bei leerem Abruf. Offen: prüfen, ob Neustart (leere Monate) im Daten-Repo sicher ankommt und nicht per Merge zurückkommt.

- ✅ 4.123: API/CSV automatisch buchen. Offen: Einstellung „Immer fragen“ als Gegenschalter in Einstellungen (nur über die API-Karte), Automatik für Chain-Buchungen (Chain liefert derzeit nur den Stand).

- ✅ 4.124: CSV-Fenster am Wallet, Auffälligkeiten-Sprung direkt zum Wallet.
- Offen: Weitere Wallet-Aktionen ohne Reiterwechsel (Korrektur, Stand angleichen als Fenster).

- ✅ 4.125: Wortwahl Quelle/gebucht im Stand-Abgleich.
- Offen (Wunsch 06.12.): API-Rohspeicher je Börse. Jeder Abruf wird komplett abgelegt; Prüfen vergleicht ihn mit den Buchungen, bucht Gelöschtes auf Wunsch neu und meldet Vermischtes. Heute holt der Folge-Abruf nur ab letzter Abruf minus 14 Tage.

- ✅ 4.126: Archiv-Fehler zeigt den Grund, Ausweg „als Datei sichern".
- ✅ 4.127: Archiv-Schreiben robust (sha frisch holen, Retry bei 422/409).
- ✅ 4.128: Export am Handy (Capacitor.Plugins-Fallback).
- ✅ 4.129: Ältere Chain-Historie getrennt, Auto-Buchen für neue eindeutige Fälle bei allen Wallets, Reihenfolge der Vorschläge.
- Offen (Wunsch 06.12.): Tausch-Paare erkennen (gleicher Hash, eine Seite raus, eine rein, EUR-Wert nötig); ein einziger Lösungsweg pro Lücke (Vorschläge und Stand-Abgleich nicht doppelt); Geräte-Abgleich PC/Handy: Änderungen mit Zeitstempel, Neueste gewinnt, Hinweis bei gleichzeitiger Änderung; Rohspeicher/Stände im Repo für beide Geräte; Prüfen übersichtlicher (aufklappbar, Live-Update); Euro-Bilanz (eingezahlt/ausgezahlt/Differenz); Staking-Vorschläge zum Bestätigen; Einstellungen in Unterreiter (Allgemein, Darstellung, Sicherung & Sicherheit, Börsen, Update); Auto-Sync umbenennen; Update-Hinweis und Sperre von Sync bei alter Version; Binance-Sync nur Paare mit früheren Trades; Ziel-Wallet für Auszahlungen ohne Ziel.
- ✅ 4.130: vcMoved nur Börsen-Seite, Tiefenprüfung ohne Börsen-Transfers.
- ✅ 4.131: Same-Börse-Transfers wieder als Staking-Kandidat.

- 4.132: Zugänge (Solana/Cardano) in Sicherung+Repo.

- 4.134: Abschreibung nur einmal je Wallet+Coin; Lücken nach Coin gruppiert anzeigen (Idee). Offen: Zusammen-Vorschläge mit Kleinstbeträgen prüfen.

- 4.135: Coin-Verlauf aus Prüfen, kompaktere Buttons. Offen: Binance-Euro-Auszahlungen ab 2024 fehlen (Saldo +6.110 €), Alle-buchen-Button auch in Stufe 2 oben anheften.

- 4.136: Stichtag nicht mehr automatisch. Offen: ADA 54,18 doppelt (Binance Stake-Rest aus Excel).

- 4.137: Stand-Zähler frisch gerechnet (keine Geister-Zahlen mehr), Euro unter 1 Cent ignoriert, Bereinigen ohne Kreislauf (Zeitfenster 10 Min + Lücken-Schutz), Stichtag schützt vor Bereinigen, Stichtage mit Mehrfachauswahl (Prüfen), Chain-Stand im Repo und im Soll-Bestand.
- Offen (aus Diagnose 07.12.): drei Excel-Buchungen mit Wallet-Namen als Coin (xl1035 „PeakDefi Wallet BSC“ vermutlich NAFT, xl924 „BSC Wallet 2“ vermutlich BNB, xl965 „Phantom Wallet“ unklar); zwei ETH-Lückenfüllungen gleicher Menge am 26.05.2021 prüfen.

- 4.138: Storage-Rückkehr für Lücken, „Sieht doppelt aus“ als Hinweis, Liste „Passt so“ mit Wieder zeigen, Stand-„Passt so“ dauerhaft, Dreiwege-Merge für config (beide Apps), eine Toleranz für Stand-Vergleiche.
- Offen: Lücken in archivierten Wallets werden nicht geprüft (z. B. Atomic Wallet ADA 16,75, das im Atomic Stake liegt). Binance Stake: 54 ADA sind ein Excel-Rest ohne Herkunft, frei verfügbar sind nur 0,18 ADA. Prüfen ist bei vielen offenen Lücken langsam (ca. 0,5 s).
- 4.139: Automatische Coin-Zuordnung (Warteschlange mit Warten bei CoinGecko-Limit), Verläufe gesammelt laden. Offen: Vorschläge liegen nur auf dem Gerät (`kb-czs`); Zuordnung über Contract-Adresse für Token statt Kürzel.
- 4.140 (Haushalt): Anlagekonten mit aktuellem Wert (`konto.mw`, `konto.anl`), nicht gebucht, zählt ins Vermögen. Offen: Krypto-Portfoliowert automatisch als Wert eines Haushalt-Anlagekontos übernehmen.

## Finanzplaner (Plan, Stand 10.12.2026)
- Phase 0 (Bestandsaufnahme) liegt als PHASE0_Bestandsaufnahme_Finanzplaner.md vor. Haushaltsbuch Phase 1 und 2 sind mit 4.147 umgesetzt. Phase 3 (Test im Alltag: Sync, Sicherung, Handy/PC) ist der Freigabepunkt, danach beginnt der Finanzplaner mit Phase 4.
- Offen, Entscheidung nötig: Datenablage des Finanzplaners (Empfehlung: im Haushalts-Repo unter data/finanz/), Modul-Wechsel in der Kopfzeile, Erinnerungen nur beim App-Start oder echte Benachrichtigungen.
- Offen: Anschaffung auch in der allgemeinen Auswertung trennen (derzeit nur in der Fahrzeugübersicht). Tests in die Workflows einbinden (tests/tmerge.js, tests/tveh.js).## Finanzplan (Plan, Stand 11.12.2026)
- Entschieden: Daten im Haushalts-Repo unter data/finanz/, Modul-Menü mit drei Modulen. Phase 4 (Grundgerüst) und Phase 5 (Planpositionen, Zuordnung regelmäßiger Buchungen) sind mit 4.148 umgesetzt.
- Als Nächstes: Phase 6 Ziele und Rücklagen, Phase 7 Investitionen und Finanzierungen, Phase 8 Steuern und Inflation (Zahlen gegen offizielle Quellen prüfen), Phase 9 Szenarien und Machbarkeitsprüfung, Phase 10 Benachrichtigungen und Soll-Ist, Phase 11 Abschlusstests.
- Offen, Entscheidung nötig: Erinnerungen nur beim App-Start (Glocke) oder echte Benachrichtigungen (neues Android-Plugin); Aktualisierung der Steuerregeln mit App-Updates plus Knopf „Regeln prüfen“?
- Offen: Update-Hinweis (upd.js), Tutorial und Glocke im Finanzplan. Anschaffung auch in der allgemeinen Auswertung trennen. Tests in die Workflows einbinden (tests/*.js, die jsdom-Tests brauchen npm i jsdom).


## Finanzplan (Stand 25.12.2026)
- ✅ 4.156: Phase 6 bis 10 umgesetzt (Ziele, Rücklagen, Kredite, Sparplan, Steuern und Inflation, Szenarien, Machbarkeit, Soll-Ist, Glocke, Android-Benachrichtigungen, Update-Bereich, Tutorial).
- Offen: Android-Benachrichtigungen und die EZB-Inflationsabfrage auf einem Gerät prüfen (hier nur simuliert). Phase 11 Abschlusstests am echten Gerät. Anschaffung in der allgemeinen Auswertung trennen. Tests in die Workflows einbinden.
- Idee: Einkommensteuer-Tarif (Grundfreibetrag) erst aufnehmen, wenn die Zahlen gegen eine amtliche Quelle geprüft sind.
