// (3.1) Láminas de la página oficial: el juego corriendo con seis tintas y una vista de la ciudad. Uso: node tools/laminas.mjs (necesita Playwright y Pillow con WebP)
import path from 'node:path'; import fs from 'node:fs'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module'; import { execFileSync } from 'node:child_process';
const { chromium } = createRequire(import.meta.url)('playwright'), R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..') + '/', O = R + 'web/oficial/', tmp = fs.mkdtempSync(path.join(process.env.TMPDIR || '/tmp', 'lam-'));
const L = [['ciudad', 'x1', 1400, 896, 'scooter', 0], ['negra', 'x5', 620, 775, 'skate', 1], ['tierra', 'x4', 620, 775, 'bike', 2], ['plano', 'x8', 620, 775, 'skate', 3], ['gris', 'x9', 620, 775, 'scooter', 4], ['final', 'x10', 620, 775, 'bike', 5], ['pixel', 'x11', 620, 775, 'scooter', 6]];
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
await Promise.all(L.map(async ([n, t, w, h, v, i]) => {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' })).newPage(); await p.goto('file://' + R + 'web/index.html'); await p.waitForFunction(() => window.__RS);
  await p.evaluate(([t, v]) => { const S = __RS.S; S.daily.last = 'x'; S.tut = 0; S.veh = v; S.owned[v] = 1; S.cos.tinta = t; S.ownedCos[t] = 1; UIo(); function UIo() { __RS.UI.ov('oDaily', 0); } __RS.start(); __RS.autoplay = true; }, [t, v]);
  for (let k = 0; k < 160; k++) { const s = await p.evaluate(() => { const R = __RS; if (R.mode !== 'play') { R.start(); R.autoplay = true; } if (R.G) R.G.p.shield = 1; return R.G ? R.G.p.s : 0; }); if (s > 90 + i * 14) break; await p.waitForTimeout(400); }
  await p.evaluate(() => { document.getElementById('hud').hidden = true; document.getElementById('toasts').innerHTML = ''; __RS.act('pause'); __RS.UI.ov('oPause', 0); }); await p.waitForTimeout(500);
  await p.screenshot({ path: `${tmp}/${n}.png` }); console.log(n);
}));
await b.close();
execFileSync('python3', ['-I', '-c', 'import sys\nfrom PIL import Image\nfor n in sys.argv[3:]:\n  Image.open(f"{sys.argv[1]}/{n}.png").convert("RGB").save(f"{sys.argv[2]}/{n}.webp", quality=72, method=6)', tmp, O, ...L.map(x => x[0])]); fs.rmSync(tmp, { recursive: true });
