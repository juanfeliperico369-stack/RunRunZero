// Construye el juego en un solo archivo, desde src/: web/index.html
// (3.3) un solo juego. web/orbe/ solo lleva al juego, para que los enlaces viejos sigan sirviendo.
// (2.6, seguridad) la página lleva una política CSP con la huella sha256 de su único script:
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
let html = once(base, '/*JS*/', js).replaceAll('%URL%', URL_PUB);
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]; if (scripts.length !== 1) throw new Error('build: se esperaba un solo <script>');
html = once(html, '<!--CSP-->', csp(scripts[0][1]));
fs.mkdirSync(out, { recursive: true }); fs.writeFileSync(out + 'index.html', html); fs.copyFileSync(root + 'docs/legal/OFL-Alegreya-Sans.txt', out + 'letra-OFL.txt');   /* la licencia de la letra viaja con cada copia */
console.log(out.replace(root, '') + 'index.html', (html.length / 1024).toFixed(1) + ' KB');
if (CANAL === 'web' && !process.env.SALIDA) {
  const va = "location.replace('../' + location.search + location.hash)", h = crypto.createHash('sha256').update(va, 'utf8').digest('base64'); fs.mkdirSync(out + 'orbe', { recursive: true });
  fs.writeFileSync(out + 'orbe/index.html', `<!DOCTYPE html>\n<html lang="es"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'sha256-${h}'; base-uri 'none'; form-action 'none'"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Run Scooter</title><link rel="canonical" href="${URL_PUB}"><meta http-equiv="refresh" content="1;url=../"></head><body><p><a href="../">Run Scooter</a></p><script>${va}</script></body></html>\n`);
  fs.writeFileSync(out + 'orbe/sw.js', `/* (3.3) la antigua Edición Orbe se juntó con Run Scooter: esto borra su copia sin conexión y se retira. La partida no se toca. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('run-scooter-orbe-v')).map(k => caches.delete(k)))).then(() => self.registration.unregister()).then(() => self.clients.matchAll({ type: 'window' })).then(cs => cs.forEach(c => c.navigate(c.url).catch(() => {})))));
`);
}
