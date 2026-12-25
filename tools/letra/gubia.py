#!/usr/bin/env python3
# (3.1) «Gubia», la letra de títulos de Run Scooter. Dibujo propio: no parte de ninguna fuente existente.
# Cada letra es un esqueleto recorrido por una herramienta ovalada (gruesa al bajar, delgada al cruzar), con remates abiertos,
# curvas cortadas en facetas y tres versiones de cada signo que se turnan (calt), como en una caja de tipos de madera.
# Uso: pip install fonttools brotli shapely && python3 tools/letra/gubia.py salida.woff2
import math, random, sys
from shapely.geometry import Polygon, LineString, MultiPolygon, box
from shapely.ops import unary_union
from shapely import affinity
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString

H, S, B = 700, 146, 108          # alto de mayúscula, grueso al bajar, grueso al cruzar
K = S / B
def nib(pts, w=1.0, cap='flat'):
    """recorre una línea con la herramienta ovalada"""
    g = LineString([(x, y * K) for x, y in pts]).buffer(S * w / 2, cap_style=cap, join_style='mitre', mitre_limit=2.2)
    return affinity.scale(g, 1, 1 / K, origin=(0, 0))
def stem(x, y0=0, y1=H, w=S, f=13, a=True, b=True):
    """asta con remates abiertos"""
    h = w / 2; m = min(120, (y1 - y0) / 3); fa, fb = (f if a else 0), (f if b else 0)
    return Polygon([(x-h-fa, y0), (x+h+fa, y0), (x+h, y0+m), (x+h, y1-m), (x+h+fb, y1), (x-h-fb, y1), (x-h, y1-m), (x-h, y0+m)])
def bar(x0, x1, y, w=B, f=9, a=False, b=True):
    """travesaño; el extremo libre se abre"""
    h = w / 2; fa, fb = (f if a else 0), (f if b else 0)
    return Polygon([(x0, y-h-fa), (x0+40, y-h), (x1-50, y-h), (x1, y-h-fb), (x1, y+h+fb), (x1-50, y+h), (x0+40, y+h), (x0, y+h+fa)])
def diag(x0, y0, x1, y1, w=S):
    """diagonal de corte horizontal"""
    h = w / 2
    return Polygon([(x0-h, y0), (x0+h, y0), (x1+h, y1), (x1-h, y1)])
def arc(cx, cy, rx, ry, a0, a1, n=9, e=2.7):
    P = []
    for i in range(n + 1):
        t = math.radians(a0 + (a1 - a0) * i / n); c, s = math.cos(t), math.sin(t)
        P.append((cx + rx * math.copysign(abs(c) ** (2 / e), c), cy + ry * math.copysign(abs(s) ** (2 / e), s)))
    return P
def aro(cx, y0, y1, w):
    """óvalo hueco de caras cortadas"""
    o = Polygon(arc(cx, (y0+y1)/2, w/2, (y1-y0)/2, 0, 360, 20)); i = Polygon(arc(cx, (y0+y1)/2, w/2 - S, (y1-y0)/2 - B, 0, 360, 14, 2.9))
    return o.difference(i)
U = lambda *a: unary_union([x for x in a])
hs, hb = S/2, B/2
W = 420                            # ancho normal de la letra
def ojo(x, y0, y1, w, n=8):        # panza de B, P, R, D: recta a la izquierda, curva a la derecha
    cy, ry = (y0+y1)/2, (y1-y0)/2; r = min(w*.62, 200)
    o = Polygon([(x, y0)] + [(x+w-r+px, cy+py) for px, py in arc(0, 0, r, ry, -90, 90, n)] + [(x, y1)])
    i = Polygon([(x, y0+B)] + [(x+w-r+px, cy+py) for px, py in arc(0, 0, r-S, ry-B, -90, 90, n-2)] + [(x, y1-B)]) if r > S else None
    return o.difference(i) if i is not None else o
