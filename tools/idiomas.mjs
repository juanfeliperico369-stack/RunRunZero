// Idiomas: src/idiomas/es.txt es el maestro (una frase por línea); cada idioma lleva las mismas líneas, en el mismo orden.
// `node tools/idiomas.mjs` comprueba que no falte ninguna línea y que los marcadores {0}, {1}, {s} coincidan.
import fs from 'node:fs'; import { fileURLToPath } from 'node:url';
export const LISTA = ['en', 'pt', 'fr', 'de', 'it', 'ru', 'ja', 'zh', 'ko'];
// las líneas «#1», «#2»… son marcas cada 20 frases: sirven para que un corrimiento se note en su bloque
const lee = f => { if (!fs.existsSync(f)) return []; const o = []; for (const x of fs.readFileSync(f, 'utf8').replace(/\n+$/, '').split('\n')) { const m = /^#(\d+)$/.exec(x); if (!m) o.push(x); else if (o.length !== (m[1] - 1) * 20) throw new Error(`idiomas: ${f.split('/').pop()} se corrió antes de #${m[1]} (${o.length} frases)`); } return o; };
export function cargaIdiomas(dir) {
  const k = [], t = Object.fromEntries(LISTA.map(l => [l, []]));
  for (const g of fs.readdirSync(dir).filter(f => /^es(-[a-z]+)?\.txt$/.test(f)).sort()) {   // es.txt, es-historia.txt…
    const m = lee(dir + g), suf = g.slice(2); m.forEach(x => k.push(x));
    for (const l of LISTA) { const v = lee(dir + l + suf); if (v.length && v.length !== m.length) throw new Error(`idiomas: ${l}${suf} tiene ${v.length} líneas y el maestro ${m.length}`); m.forEach((x, i) => t[l].push(v[i] || '')); }
  }
  return { k, t };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const D = cargaIdiomas(new URL('../src/idiomas/', import.meta.url).pathname), marc = s => (s.match(/\{\w\}/g) || []).sort().join(); let mal = 0;
  if (new Set(D.k.map(x => x.toLowerCase())).size !== D.k.length) { const v = new Set(); for (const x of D.k) { if (v.has(x.toLowerCase())) { console.log('repetida:', x); mal++; } v.add(x.toLowerCase()); } }
  for (const l of LISTA) { let f = 0; D.k.forEach((x, i) => { const v = D.t[l][i]; if (!v) f++; else if (marc(v) !== marc(x)) { mal++; console.log(l, 'marcadores', x, '→', v); } }); console.log(l, D.k.length - f, '/', D.k.length); }
  if (mal) process.exit(1);
}
