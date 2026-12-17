// (2.6) Huellas SHA-256 de la obra para el registro de derechos de autor y para probar autoría y fecha.
// Uso: node tools/huellas.mjs  → escribe docs/legal/HUELLAS.txt
import fs from 'node:fs'; import crypto from 'node:crypto'; import path from 'node:path';
const root = path.resolve(new URL('../', import.meta.url).pathname);
const pick = d => fs.existsSync(path.join(root, d)) ? fs.readdirSync(path.join(root, d), { withFileTypes: true }).flatMap(e => e.isDirectory() ? pick(path.join(d, e.name)) : [path.join(d, e.name)]) : [];
const files = [...pick('src'), ...pick('tools'), 'web/index.html', 'web/orbe/index.html', ...pick('versiones'), 'AVISO-LEGAL.md', 'README.md'].filter(f => fs.existsSync(path.join(root, f)) && !f.includes('.shot')).sort();
const ui = fs.readFileSync(path.join(root, 'src/ui.js'), 'utf8'), ver = (ui.match(/VERSION = '([\d.]+)'/) || [])[1];
const lines = files.map(f => crypto.createHash('sha256').update(fs.readFileSync(path.join(root, f))).digest('hex') + '  ' + f);
const total = crypto.createHash('sha256').update(lines.join('\n')).digest('hex');
const txt = `Run Scooter · huellas SHA-256 de la obra\nVersión ${ver} · generado ${new Date().toISOString().slice(0, 10)}\nTitular: el autor, cuenta de GitHub juanfeliperico369-stack (ver AVISO-LEGAL.md)\nHuella del conjunto (sha256 de esta lista): ${total}\n\n${lines.join('\n')}\n`;
fs.mkdirSync(path.join(root, 'docs/legal'), { recursive: true }); fs.writeFileSync(path.join(root, 'docs/legal/HUELLAS.txt'), txt);
console.log('docs/legal/HUELLAS.txt', files.length, 'archivos · conjunto', total.slice(0, 16));
