#!/usr/bin/env python3
# (3.1) Arma src/fonts.css: «Titulos» = Gubia (letra propia, gubia.py) · «Cuerpo» = Alegreya Sans (OFL 1.1), recortada a los signos que usa el juego.
# Uso: npm pack @fontsource/alegreya-sans, descomprimir, y python3 tools/letra/fuentes.py carpeta/package/files
import base64, glob, io, os, subprocess, sys, tempfile
from fontTools.ttLib import TTFont
from fontTools import subset
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); F = sys.argv[1]
usados = set(map(chr, range(32, 127))) | set('¡¿«»“”‘’„…–—·•×ºª°€№')
for p in glob.glob(R + '/src/**/*', recursive=True) + [R + '/tools/pagina.mjs', R + '/versiones/index.html']:
    if p.endswith(('.js', '.html', '.txt', '.mjs')): usados |= set(open(p, encoding='utf8').read())
usados |= {c.upper() for c in usados if len(c.upper()) == 1} | {c.lower() for c in usados if len(c.lower()) == 1}
b64 = lambda d: base64.b64encode(d).decode()
sal = tempfile.mktemp('.woff2'); subprocess.check_call([sys.executable, os.path.dirname(os.path.abspath(__file__)) + '/gubia.py', sal])
css = '@font-face{font-family:"Titulos";font-weight:100 900;src:url(data:font/woff2;base64,%s) format("woff2");font-display:swap}\n' % b64(open(sal, 'rb').read()); os.unlink(sal)
def cara(peso, est, rango):
    global css
    for g in ('latin', 'cyrillic'):
        f = TTFont(f'{F}/alegreya-sans-{g}-{peso}-{est}.woff2'); cm = f.getBestCmap(); cp = sorted(c for c in cm if chr(c) in usados)
        if not cp: continue
        if 'GSUB' in f and g == 'latin':      # cifras parejas (de caja alta y mismo ancho), para saldos y tablas
            T = f['GSUB'].table; mp = {}
            for tag in ('lnum', 'tnum'):
                for fr in T.FeatureList.FeatureRecord:
                    if fr.FeatureTag == tag:
                        for li in fr.Feature.LookupListIndex:
                            for st in T.LookupList.Lookup[li].SubTable:
                                st = getattr(st, 'ExtSubTable', st)
                                if hasattr(st, 'mapping'):
                                    for d in range(48, 58):
                                        a = mp.get(d, cm[d]); mp[d] = st.mapping.get(a, a)
                        break
            for t in f['cmap'].tables:
                for d, n in mp.items():
                    if d in t.cmap: t.cmap[d] = n
            print(peso, est, 'cifras', mp.get(49))
        o = subset.Options(); o.layout_features = ['kern', 'mark', 'ccmp']; o.hinting = False; o.name_IDs = [0, 13, 14]; o.notdef_outline = True; o.flavor = 'woff2'
        s = subset.Subsetter(o); s.populate(unicodes=cp); s.subset(f); b = io.BytesIO(); f.flavor = 'woff2'; f.save(b)
        ur = 'U+400-4FF,U+2116' if g == 'cyrillic' else 'U+0-3FF,U+2000-2115,U+2117-22FF'
        css += f'@font-face{{font-family:"Cuerpo";font-weight:{rango};font-style:{est};font-display:swap;size-adjust:108%;src:url(data:font/woff2;base64,{b64(b.getvalue())}) format("woff2");unicode-range:{ur}}}\n'
        print(g, peso, est, len(b.getvalue()), 'bytes', len(cp), 'signos')
cara(400, 'normal', '100 500'); cara(800, 'normal', '600 900'); cara(800, 'italic', '100 900')
open(R + '/src/fonts.css', 'w').write(css.rstrip('\n')); print('src/fonts.css', len(css))