G = {}
def g(n, ancho, forma): G[n] = (ancho, forma)
O = lambda w=W: aro(w/2, -8, H+8, w)
def letras():
    g('A', 450, U(diag(hs+2, 0, 225-22, H), diag(450-hs-2, 0, 225+22, H), box(110, 150, 340, 150+B-8)))
    g('B', 420, U(stem(hs), ojo(hs, 0, 385, 345), ojo(hs, 385-B, H, 322)))
    g('C', 410, nib(arc(205+0, H/2, 205-hs, H/2-hb+8, 52, 308, 13)))
    g('D', 425, U(stem(hs), ojo(hs, 0, H, 352)))
    g('E', 365, U(stem(hs), bar(hs, 365, hb), bar(hs, 335, H/2+14), bar(hs, 360, H-hb)))
    g('F', 350, U(stem(hs), bar(hs, 325, H/2+4), bar(hs, 352, H-hb)))
    g('G', 425, U(nib(arc(208, H/2, 208-hs, H/2-hb+8, 48, 300, 13)), Polygon([(425-S, 26), (425, 0), (425+6, 372), (235, 372), (228, 372-B), (425-S, 372-B)])))
    g('H', 432, U(stem(hs), stem(432-hs), box(hs, H/2-hb+10, 432-hs, H/2+hb+10)))
    g('I', 146, stem(hs))
    g('J', 310, U(stem(310-hs, 180, H, a=False), nib([(310-hs, 200)] + arc(150, 170, 160-hs, 170-hb+8, 0, -168, 8))))
    g('K', 440, U(stem(hs), Polygon([(120, 250), (282, H), (446, H), (205, 235)]), Polygon([(180, 380), (292, 440), (455, 0), (286, 0)])))
    g('L', 350, U(stem(hs), bar(hs, 350, hb)))
    g('M', 560, U(stem(hs), stem(560-hs), Polygon([(30, H), (176, H), (280, 330), (384, H), (530, H), (334, 120), (226, 120)])))
    g('N', 450, U(stem(hs, w=132), stem(450-hs, w=132), Polygon([(20, H), (160, H), (430, 0), (290, 0)])))
    g('O', W, O())
    g('P', 410, U(stem(hs), ojo(hs, 262, H, 337)))
    g('Q', W, U(O(), Polygon([(225, 170), (330, 215), (455, -70), (325, -92)])))
    g('R', 430, U(stem(hs), ojo(hs, 290, H, 340), Polygon([(180, 330), (325, 345), (446, 0), (284, 0)])))
    s = [(x+200, y) for x, y in arc(0, 508, 200-hs, 192-hb+8, 32, 196, 9)] ; t = [(x+200, y) for x, y in arc(0, 192, 200-hs+4, 192-hb+8, 20, -150, 9)]
    g('S', 404, nib(s + [(130, 408), (285, 300)] + t))
    g('T', 390, U(stem(195), bar(195, 390, H-hb), affinity.scale(bar(195, 390, H-hb), -1, 1, origin=(195, 0))))
    g('U', 425, U(stem(hs, 200, H, a=False), stem(425-hs, 200, H, a=False), nib([(hs, 230)] + arc(212.5, 190, 212.5-hs, 190-hb+8, 180, 360, 10) + [(425-hs, 230)])))
    g('V', 440, U(diag(220-20, 0, hs, H), diag(220+20, 0, 440-hs, H)))
    g('W', 640, U(diag(188, 0, hs, H, 138), diag(212, 0, 300, 620, 118), diag(428, 0, 340, 620, 118), diag(452, 0, 640-hs, H, 138)))
    g('X', 446, U(diag(hs+4, 0, 446-hs-8, H, 160), diag(446-hs-2, 0, hs+10, H, 160)))
    g('Y', 430, U(stem(215, 0, 330, b=False), Polygon([(142, 330), (-4, H), (150, H), (215, 470), (280, H), (434, H), (288, 330)])))
    g('Z', 390, U(bar(60, 390, hb), affinity.scale(bar(60, 380, H-hb), -1, 1, origin=(195, 0)), Polygon([(0, 0), (0, 95), (215, 610), (385, H), (385, 610), (172, 95)])))
    # cifras: todas del mismo ancho para que el marcador no baile
    D = 400
    g('zero', D, aro(D/2, -8, H+8, D-6))
    g('one', D, U(stem(222), Polygon([(150, H), (150, 545), (50, 500), (50, 590)]), bar(60, 385, hb-6, B-14, a=True)))
    g('two', D, U(nib(arc(198, 495, 198-hs, 205-hb+8, 165, -28, 10) + [(230, 280), (70, 60)]), bar(8, 392, hb, a=False), Polygon([(8, 0), (8, 90), (120, 200), (200, 100), (150, 0)])))
    g('three', D, U(nib(arc(186, 515, 190-hs+4, 185-hb+8, 158, -78, 10)), nib(arc(188, 196, 196-hs+6, 196-hb+8, 82, -160, 11)), box(130, H/2-32, 225, H/2+62)))
    g('four', D, U(stem(268, 0, H), Polygon([(0, 150), (0, 245), (195, H), (330, H), (330, 610), (145, 250), (400, 258), (400, 142)])))
    g('five', D, U(Polygon([(42, 320), (62, H), (372, H+6), (372, H-B-6), (190, H-B), (182, 400), (150, 330)]), nib([(100, 372)] + arc(186, 218, 200-hs+4, 218-hb+8, 88, -158, 12))))
    g('six', D, U(aro(D/2, -8, 440, D-6), nib([(3+hs, 215)] + arc(214, 440, 211-hs, 260-hb+8, 180, 62, 8))))
    g('seven', D, U(Polygon([(6, H+6), (394, H), (394, 600), (262, 0), (104, 0), (232, H-B), (6, H-B-8)])))
    g('eight', D, U(aro(D/2, -8, 398, D-6), aro(D/2, 312, H+8, D-40)))
    g('nine', D, affinity.rotate(G['six'][1], 180, origin=(D/2, H/2)))
    # signos
    pt = lambda x, y, r=66: Polygon(arc(x, y, r, r*.98, 12, 372, 9, 2.4))
    g('period', 140, pt(70, 62)); g('comma', 146, U(pt(73, 62), Polygon([(60, 10), (136, 40), (70, -130), (8, -108)])))
    g('colon', 140, U(pt(70, 95), pt(70, 430))); g('semicolon', 146, U(pt(73, 95), pt(73, 430), Polygon([(60, 40), (136, 70), (70, -100), (8, -78)])))
    ex = U(Polygon([(12, H+4), (168, H), (128, 210), (54, 210)]), pt(90, 66, 72)); g('exclam', 180, ex); g('exclamdown', 180, affinity.rotate(ex, 180, origin=(90, H/2)))
    q = U(nib(arc(190, 515, 190-hs, 185-hb+8, 165, -50, 10) + [(196, 330), (190, 205)]), pt(186, 66, 72)); g('question', 384, q); g('questiondown', 384, affinity.rotate(q, 180, origin=(192, H/2)))
    g('hyphen', 250, Polygon([(4, 255), (0, 370), (250, 362), (246, 262)])); g('endash', 420, Polygon([(4, 262), (0, 368), (420, 362), (414, 264)])); g('emdash', 620, Polygon([(4, 262), (0, 368), (620, 362), (614, 264)]))
    ap = Polygon([(8, H+6), (134, H), (96, 440), (40, 440)]); g('quotesingle', 142, ap); g('quoteright', 146, Polygon([(20, H+4), (142, H), (72, 440), (8, 462)])); g('quoteleft', 146, Polygon([(72, H+4), (138, H-22), (126, 440), (4, 446)]))
    dq = lambda a: U(a, affinity.translate(a, 160)); g('quotedbl', 302, dq(ap)); g('quotedblright', 306, dq(G['quoteright'][1])); g('quotedblleft', 306, dq(G['quoteleft'][1])); g('quotedblbase', 306, affinity.translate(dq(G['quoteright'][1]), 0, -575))
    ch = nib([(200, 560), (84, 350), (200, 140)], .62); g('guilsinglleft', 230, ch); g('guillemotleft', 390, U(ch, affinity.translate(ch, 165))); g('guillemotright', 390, affinity.scale(G['guillemotleft'][1], -1, 1, origin=(195, 0)))
    g('slash', 330, diag(50, -40, 280, H+30, 104)); g('bar', 110, box(8, -60, 102, H+60))
    g('parenleft', 240, nib(arc(300, H/2, 300-hs, H/2+30, 128, 232, 6, 2), .9)); g('parenright', 240, affinity.scale(G['parenleft'][1], -1, 1, origin=(120, 0)))
    g('plus', 400, U(box(146, 150, 254, 540), box(8, 292, 392, 398))); g('multiply', 380, affinity.rotate(affinity.translate(G['plus'][1], -10), 45, origin=(190, 345))); g('equal', 400, U(box(8, 180, 392, 280), box(8, 400, 392, 500)))
    g('periodcentered', 140, pt(70, 350)); g('numbersign', 480, U(diag(130, 40, 190, 660, 88), diag(290, 40, 350, 660, 88), box(8, 200, 440, 290), box(40, 410, 472, 500)))
    pc = affinity.scale(aro(200, 0, H, 400), .47, .47, origin=(0, 0)); g('percent', 560, U(affinity.translate(pc, 0, 371), affinity.translate(pc, 372, 0), diag(150, 0, 410, H, 92)))
    g('ampersand', 520, U(nib(arc(205, 535, 118, 118, -60, 250, 12, 2.3), .92), nib([(250, 420), (120, 300)] + arc(190, 185, 118, 140, 150, 330, 8, 2.4) + [(400, 330)], .92), Polygon([(130, 470), (290, 480), (528, 0), (352, 0)])))
    mini = lambda f, w: affinity.translate(affinity.scale(f, .56, .52, origin=(0, 0)), 0, 336); g('ordmasculine', 250, U(mini(aro(W/2, 0, H, W), 0), box(20, 240, 220, 292))); g('ordfeminine', 262, U(mini(G['A'][1], 0), box(20, 240, 236, 292))); g('degree', 220, affinity.translate(affinity.scale(aro(200, 0, 400, 400), .55, .62, origin=(0, 0)), 0, 452))
    g('ellipsis', 460, U(pt(70, 62), pt(230, 62), pt(390, 62))); g('bullet', 200, pt(100, 350, 92))
    g('dollar', 404, U(G['S'][1], box(160, -80, 244, 60), box(160, H-60, 244, H+80))); g('asterisk', 320, U(*[affinity.rotate(box(118, 400, 202, H), a, origin=(160, 550)) for a in (0, 60, 120)]))
    # latín extendido
    g('AE', 610, U(Polygon([(0, 0), (152, 0), (330, H), (196, H)]), box(110, 150, 300, 150+B-8), stem(330, w=140, f=0), bar(330, 610, hb), bar(330, 575, H/2+14), bar(330, 604, H-hb)))
    g('OE', 640, U(ojo(0, 0, 0, 0) if 0 else affinity.scale(ojo(0, -8, H+8, 340), -1, 1, origin=(170, 0)), stem(345, w=140, f=0), bar(345, 640, hb), bar(345, 606, H/2+14), bar(345, 634, H-hb)))
    g('Oslash', W, U(O(), diag(70, -50, 350, H+50, 82))); g('germandbls', 440, U(stem(hs, 0, 480, b=False), nib([(hs, 440)] + arc(200, 500, 200-hs, 200-hb+8, 180, 20, 8) + [(250, 405)]), nib([(210, 400)] + arc(232, 205, 210-hs, 205-hb+8, 88, -130, 10))))
    g('Ccedilla', 410, U(G['C'][1], Polygon([(170, 40), (262, 40), (290, -70), (240, -170), (110, -170), (118, -112), (196, -108), (204, -60), (160, -50)])))
    ac = {'acute': Polygon([(120, 748), (200, 900), (345, 900), (236, 748)]), 'grave': Polygon([(300, 748), (220, 900), (75, 900), (184, 748)]), 'circumflex': Polygon([(60, 748), (150, 890), (270, 890), (360, 748), (255, 748), (210, 810), (165, 748)]),
          'dieresis': U(pt(118, 826, 64), pt(302, 826, 64)), 'tilde': nib([(62, 775), (140, 848), (270, 796), (352, 872)], .74), 'ring': affinity.translate(affinity.scale(aro(200, 0, 400, 400), .5, .44, origin=(0, 0)), 110, 728), 'breve': nib(arc(210, 880, 110, 92, 190, 350, 6, 2.2), .72)}
    def con(n, b, a, dx=0): w, f = G[b]; g(n, w, U(f, affinity.translate(ac[a], w/2 - 210 + dx)))
    for L, xs in {'A': 'grave acute circumflex tilde dieresis ring', 'E': 'grave acute circumflex dieresis', 'I': 'grave acute circumflex dieresis', 'N': 'tilde', 'O': 'grave acute circumflex tilde dieresis', 'U': 'grave acute circumflex dieresis', 'Y': 'acute'}.items():
        for a in xs.split(): con(L + a, L, a)
    # cirílico
    for n, b in {'Acy': 'A', 'Vecy': 'B', 'Iecy': 'E', 'Kacy': 'K', 'Emcy': 'M', 'Ency': 'H', 'Ocy': 'O', 'Ercy': 'P', 'Escy': 'C', 'Tecy': 'T', 'Khacy': 'X'}.items(): G[n] = G[b]
    con('Iocy', 'E', 'dieresis')
    g('Becy', 415, U(stem(hs), ojo(hs, 0, 420, 342), bar(hs, 385, H-hb))); g('Gecy', 345, U(stem(hs), bar(hs, 348, H-hb)))
    g('Decy', 500, U(box(0, 0, 500, B), stem(48, -130, 60, 96, 6), stem(452, -130, 60, 96, 6), Polygon([(50, 60), (190, 60), (232, H-60), (130, H)]), stem(372, 40, H, a=False), box(130, H-B, 400, H)))
    g('Zhecy', 640, U(stem(320, w=132), Polygon([(0, H), (156, H), (300, 400), (210, 330)]), Polygon([(0, 0), (160, 0), (300, 330), (190, 420)]), Polygon([(640, H), (484, H), (340, 400), (430, 330)]), Polygon([(640, 0), (480, 0), (340, 330), (450, 420)])))
    g('Zecy', 395, U(nib(arc(186, 515, 190-hs+4, 185-hb+8, 158, -78, 10)), nib(arc(188, 196, 196-hs+6, 196-hb+8, 82, -160, 11)), box(130, H/2-32, 225, H/2+62)))
    ii = U(stem(hs, w=132), stem(450-hs, w=132), Polygon([(20, 0), (160, 0), (430, H), (290, H)])); g('Iicy', 450, ii); g('Iishortcy', 450, U(ii, affinity.translate(ac['breve'], 15)))
    g('Elcy', 445, U(stem(445-hs), box(150, H-B, 400, H), Polygon([(150, H), (290, H-60), (196, 60), (150, 0), (0, 0), (0, 98), (62, 110)]))); g('Pecy', 432, U(stem(hs), stem(432-hs), box(hs, H-B, 432-hs, H)))
    g('Ucy', 430, U(Polygon([(-4, H), (150, H), (228, 400), (290, H), (438, H), (276, 130), (210, 20), (50, -4), (50, 100), (120, 118), (150, 210)]))); g('Efcy', 560, U(stem(280, -30, H+30), aro(280, 110, 590, 560)))
    g('Tsecy', 470, U(stem(hs), stem(420-hs), box(hs, 0, 470, B), stem(424, -130, 60, 96, 6))); g('Checy', 415, U(stem(415-hs), nib([(hs, H), (hs, 440)] + arc(220, 400, 220-hs, 130, 180, 270, 5) + [(360, 270)])))
    g('Shacy', 620, U(stem(hs, w=136), stem(310, w=130), stem(620-hs, w=136), box(hs, 0, 620-hs, B))); g('Shchacy', 670, U(G['Shacy'][1], box(560, 0, 670, B), stem(624, -130, 60, 96, 6)))
    bl = U(stem(hs), ojo(hs, 0, 420, 342)); g('Softcy', 415, bl); g('Hardcy', 490, U(affinity.translate(bl, 80), bar(150, 0, H-hb) if 0 else box(0, H-B, 180, H))); g('Yerucy', 590, U(affinity.scale(bl, .93, 1, origin=(0, 0)), stem(590-hs)))
    g('Ecy', 410, U(affinity.scale(G['C'][1], -1, 1, origin=(205, 0)), box(140, H/2-46, 340, H/2+50))); g('Iucy', 620, U(stem(hs), box(hs, H/2-hb, 260, H/2+hb), aro(620-195, -8, H+8, 390))); g('Iacy', 430, affinity.scale(G['R'][1], -1, 1, origin=(215, 0)))
