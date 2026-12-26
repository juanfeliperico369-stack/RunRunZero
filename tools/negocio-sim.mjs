// (3.0) Simulación Monte Carlo del negocio tal como lo definió el autor: gratis en celular con UN aviso por nivel, «Todo abierto» a US$3,
// una llave a US$0.49, propinas, y US$3 en las tiendas de PC. Son ESTIMACIONES con supuestos propios, no promesas.
// Los rangos y sus fuentes están en docs/NEGOCIO-3.0.md. Semilla fija: cualquiera la repite con  node tools/negocio-sim.mjs [muestras]
const N = +(process.argv[2] || 40000);
let a = 20261225; const rnd = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const U = (l, h) => l + (h - l) * rnd(), LU = (l, h) => Math.exp(U(Math.log(l), Math.log(h))), G = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(6.283185 * rnd()), LN = (med, s) => med * Math.exp(s * G());
const FIJOS = 25 + 99 * 2 + 100 + 100 + 12 * 2;   // Play una vez, Apple dos años, Steam, Epic y dominio dos años (Microsoft y Amazon: por confirmar)
const ESC = { 'sin plan': [3000, 80, 4000], 'comunidad pequeña': [8000, 150, 10000], 'con plan': [25000, 500, 25000] };   // medianas a 24 meses: instalaciones en celular, copias de PC, visitantes web
function corre(k) {
  const [mi, mp, mw] = ESC[k], f = [];
  for (let i = 0; i < N; i++) {
    const inst = Math.min(5e6, LN(mi, 1.3)), niv = LU(3, 15), ecpm = LU(0.8, 6), com = 0.85;            // niveles que termina en promedio quien instala; pago por mil avisos, mezcla sobre todo latinoamericana
    const avisos = inst * niv * 0.9 * ecpm / 1000, todo = inst * LU(0.002, 0.012) * 3 * com * U(0.75, 1), llave = inst * LU(0.002, 0.01) * U(1, 2) * 0.49 * com, propina = inst * LU(0.0001, 0.001) * 2 * com;
    const pc = LN(mp, 1.2) * U(0.5, 0.9), steam = pc * 3 * U(0.6, 0.75) * 0.7, otras = pc * U(0.05, 0.3) * 3 * U(0.6, 0.75) * 0.85;   // 0,5 a 0,9: lo que se pierde por tener la descarga gratis al lado
    const web = LN(mw, 1.2) * LU(0.0001, 0.001) * 4 * 0.93;
    f.push({ inst, niv, ecpm, avisos, compras: todo + llave + propina, pc: steam + otras, web, neto: avisos + todo + llave + propina + steam + otras + web });
  } return f;
}
const q = (xs, p) => { const s = xs.slice().sort((x, y) => x - y); return s[Math.floor(p * (s.length - 1))]; }, r = n => Math.round(n);
const o = {}; for (const k in ESC) { const f = corre(k), g = c => f.map(x => x[c]); o[k] = { netoUSD: { P10: r(q(g('neto'), 0.1)), P50: r(q(g('neto'), 0.5)), P90: r(q(g('neto'), 0.9)) }, P50: { instalaciones: r(q(g('inst'), 0.5)), avisos: r(q(g('avisos'), 0.5)), compras: r(q(g('compras'), 0.5)), pc: r(q(g('pc'), 0.5)), web: r(q(g('web'), 0.5)) }, cubreFijos: r(f.filter(x => x.neto > FIJOS).length / N * 100) + ' %', masDe5000: r(f.filter(x => x.neto > 5000).length / N * 100) + ' %' }; }
const porJugador = { avisosQuienJuega7Niveles: +(7 * 0.9 * 2.2 / 1000).toFixed(3), avisosQuienTerminaLos100: +(100 * 0.9 * 2.2 / 1000).toFixed(2), unaCompraDe3: 2.55, unaCopiaSteam: 2.1 };
console.log(JSON.stringify({ nota: 'USD acumulados a 24 meses, después de comisiones y antes de impuestos', costosFijos: FIJOS, ...o, porJugador }, null, 1));
