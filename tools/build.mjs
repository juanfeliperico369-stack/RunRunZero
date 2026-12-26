// Construye las dos ediciones, cada una en un solo archivo, desde src/:
//   web/index.html       → Edición Original (la idea del autor tal como la dirigió)
//   web/orbe/index.html  → Edición Orbe (mismo juego + pedidos con destino, mapa y guardado aparte)
// (2.6, seguridad) cada página lleva una política CSP con la huella sha256 de su único script:
// nada de fuera puede cargarse ni ejecutarse.
import fs from 'node:fs'; import crypto from 'node:crypto'; import { execSync } from 'node:child_process';
import { cargaIdiomas } from './idiomas.mjs';
const root = new URL('../', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'), src = root + 'src/', out = process.env.SALIDA || root + 'web/';
const URL_PUB = process.env.PUB_URL || 'https://juanfeliperico369-stack.github.io/RunRunZero/';
const order = ['sonido-guardian', 'engine', 'data', 'story', 'campana', 'game', 'models', 'models2', 'esculpe', 'render', 'atavio', 'audio', 'musica', 'i18n', 'trazo', 'ui', 'comic', 'tienda', 'tablero', 'pantalla', 'main'];
const CANAL = process.env.CANAL || 'web'; if (!['web', 'movil', 'pago'].includes(CANAL)) throw new Error('CANAL: web, movil o pago');   /* (3.0) movil = Play Store e iOS · pago = tiendas de PC */
let js = "(()=>{'use strict';\n" + order.map(f => `/* ---- ${f}.js ---- */\n` + fs.readFileSync(src + f + '.js', 'utf8')).join('\n') + '\n})();';
js = js.replace("const CANAL = 'web';", () => `const CANAL = '${CANAL}';`).replace(/\/\*NEGOCIO\*\/[\s\S]*?\/\*FIN\*\//, () => { const N = JSON.parse(fs.readFileSync(root + 'negocio.json', 'utf8')); delete N._; return JSON.stringify(N); }).replace(/\/\*IDIOMAS\*\/[\s\S]*?\/\*FIN\*\//, () => JSON.stringify(cargaIdiomas(src + 'idiomas/')));
const tmp = root + `tools/.bundle.${process.pid}.js`; fs.writeFileSync(tmp, js);
try { execSync('node --check ' + tmp, { stdio: 'inherit' }); } finally { fs.unlinkSync(tmp); }
const base = fs.readFileSync(src + 'index.html', 'utf8').replace('/*FONTS*/', () => fs.readFileSync(src + 'fonts.css', 'utf8')).replace('/*CSS*/', () => fs.readFileSync(src + 'style.css', 'utf8'));
const once = (s, a, b) => { const n = s.split(a).length - 1; if (n !== 1) throw new Error(`build: «${a.slice(0, 60)}» aparece ${n} veces`); return s.replace(a, () => b); };
const csp = code => `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'sha256-${crypto.createHash('sha256').update(code, 'utf8').digest('base64')}'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src data:; connect-src 'self'; media-src 'self' data: blob:; worker-src 'self' blob:; manifest-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'">`;
const ED = {
  original: { dir: out, url: URL_PUB, js, rep: [['<!--ORBE-MAPA-->\n', '']] },
  orbe: {
    dir: out + 'orbe/', url: URL_PUB + 'orbe/', js: once(js, "EDICION = 'original'", "EDICION = 'orbe'"), rep: [
      ['<html lang="es">', '<html lang="es" class="orbe">'],
      ['<title>Run Scooter</title>', '<title>Run Scooter · Orbe</title>'],
      ['<meta name="theme-color" content="#0e6378">', '<meta name="theme-color" content="#2a1a5e">'],
      ['<meta name="application-name" content="Run Scooter">', '<meta name="application-name" content="Run Scooter Orbe">'],
      ['<meta name="apple-mobile-web-app-title" content="Run Scooter">', '<meta name="apple-mobile-web-app-title" content="Run Orbe">'],
      ['<meta property="og:title" content="Run Scooter · la ciclovía sin fin">', '<meta property="og:title" content="Run Scooter · Edición Orbe">'],
      ['<p class="kick">¡Reparte las nuevas nuevas!</p>', '<p class="kick">Edición Orbe · ¡pedidos con destino!</p>'],
      ['<!--ORBE-MAPA-->', '<button class="btn free" data-act="mapa">🗺️ Mapa de Orbe</button>']]
  }
};
for (const [name, E] of Object.entries(ED)) {
  let html = base; for (const [a, b] of E.rep) html = once(html, a, b);
  html = once(html, '/*JS*/', E.js).replaceAll('%URL%', E.url);
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]; if (scripts.length !== 1) throw new Error('build: se esperaba un solo <script>');
  html = once(html, '<!--CSP-->', csp(scripts[0][1]));
  fs.mkdirSync(E.dir, { recursive: true }); fs.writeFileSync(E.dir + 'index.html', html); fs.copyFileSync(root + 'docs/legal/OFL-Alegreya-Sans.txt', E.dir + 'letra-OFL.txt');   /* la licencia de la letra viaja con cada copia */
  console.log(name.padEnd(9), E.dir.replace(root, '') + 'index.html', (html.length / 1024).toFixed(1) + ' KB');
}
