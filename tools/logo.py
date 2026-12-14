"""Erzeugt das App-Logo (Buch mit Münze) für Haushaltsbuch, Krypto-Buch und Finanzplan als SVG.
Aufruf: python3 tools/logo.py  -> branding/logo/*.svg   (braucht: pip install shapely)"""
import math, os
from shapely.geometry import LineString, Point, Polygon, box
from shapely.ops import unary_union
from shapely import affinity
OUT = os.path.join(os.path.dirname(__file__), '..', 'branding', 'logo')
G, T, W = '#0E6B5B', '#CFE5DF', '#FFFFFF'   # App-Grün, Buchrücken, Seite
CX, CY = 146, 112                            # Mitte der Münze

def rbox(x0, y0, x1, y1, r):                 # abgerundetes Rechteck
    return box(x0 + r, y0 + r, x1 - r, y1 - r).buffer(r, quad_segs=16)
def line(pts, w, cap='round', join='round'):
    return LineString(pts).buffer(w / 2, cap_style=cap, join_style=join, quad_segs=16)
def arc(cx, cy, r, a0, a1, n=64):
    return [(cx + r * math.cos(math.radians(a0 + (a1 - a0) * i / n)), cy + r * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]

def euro(k=1.0):
    w = 7 * k
    c = line(arc(CX, CY, 17, 40, 320), w)                      # Bogen, rechts offen
    bars = unary_union([line([(CX - 21, CY - 4.5), (CX + 2, CY - 4.5)], 6 * k), line([(CX - 21, CY + 5), (CX + 2, CY + 5)], 6 * k)])
    return unary_union([c, bars])
def btc(k=1.0):
    w = 7 * k; x = CX - 9
    up = [(x, CY - 17), (x + 9, CY - 17)] + arc(x + 9, CY - 8.5, 8.5, -90, 90, 24) + [(x, CY)]
    lo = [(x, CY), (x + 11, CY)] + arc(x + 11, CY + 8.5, 8.5, -90, 90, 24) + [(x, CY + 17)]
    b = unary_union([line([(x, CY - 17), (x, CY + 17)], w, cap='flat'), line(up, w, cap='flat'), line(lo, w, cap='flat')])
    ticks = unary_union([line([(x + dx, CY + sy * 17), (x + dx, CY + sy * 24)], 5 * k) for dx in (4, 11) for sy in (-1, 1)])
    return unary_union([b, ticks])
def plan(k=1.0):
    ring = Point(CX, CY).buffer(23.5).difference(Point(CX, CY).buffer(23.5 - 7 * k))
    pie = Polygon([(CX, CY)] + arc(CX, CY, 17, -90, 0, 32))   # Viertel = geplanter Anteil
    return unary_union([ring, pie])
EMB = {'haushalt': euro, 'krypto': btc, 'plan': plan}

def parts(kind, small=False):
    book = rbox(66, 44, 200, 212, 18)
    spine = book.intersection(box(0, 0, 90, 256))
    ring = Point(CX, CY).buffer(46 if small else 46).difference(Point(CX, CY).buffer(32 if small else 34))
    emb = affinity.scale(EMB[kind](1.25 if small else 1.0), 1.12, 1.12, origin=(CX, CY))
    if small:   # ohne Zeilen: Münze in die Mitte des Buchdeckels
        ring, emb = (affinity.translate(g, -1, 16) for g in (ring, emb))
    lines = [] if small else [rbox(104, 172, 184, 183, 5.5), rbox(104, 191, 156, 202, 5.5)]
    return book, spine, ring, emb, lines

def d(geom):                                  # shapely -> SVG-Pfad
    gs = getattr(geom, 'geoms', [geom]); out = []
    for g in gs:
        for ring in [g.exterior, *g.interiors]:
            c = list(ring.coords)[:-1]
            out.append('M' + 'L'.join(f'{x:.2f} {y:.2f}' for x, y in c) + 'Z')
    return ''.join(out)

def svg(body, title): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><title>{title}</title>{body}</svg>\n'
NAMES = {'haushalt': 'Haushaltsbuch', 'krypto': 'Krypto-Buch', 'plan': 'Finanzplan'}

def colour(kind, rx=56, small=False):
    book, spine, ring, emb, lines = parts(kind, small)
    tile = f'<rect width="256" height="256" rx="{rx}" fill="{G}"/>' if rx is not None else ''
    lp = ''.join(f'<path d="{d(l)}" fill="{G}" opacity="{o}"/>' for l, o in zip(lines, (.55, .35)))
    return svg(f'{tile}<path d="{d(book)}" fill="{W}"/><path d="{d(spine)}" fill="{T}"/><path d="{d(ring)}" fill="{G}"/><path d="{d(emb)}" fill="{G}"/>{lp}', NAMES[kind])

def mono(kind, small=False):                  # eine Farbe, echte Löcher
    book, spine, ring, emb, lines = parts(kind, small)
    seam = box(88, 0, 94, 256)
    g = book.difference(seam).difference(ring).difference(emb)
    for l in lines: g = g.difference(l)
    return svg(f'<path d="{d(g)}" fill="#000" fill-rule="evenodd"/>', NAMES[kind])

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for k in EMB:
        for name, s in [(f'{k}.svg', colour(k)), (f'{k}-app.svg', colour(k, rx=0)), (f'{k}-klein.svg', colour(k, rx=0, small=True)),
                        (f'{k}-mono.svg', mono(k)), (f'{k}-mono-klein.svg', mono(k, small=True))]:
            open(os.path.join(OUT, name), 'w').write(s)
    # Selbsttest: Embleme liegen ganz in der Münze, Linien ganz im Buch
    for k in EMB:
        book, spine, ring, emb, lines = parts(k)
        assert Point(CX, CY).buffer(34).contains(affinity.scale(EMB[k](), 1.12, 1.12, origin=(CX, CY))), k
        assert all(book.contains(l) for l in lines)
    print('ok', sorted(os.listdir(OUT)))
