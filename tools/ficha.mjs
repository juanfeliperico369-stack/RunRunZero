// (3.2) Material de la ficha de Google Play: ocho capturas con titular (1080×1920), imagen de cabecera (1024×500) e ícono (512).
// Uso: node tools/ficha.mjs [original|orbe] [es|en]   →  tienda/<edición>/<idioma>/   (necesita Playwright)
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright'), R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..') + '/';
const ED = process.argv[2] === 'orbe' ? 'orbe' : 'original', L = process.argv[3] === 'en' ? 'en' : 'es', W = R + (ED === 'orbe' ? 'web/orbe/' : 'web/'), O = `${R}tienda/${ED}/${L}/`; fs.mkdirSync(O, { recursive: true });
const T = ED === 'orbe' ? ['#2a1a5e', '#d9a52f', '#f7f1fb'] : ['#0e6378', '#d9a52f', '#f3efe0'], F = fs.readFileSync(R + 'src/fonts.css', 'utf8');
// nombre · titular es · titular en · fondo · letra · cómo llegar: [tinta, vehículo, metros] o pantalla
const H = [
  ['1-calle', 'La revista salió en blanco', 'The magazine came out blank', T[0], T[2], { t: 'x1', v: 'scooter', s: 130 }],
  ['2-tablero', 'Sube del puesto 101 al primero', 'Climb from 101st to first', T[1], '#15130f', { a: 'sNiv' }],
  ['3-historia', 'Una historia contada en viñetas', 'A story told in comic panels', '#c0191c', '#fff', { c: 0 }],
  ['4-noir', 'Cada temporada, otra tinta', 'Every season, a new ink', '#15130f', T[2], { t: 'x5', v: 'skate', s: 210 }],
  ['5-garaje', 'De los tenis al jetpack', 'From sneakers to jetpack', T[1], '#15130f', { a: 'sGarage', v: 'scooter' }],
  ['6-rival', 'Diez rivales por superar', 'Ten rivals to beat', T[0], T[2], { n: 10 }],
  ['7-pixel', 'Hasta en píxel', 'Even in pixel art', '#1b4459', T[2], { t: 'x11', v: 'bike', s: 170 }],
  ['8-portada', 'Sin internet y en diez idiomas', 'Offline, in ten languages', '#c0191c', '#fff', { a: 'sCover' }]];
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const limpia = p => p.evaluate(() => { document.getElementById('toasts').innerHTML = ''; });
async function lamina([n, es, en, f, c, q]) {
  const x = await b.newContext({ viewport: { width: 360, height: 560 }, deviceScaleFactor: 2.5, locale: L === 'en' ? 'en-US' : 'es-CO', serviceWorkers: 'block' }), p = await x.newPage();
  await p.goto('file://' + W + 'index.html'); await p.waitForFunction(() => window.__RS && __RS.R.tris > 0);
  await p.evaluate(([l, q]) => { const S = __RS.S; S.set.full = 0; S.daily.last = 'x'; S.tut = 0; __RS.act('lang', l); if (q.v) { S.owned[q.v] = 1; S.veh = q.v; } if (q.t) { S.cos.tinta = q.t; S.ownedCos[q.t] = 1; } __RS.UI.ov('oDaily', 0); }, [L, q]);
  if (q.s) {
    await p.evaluate(() => { __RS.start(); __RS.autoplay = true; });
    for (let k = 0; k < 170; k++) { const s = await p.evaluate(() => { const R = __RS; if (R.mode === 'menu' || R.mode === 'over') { R.start(); R.autoplay = true; } if (R.G) R.G.p.shield = 1; return R.G ? R.G.p.s : 0; }); if (s > q.s) break; await p.waitForTimeout(350); }
    await p.evaluate(() => { __RS.act('pause'); __RS.UI.ov('oPause', 0); });
  } else { await p.waitForTimeout(2500); await p.evaluate(q => { const U = __RS.UI; if (q.a) __RS.act('go', q.a); else if (q.n) U.pre(q.n); else U.comic(q.c, false, () => {}); }, q); }
  await p.waitForTimeout(q.s ? 500 : 1800); await limpia(p); const im = (await p.screenshot()).toString('base64'); await x.close();
  const g = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await g.setContent(`<style>${F}*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;background:${f};color:${c};font:400 104px/.98 Titulos;display:flex;flex-direction:column;align-items:center;overflow:hidden}h1{font:inherit;height:380px;width:940px;display:flex;align-items:center;justify-content:center;text-align:center;text-wrap:balance}img{width:940px;border:9px solid #15130f;outline:7px solid ${T[2]};transform:rotate(-.6deg)}</style><h1>${L === 'en' ? en : es}</h1><img src="data:image/png;base64,${im}">`);
  await g.evaluate(() => document.fonts.ready); await g.waitForTimeout(150); await g.screenshot({ path: `${O}${n}.jpg`, type: 'jpeg', quality: 90 }); await g.close(); console.log(n);
}
for (let i = 0; i < H.length; i += 4) await Promise.all(H.slice(i, i + 4).map(lamina));
const g = await b.newPage({ viewport: { width: 1024, height: 500 } }), ciu = fs.readFileSync(R + 'web/oficial/ciudad.webp').toString('base64');
await g.setContent(`<style>${F}*{margin:0;box-sizing:border-box}body{width:1024px;height:500px;overflow:hidden;background:#15130f url(data:image/webp;base64,${ciu}) 50% 62%/cover;font:400 168px/.84 Titulos;color:${T[2]}}h1{font:inherit;position:absolute;left:60px;top:70px;text-shadow:7px 7px 0 ${ED === 'orbe' ? '#d4157f' : '#c0191c'}}p{position:absolute;left:60px;top:388px;background:#d9a52f;color:#15130f;border:5px solid #15130f;font:700 30px/1.1 Cuerpo;padding:12px 18px}</style><h1>Run<br>Scooter</h1><p>${L === 'en' ? 'The words rolled away. Go get them.' : 'Las palabras se fueron a rodar. Ve por ellas.'}</p>`);
await g.evaluate(() => document.fonts.ready); await g.waitForTimeout(200); await g.screenshot({ path: O + 'cabecera-1024x500.jpg', type: 'jpeg', quality: 92 });
await b.close(); fs.copyFileSync(W + 'icon-512.png', `${R}tienda/${ED}/icono-512.png`); console.log('ficha', ED, L);
