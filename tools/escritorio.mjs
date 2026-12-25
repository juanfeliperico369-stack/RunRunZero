// Prepara escritorio/juego/ con las dos ediciones. CANAL=web (gratis, por defecto) o CANAL=pago (tiendas de PC, sin avisos).
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const R = new URL('../', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'), D = R + 'escritorio/juego/';
fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D + 'orbe', { recursive: true });
execFileSync(process.execPath, [R + 'tools/build.mjs'], { stdio: 'inherit', env: { ...process.env, SALIDA: D } });
for (const d of ['', 'orbe/']) for (const f of fs.readdirSync(R + 'web/' + d)) if (/\.(png|webmanifest|txt)$/.test(f) && f !== 'compartir.png') fs.copyFileSync(R + 'web/' + d + f, D + d + f);
const V = /VERSION = '([\d.]+)'/.exec(fs.readFileSync(R + 'src/ui.js', 'utf8'))[1], P = R + 'escritorio/package.json', j = JSON.parse(fs.readFileSync(P, 'utf8'));
if (j.version !== V) { j.version = V; fs.writeFileSync(P, JSON.stringify(j, null, 2) + '\n'); } console.log('escritorio listo', V, process.env.CANAL || 'web');
