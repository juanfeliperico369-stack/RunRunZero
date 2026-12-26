// Simulación propia de la auditoría (no es definitiva). Semilla fija: node simulacion.mjs
// Cambie REAL cuando tenga datos de la prueba cerrada; lo que esté en null usa el supuesto.
const REAL = { instalacionesMes: null, nivelesPorInstalacion: null, pctCompra: null };
const N = 40000, TRM = 3400; // TRM aproximada de dic-2026 (entre 3.400 y 3.530 pesos)
let a = 20261226; const rnd = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const U = (l, h) => l + (h - l) * rnd(), LU = (l, h) => Math.exp(U(Math.log(l), Math.log(h)));
const G = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd()), LN = (m, s) => m * Math.exp(s * G());
// Supuestos propios (estimo): medianas a 24 meses
const SUERTE = { mala: { inst: 500, pc: 30 }, probable: { inst: 3000, pc: 120 }, buena: { inst: 20000, pc: 800 } };
const CURVA = { 12: 0.65, 24: 1.0, 36: 1.2 }; // parte de lo de 24 meses que ya llegó
const MODELOS = {
  'A0 · tal como está hoy (cobros y anuncios sin conectar), solo Play y web': { avisos: 0, compra: 0, apoyo: 0, steam: 0, apple: 0, epic: 0, horasMes: 8 },
  'A1 · plan actual del autor (avisos, compras, Steam, Epic, iPhone)': { avisos: 1, compra: 1, apoyo: 1, steam: 1, apple: 1, epic: 1, horasMes: 20 },
  'B · gratis sin red de anuncios, un solo «apoyo» en Play (recomendado)': { avisos: 0, compra: 0, apoyo: 2, steam: 0, apple: 0, epic: 0, horasMes: 8 },
  'C · de pago en Steam (3 USD) y Play/web gratis sin anuncios': { avisos: 0, compra: 0, apoyo: 1, steam: 1, apple: 0, epic: 0, horasMes: 14 },
};
function una(m, s, meses) {
  const k = CURVA[meses];
  const inst = REAL.instalacionesMes != null ? REAL.instalacionesMes * 24 * k : LN(s.inst, 1.0) * k;
  const niv = REAL.nivelesPorInstalacion ?? LU(1.5, 8);          // niveles terminados por instalación
  const avisos = m.avisos * inst * niv * U(0.7, 0.95) * LU(0.8, 6) / 1000;
  const compra = m.compra * inst * (REAL.pctCompra ?? LU(0.001, 0.01)) * 3 * 0.85;
  const apoyo = inst * LU(0.0003, 0.003) * 1.5 * 0.85 * m.apoyo;
  const copias = m.steam * LN(s.pc, 1.2) * k * (m.avisos ? U(0.5, 0.9) : 1); // la descarga gratis de al lado quita ventas
  const precio = 3 * U(0.6, 0.8);                                 // rebajas y precios regionales
  const brutoSteam = copias * precio, retEEUU = brutoSteam * 0.7 * U(0.25, 0.45) * 0.30; // sin tratado Colombia-EE. UU.
  const steam = brutoSteam * 0.70 - retEEUU;
  const epic = m.epic * brutoSteam * U(0, 0.1);
  const años = meses / 12;
  const costos = 25 + m.apple * 99 * años + m.epic * 100 + m.steam * (brutoSteam >= 1000 ? 0 : 100) + (m.avisos ? 12 * años : 0);
  const entra = (avisos + compra + apoyo + steam + epic) * (1 - U(0.02, 0.05)); // cambio y banco
  const horas = 60 + m.horasMes * meses;
  return { antes: entra - costos, horas };
}
const q = (v, p) => v.sort((x, y) => x - y)[Math.floor(p * (v.length - 1))];
const out = [];
for (const [nom, m] of Object.entries(MODELOS)) for (const [sn, s] of Object.entries(SUERTE)) for (const meses of [12, 24, 36]) {
  const f = Array.from({ length: N }, () => una(m, s, meses)), v = f.map(x => x.antes), med = q([...v], 0.5), h = f[0].horas;
  out.push({ modelo: nom, suerte: sn, meses, p10: Math.round(q([...v], 0.1)), p50: Math.round(med), p90: Math.round(q([...v], 0.9)),
    pierde: Math.round(100 * v.filter(x => x < 0).length / N), horas: h, usdHora: +(med / h).toFixed(2),
    renta19: Math.round(med > 0 ? med * 0.81 : med), renta28: Math.round(med > 0 ? med * 0.72 : med), p50COP: Math.round(med * TRM / 1000) * 1000 });
}
console.table(out.map(({ modelo, ...r }) => ({ m: modelo.slice(0, 2), ...r })));
import('node:fs').then(fs => fs.writeFileSync(new URL('simulacion.json', import.meta.url), JSON.stringify(out, null, 1)));