letras()
CP = {**{c: ord(c) for c in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'}, **dict(zip('zero one two three four five six seven eight nine'.split(), range(48, 58))),
 'period': 46, 'comma': 44, 'colon': 58, 'semicolon': 59, 'exclam': 33, 'exclamdown': 161, 'question': 63, 'questiondown': 191, 'hyphen': 45, 'endash': 8211, 'emdash': 8212, 'quotesingle': 39, 'quoteright': 8217, 'quoteleft': 8216, 'quotedbl': 34, 'quotedblright': 8221, 'quotedblleft': 8220, 'quotedblbase': 8222,
 'guilsinglleft': 8249, 'guillemotleft': 171, 'guillemotright': 187, 'slash': 47, 'bar': 124, 'parenleft': 40, 'parenright': 41, 'plus': 43, 'multiply': 215, 'equal': 61, 'periodcentered': 183, 'numbersign': 35, 'percent': 37, 'ampersand': 38, 'ordmasculine': 186, 'ordfeminine': 170, 'degree': 176, 'ellipsis': 8230, 'bullet': 8226, 'dollar': 36, 'asterisk': 42,
 'AE': 198, 'OE': 338, 'Oslash': 216, 'germandbls': 223, 'Ccedilla': 199, 'Iocy': 0x401}
import unicodedata
MA = {'grave': '\u0300', 'acute': '\u0301', 'circumflex': '\u0302', 'tilde': '\u0303', 'dieresis': '\u0308', 'ring': '\u030a'}
for n in G:
    for a, c in MA.items():
        if n.endswith(a) and len(n) == len(a) + 1: CP[n] = ord(unicodedata.normalize('NFC', n[0] + c))
CP.update({n: 0x410 + i for i, n in enumerate('Acy Vecy_ x'.split()[:1])})
ORDEN = 'Acy Becy Vecy Gecy Decy Iecy Zhecy Zecy Iicy Iishortcy Kacy Elcy Emcy Ency Ocy Pecy Ercy Escy Tecy Ucy Efcy Khacy Tsecy Checy Shacy Shchacy Hardcy Yerucy Softcy Ecy Iucy Iacy'.split()
CP.update({n: 0x410 + i for i, n in enumerate(ORDEN)})
assert not [n for n in G if n not in CP], [n for n in G if n not in CP]

def talla(f, semilla, k):
    """el corte a mano: facetas, pulso y, a veces, una mella de gubia"""
    r = random.Random(semilla); f = f.buffer(0).simplify(5)
    ps = list(f.geoms) if isinstance(f, MultiPolygon) else [f]; sal = []
    tilt = r.uniform(-.011, .011); amp = 5.5
    for p in ps:
        if p.area < 60: continue
        def mu(c): return [(x + y * tilt + r.uniform(-amp, amp), y + r.uniform(-amp, amp) * .8) for x, y in c[:-1]]
        q = Polygon(mu(list(p.exterior.coords)), [mu(list(i.coords)) for i in p.interiors if Polygon(i).area > 400]).buffer(0)
        if q.is_empty: q = p
        if k and p.area > 45000:   # mella: una cuña angosta en el borde
            E = list((q if q.geom_type == 'Polygon' else max(q.geoms, key=lambda z: z.area)).exterior.coords); L = [(math.dist(E[i], E[i+1]), i) for i in range(len(E)-1)]; L = [z for z in L if z[0] > 170]
            if L:
                _, i = r.choice(L); (x0, y0), (x1, y1) = E[i], E[i+1]; t = r.uniform(.25, .7); d = math.dist((x0, y0), (x1, y1)); ux, uy = (x1-x0)/d, (y1-y0)/d; X, Y = x0+(x1-x0)*t, y0+(y1-y0)*t
                q = q.difference(unary_union([Polygon([(X-ux*9+s*uy*6, Y-uy*9-s*ux*6), (X+ux*9+s*uy*6, Y+uy*9-s*ux*6), (X+ux*26-s*uy*34, Y+uy*26+s*ux*34)]) for s in (1, -1)]))
        sal += list(q.geoms) if q.geom_type != 'Polygon' else [q]
    return [p for p in sal if p.geom_type == 'Polygon' and p.area > 300]
def glifo(ps, dx):
    pen = TTGlyphPen(None)
    for p in ps:
        for ring, hor in [(p.exterior, True)] + [(i, False) for i in p.interiors]:
            c = [(round(x + dx), round(y)) for x, y in ring.coords[:-1]]; ccw = ring.is_ccw
            if ccw == hor: c = c[::-1]
            c = [q for i, q in enumerate(c) if q != c[i-1]]
            if len(c) < 3: continue
            pen.moveTo(c[0]); [pen.lineTo(q) for q in c[1:]]; pen.closePath()
    return pen.glyph()
if __name__ == '__main__':
    SB = 24; gl = {'.notdef': glifo([box(0, 0, 300, H).difference(box(60, 60, 240, H-60))], 30), 'space': TTGlyphPen(None).glyph(), 'nbsp': TTGlyphPen(None).glyph()}; mt = {'.notdef': (360, 30), 'space': (200, 0), 'nbsp': (200, 0)}; cm = {32: 'space', 160: 'nbsp', 0x202f: 'nbsp'}
    redon = set('O C G Q S U zero six eight nine three Ocy Escy Ecy'.split()); diag_ = set('A V W Y X Acy Khacy Ucy T Tecy L Gecy'.split()); alt = [n for n in G if n[0].isupper() or n in 'zero one two three four five six seven eight nine'.split()]
    for i, (n, (w, f)) in enumerate(G.items()):
        sb = SB + 4 - (6 if n in redon or n[0] in 'OCGQU' and len(n) > 2 and not n.endswith('cy') else 14 if n in diag_ or n[0] == 'A' and not n.endswith('cy') else 0)
        base = n if n.endswith('cy') or n in ('AE', 'OE') else n[0] if len(n) > 1 and n[0].isupper() else n   # los acentos no cambian el espacio de su letra
        x0, _, x1, _ = G['E' if n == 'Iocy' else 'Iicy' if n == 'Iishortcy' else base][1].bounds
        if n in 'zero one two three four five six seven eight nine'.split(): x0, x1 = 0, w                         # las cifras, todas iguales
        for v in range(3 if n in alt else 1):
            m = n + ('' if not v else f'.v{v+1}'); gl[m] = glifo(talla(f, i * 97 + v * 31 + 5, v == 2 or (v == 1 and i % 3 == 0)), sb - x0); mt[m] = (round(x1 - x0 + 2 * sb), 0)
        cm[CP[n]] = n; c = chr(CP[n])
        if c.lower() != c and len(c.lower()) == 1: cm[ord(c.lower())] = n
    cm[0x1E9E] = 'germandbls'; cm[0x2212] = 'endash'; cm[0x2011] = 'hyphen'; cm[0x2019] = 'quoteright'; cm[0x203a] = 'guillemotright'
    fb = FontBuilder(1000, isTTF=True); fb.setupGlyphOrder(list(gl)); fb.setupCharacterMap(cm); fb.setupGlyf(gl)
    fb.setupHorizontalMetrics({n: (mt[n][0], getattr(fb.font['glyf'][n], 'xMin', 0) or 0) for n in gl}); fb.setupHorizontalHeader(ascent=930, descent=-190)
    fb.setupNameTable({'familyName': 'Gubia Run Scooter', 'styleName': 'Regular', 'copyright': 'Letra propia de Run Scooter, 2026. Todos los derechos reservados.'}); fb.setupOS2(sTypoAscender=930, sTypoDescender=-190, usWinAscent=930, usWinDescent=190, sCapHeight=H, sxHeight=H); fb.setupPost(keepGlyphNames=False)
    kern = []
    def kk(a, b, v): kern.append(f'pos [{" ".join(a)}]\' {v} [{" ".join(b)}];')
    V3 = lambda s: [m for n in s.split() if n in G for m in ([n, n+'.v2', n+'.v3'] if n in alt else [n])]
    par = [('T V Y W F P Gecy Tecy Ucy Ercy', 'A Aacute Agrave Atilde Adieresis Acircumflex Acy Elcy Decy', -46), ('A Aacute Agrave Atilde Acy L Softcy Hardcy', 'T V Y W Tecy Ucy Checy', -42), ('T V Y F P Gecy Tecy Ucy Ercy', 'period comma ellipsis', -60), ('T Y V Tecy Gecy Ucy', 'O C G S Ocy Escy Oacute', -20), ('L', 'O C G quoteright', -18)]
    fea = 'languagesystem DFLT dflt; languagesystem latn dflt; languagesystem cyrl dflt;\n@a=[%s];@b=[%s];@c=[%s];\nfeature calt { sub @a @a\' by @b; sub @b @a\' by @c; } calt;\nfeature kern { %s } kern;' % (' '.join(alt), ' '.join(n+'.v2' for n in alt), ' '.join(n+'.v3' for n in alt), ' '.join(f'pos @K{i}L @K{i}R {v};' for i, (_, _, v) in enumerate(par)))
    fea = fea.replace('feature kern', ''.join(f'@K{i}L=[{" ".join(V3(a))}];@K{i}R=[{" ".join(V3(b))}];' for i, (a, b, _) in enumerate(par)) + '\nfeature kern', 1).replace(' pos @K', ' subtable; pos @K').replace('{ subtable;', '{', 1)
    addOpenTypeFeaturesFromString(fb.font, fea); fb.font.flavor = 'woff2'; fb.save(sys.argv[1]); import os; print(sys.argv[1], os.path.getsize(sys.argv[1]), 'bytes', len(gl), 'glifos')
