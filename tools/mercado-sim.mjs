// Simulación Monte Carlo del mercado de Run Scooter a 24 meses (2.7.0, 19-dic-2026; sigue vigente en la 2.8.0).
// Son ESTIMACIONES con supuestos propios, no promesas. Los rangos salen de las fuentes de
// docs/proyecto/MERCADO-FUTURO-Y-LANZAMIENTO.md § 4 (retención, eCPM, conversión) y se muestrean al azar con semilla fija,
// así que el resultado es siempre el mismo y cualquiera puede repetirlo:  node tools/mercado-sim.mjs [muestras]
const N = +(process.argv[2] || 20000);
let a = 20261219; const rnd = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const U = (lo, hi) => lo + (hi - lo) * rnd();
const logU = (lo, hi) => Math.exp(U(Math.log(lo), Math.log(hi)));
const gauss = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());
// días jugados por jugador según la retención a 30 días (curva de la § 4: 0,5 % → 2,1; 2 % → 4,6; 4 % → 8,4)
const dias = d30 => d30 <= 0.02 ? 2.1 + (d30 - 0.005) / 0.015 * 2.5 : 4.6 + (d30 - 0.02) / 0.02 * 3.8;
const filas = [];
for (let i = 0; i < N; i++) {
  const lanz = rnd() < 0.5 ? 'solo' : 'plan90';                         // lanzamiento sin plan o con el plan de 90 días (§ 6)
  const inst0 = Math.exp(Math.log(lanz === 'plan90' ? 60000 : 15000) + 1.15 * gauss());   // instalaciones orgánicas a 24 meses (lognormal)
  const k = U(0, 0.15);                                                 // factor viral de la postal y el fantasma (cada jugador trae k más)
  const inst = Math.min(3e6, inst0 / (1 - k));
  const d30 = logU(0.005, 0.04), dj = dias(d30) * (1 + U(0, 0.25));    // el fantasma diario puede sumar días de juego
  const arpdau = U(0.0014, 0.0054), conv = logU(0.003, 0.015), gasto = U(2.5, 5);
  const premium = inst * U(0.001, 0.006) * U(3, 5) * 0.75;              // itch.io y Steam, ya sin comisiones
  const anuncios = inst * dj * arpdau, compras = inst * conv * gasto * 0.85;
  filas.push({ lanz, inst, k, d30, dj, arpdau, conv, neto: anuncios + compras + premium, anuncios, compras, premium });
}
const pct = (xs, p) => { const s = xs.slice().sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(p * s.length))]; };
const r = n => Math.round(n).toLocaleString('es-CO');
const resumen = sub => { const v = sub.map(f => f.neto); return { muestras: sub.length, P10: r(pct(v, 0.1)), P50: r(pct(v, 0.5)), P90: r(pct(v, 0.9)), probSuperar5000USD: (sub.filter(f => f.neto > 5000).length / sub.length * 100).toFixed(1) + ' %', instalacionesP50: r(pct(sub.map(f => f.inst), 0.5)) }; };
// sensibilidad: correlación de rangos (Spearman) entre cada supuesto y el ingreso neto
const rango = xs => { const idx = xs.map((x, i) => [x, i]).sort((p, q) => p[0] - q[0]), o = new Array(xs.length); idx.forEach((p, j) => { o[p[1]] = j; }); return o; };
const spearman = (xs, ys) => { const rx = rango(xs), ry = rango(ys), n = xs.length, m = (n - 1) / 2; let sxy = 0, sxx = 0, syy = 0; for (let i = 0; i < n; i++) { const dx = rx[i] - m, dy = ry[i] - m; sxy += dx * dy; sxx += dx * dx; syy += dy * dy; } return +(sxy / Math.sqrt(sxx * syy)).toFixed(2); };
const neto = filas.map(f => f.neto);
console.log(JSON.stringify({
  supuestos: 'USD netos acumulados a 24 meses; sin impuestos, costos, patrocinios ni convocatorias',
  todo: resumen(filas),
  sinPlan: resumen(filas.filter(f => f.lanz === 'solo')),
  conPlan90dias: resumen(filas.filter(f => f.lanz === 'plan90')),
  sensibilidad: { instalaciones: spearman(filas.map(f => f.inst), neto), retencionD30: spearman(filas.map(f => f.d30), neto), conversion: spearman(filas.map(f => f.conv), neto), arpdauAnuncios: spearman(filas.map(f => f.arpdau), neto), viralidadPostal: spearman(filas.map(f => f.k), neto) },
  mezclaP50: { anuncios: r(pct(filas.map(f => f.anuncios), 0.5)), compras: r(pct(filas.map(f => f.compras), 0.5)), premium: r(pct(filas.map(f => f.premium), 0.5)) }
}, null, 1));
