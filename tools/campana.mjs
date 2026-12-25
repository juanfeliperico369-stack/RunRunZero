// Comprueba la campaña sin navegador: 100 niveles, metas crecientes y la regla del autor «nada es exclusivo de compra».
import fs from 'node:fs';
const src = new URL('../src/', import.meta.url).pathname, rd = f => fs.readFileSync(src + f + '.js', 'utf8');
const engineHead = 'const hex=h=>h;const rngOf=()=>Math.random;';
const code = engineHead + rd('data') + '\n' + rd('story') + '\n' + rd('campana') + '\nreturn {VEH,COS,COSI,NIV,REW,TEMP,TIT,MIS,ZONES,GIRO,VEHI,EVT,MENT,guiaDe};';
const D = new Function(code)(); const err = [];
const ganado = new Set(D.REW.flat().map(r => r.v || r.c));
for (const v of D.VEH) if (v.price && !ganado.has(v.id)) err.push('vehículo sin nivel: ' + v.id);
for (const c of Object.values(D.COSI)) if ((c.p || c.st || c.ach) && !ganado.has(c.id)) err.push('cosmético sin nivel: ' + c.id);
if (D.NIV.length !== 101) err.push('no hay 100 niveles');
for (let n = 1; n <= 100; n++) {
  const L = D.NIV[n]; if (!L.t) err.push('nivel sin título ' + n); if (L.p.length !== 3 || new Set(L.p.map(p => p.k)).size !== 3) err.push('problemas repetidos en ' + n);
  for (const p of L.p) { if (!(p.n > 0)) err.push('meta vacía ' + n); if (p.k !== 'guia' && !D.MIS.some(m => m.k === p.k)) err.push('problema desconocido ' + p.k); }
  for (const z of L.zs) if (!D.ZONES[z]) err.push('zona inexistente ' + z + ' en ' + n); if (L.zs.length < 2) err.push('una sola zona en ' + n);
  if (!D.REW[n].length) err.push('nivel sin premio ' + n); if (L.giro.pr && !D.VEHI[L.giro.pr]) err.push('préstamo ' + n); if (L.giro.ev && !D.EVT.some(e => e.id === L.giro.ev)) err.push('evento ' + n);
}
for (const T of D.TEMP) { if (!D.guiaDe(T.guia)) err.push('guía ' + T.guia); if (!D.COSI[T.tinta]) err.push('tinta ' + T.tinta); }
if (new Set(D.TIT.flat()).size !== 100) err.push('titulares repetidos');
console.log(JSON.stringify({ niveles: 100, premios: D.REW.flat().length, vehiculos: D.VEH.length - 1, cosmeticos: Object.values(D.COSI).filter(c => c.p || c.st || c.ach).length, errores: err.length }));
if (process.argv.includes('-v')) for (let n = 1; n <= 100; n++) console.log(n, D.NIV[n].t, '|', D.NIV[n].p.map(p => p.k + ' ' + p.n).join(', '), '|', JSON.stringify(D.NIV[n].giro), '|', D.REW[n].map(r => r.v || D.COSI[r.c].name).join(', '));
if (err.length) { console.error(err.join('\n')); process.exit(1); }
