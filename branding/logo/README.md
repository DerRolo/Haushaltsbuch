# Logo: Buch mit Münze

Ein Buch, drei Münzen. Die Form ist für alle drei Teile gleich, nur das Zeichen in der Münze wechselt:

| Teil | Zeichen | Dateien |
|---|---|---|
| Haushaltsbuch | € | `haushalt*.svg`, `www/icon-192.png`, `www/icon-512.png`, `www/fav-haushalt.png` |
| Krypto-Buch | ₿ | `krypto*.svg`, `www/icon-krypto-*.png`, `www/fav-krypto.png` |
| Finanzplan | Tortenstück (geplanter Anteil) | `plan*.svg`, `www/icon-plan-*.png`, `www/fav-plan.png` |

Erzeugt mit `python3 tools/logo.py` (braucht `pip install shapely`). Änderungen an der Form nur dort, nie in den SVGs von Hand.

## Varianten

- `<teil>.svg`: farbig auf abgerundeter Kachel (Präsentation, Doku).
- `<teil>-app.svg`: farbig, Kachel ohne Rundung. Daraus entstehen die PNG-Icons; Android und iOS runden selbst ab.
- `<teil>-klein.svg`: für 48 px und kleiner, ohne Zeilen, Münze mittig, Zeichen kräftiger (Browser-Tab).
- `<teil>-mono.svg` / `-mono-klein.svg`: eine Farbe mit echten Löchern. Für Schwarz, Weiß oder Grün einfach `fill` ändern.

## Farben

| Rolle | HEX | RGB |
|---|---|---|
| Grün (Kachel, Münze, Zeichen) | `#0E6B5B` | 14 107 91 |
| Buchrücken | `#CFE5DF` | 207 229 223 |
| Seite | `#FFFFFF` | 255 255 255 |

Die Zeilen auf dem Buch sind Grün mit 55 % und 35 % Deckkraft.

## Regeln

- Schutzraum: rundherum mindestens die Breite des Buchrückens (24 von 256 Einheiten).
- Mindestgröße: normale Fassung ab 64 px, darunter `-klein`.
- Nicht: Buch drehen oder verzerren, andere Farben für die Münze, Schatten oder Verläufe, die Zeichen der Teile mischen.
- Neuer Teil der App: gleiches Buch, neues Zeichen in `tools/logo.py` (`EMB`), muss im Kreis mit Radius 34 liegen (Selbsttest im Skript).

## Präsentation

`praesentation.html` (aus `board.json`, Skill „logo-design“) zeigt die drei Icons einfarbig, in kleinen Größen und auf dem Handy.
