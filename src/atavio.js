/* ===== (3.0) ATAVÍO · formas nuevas del personaje, mascotas y estelas ===== */
{
  const rider0 = MOD.rider, pet0 = MOD.pet, tail0 = MOD.petTail, trail0 = RN.trail, W = hex('#f3efe0'), N = hex('#111418'), OR = hex('#ffc23a');
  const CASCO = {
    barco(t, c) { t.tri([-0.3, 1.02, 0], [0.3, 1.02, 0], [0, 1.36, 0], c); for (const z of [-0.13, 0.13]) { t.quad([-0.34, 1.12, 0], [-0.18, 0.96, z], [0.18, 0.96, z], [0.34, 1.12, 0], c); } t.box(0, 1.03, -0.12, 0.2, 0.02, 0.01, N); },
    cresta(t) { for (let i = 0; i < 6; i++) { const a = -0.5 + i * 0.42; t.at(0, 0.88 + Math.cos(a) * 0.17, -Math.sin(-a) * 0.17, 0, a, 0, 1, 1, 1, q => q.cyl(0, 0, 0, 0.055, 0.24, 4, i % 2 ? hex('#ff2fb3') : hex('#2dffb3'), 0.4, 0)); } },
    buzon(t, c) { t.box(0, 1.16, 0, 0.3, 0.24, 0.26, c); t.hemi(0, 1.27, 0, 0.17, 8, 2, c); t.box(0, 1.2, -0.135, 0.2, 0.04, 0.01, N); t.box(0.17, 1.24, 0.02, 0.03, 0.18, 0.03, OR); },
    orejas(t, c) { for (const x of [-0.11, 0.11]) { t.at(x, 1.0, -0.02, 0, 0, -x * 1.6, 1, 1, 1, q => { q.cyl(0, 0, 0, 0.075, 0.17, 4, c, 0, 0); q.cyl(0, 0.01, -0.03, 0.04, 0.11, 4, hex('#f4a6c0'), 0, 0); }); } },
    pina(t) { const g = hex('#2e8b3a'); t.ico(0, 1.12, 0, 0.17, hex('#e0a82e'), 0, 1.15); for (let i = 0; i < 6; i++) t.at(0, 1.26, 0, i * 1.05, 0.45, 0, 1, 1, 1, q => q.cyl(0, 0, 0, 0.04, 0.24, 3, g, 0, 0)); },
    helice(t) { t.cyl(0, 1.03, 0, 0.02, 0.14, 5, N); for (let i = 0; i < 3; i++) t.at(0, 1.17, 0, i * 2.094, 0, 0.18, 1, 1, 1, q => q.box(0.15, 0, 0, 0.3, 0.02, 0.07, [hex('#c0191c'), OR, hex('#39c8ff')][i])); },
    ala(t, c) { t.cyl(0, 0.95, 0, 0.34, 0.025, 12, c); t.cyl(0, 0.97, 0, 0.17, 0.17, 10, c, 0, 0.14); t.cyl(0, 0.98, 0, 0.175, 0.04, 10, hex('#c0191c'), 0, 0.17, false); },
    astro(t) { t.hemi(0, 0.86, 0, 0.27, 10, 3, W); t.box(0, 0.76, 0.1, 0.4, 0.16, 0.24, W); t.box(0, 0.86, -0.22, 0.32, 0.14, 0.06, hex('#ffc23a'), 0.5); t.box(0.24, 0.92, 0, 0.05, 0.12, 0.12, hex('#c0191c')); },
    cuernos(t, c) { for (const x of [-1, 1]) t.at(x * 0.13, 0.99, 0, 0, 0, -x * 0.55, 1, 1, 1, q => { q.cyl(0, 0, 0, 0.05, 0.16, 5, c, 0, 0.035); q.at(0, 0.16, 0, 0, 0, x * 0.6, 1, 1, 1, r => r.cyl(0, 0, 0, 0.035, 0.18, 5, hex('#8a8f96'), 0, 0)); }); },
    corona(t, c) { t.cyl(0, 1.0, 0, 0.17, 0.09, 10, c, 0.6, 0.18); for (let i = 0; i < 6; i++) { const a = i * 1.047; t.cyl(Math.cos(a) * 0.165, 1.09, Math.sin(a) * 0.165, 0.045, 0.13, 4, c, 0.6, 0); t.ico(Math.cos(a) * 0.165, 1.235, Math.sin(a) * 0.165, 0.022, i % 2 ? hex('#ff2fb3') : hex('#39c8ff'), 1); } }
  };
  const CARA = {
    gafas(t, c) { for (const x of [-0.065, 0.065]) t.box(x, 0.84, -0.17, 0.095, 0.06, 0.02, c); t.box(0, 0.85, -0.17, 0.05, 0.015, 0.02, c); },
    bufanda(t, c) { t.cyl(0, 0.62, 0, 0.17, 0.1, 9, c, 0, 0.16); t.box(0.1, 0.5, 0.31, 0.1, 0.34, 0.04, c); t.box(0.1, 0.36, 0.33, 0.1, 0.05, 0.02, W); },
    antifaz(t, c) { t.box(0, 0.845, -0.158, 0.3, 0.09, 0.03, c); for (const x of [-0.055, 0.055]) t.box(x, 0.845, -0.178, 0.045, 0.035, 0.01, W, 0.6); },
    bigote(t, c) { for (const x of [-1, 1]) t.at(x * 0.05, 0.775, -0.168, 0, 0, x * 0.3, 1, 1, 1, q => q.box(0, 0, 0, 0.12, 0.04, 0.03, c)); },
    aviador(t, c) { t.cyl(0, 0.9, 0, 0.196, 0.035, 10, hex('#4a2e12'), 0, 0.196, false); for (const x of [-0.07, 0.07]) { t.box(x, 0.95, -0.19, 0.11, 0.08, 0.03, c); t.box(x, 0.95, -0.21, 0.075, 0.05, 0.01, hex('#9ee8ff'), 0.5); } },
    pico(t, c) { t.box(0, 0.785, -0.22, 0.15, 0.03, 0.16, c); t.box(0, 0.755, -0.2, 0.13, 0.025, 0.12, hex('#c95a10')); },
    neon(t, c) { t.box(0, 0.845, -0.165, 0.29, 0.05, 0.03, c, 1); }
  };
  const ESPALDA = {
    caja(t, c) { t.box(0, 0.5, 0.36, 0.5, 0.48, 0.42, c); t.box(0, 0.75, 0.36, 0.52, 0.04, 0.44, N); t.box(0, 0.5, 0.575, 0.3, 0.12, 0.01, W, 0.5); },
    bandera(t, c) { t.box(0.12, 0.95, 0.3, 0.025, 1.3, 0.025, N); t.quad([0.12, 1.58, 0.3], [0.12, 1.22, 0.3], [0.12, 1.26, 0.86], [0.12, 1.54, 0.82], c, 0.2); t.ico(0.125, 1.4, 0.55, 0.075, OR, 0.6); },
    capa(t, c) { t.quad([-0.2, 0.6, 0.15], [0.2, 0.6, 0.15], [0.36, -0.1, 0.62], [-0.36, -0.1, 0.62], c); t.quad([-0.36, -0.1, 0.62], [0.36, -0.1, 0.62], [0.42, -0.26, 0.86], [-0.42, -0.26, 0.86], hex('#8e1013')); },
    parlante(t, c) { t.box(0, 0.56, 0.36, 0.44, 0.62, 0.26, c); for (const [y, r] of [[0.7, 0.09], [0.45, 0.14]]) t.at(0, y, 0.49, 0, Math.PI / 2, 0, 1, 1, 1, q => { q.cyl(0, 0, 0, r, 0.03, 10, hex('#5c6068')); q.cyl(0, 0.03, 0, r * 0.45, 0.02, 8, hex('#ff2fb3'), 1); }); },
    girasol(t, c) { t.box(0, 0.75, 0.32, 0.04, 0.8, 0.04, hex('#2e8b3a')); t.at(0, 1.2, 0.34, 0, 1.25, 0, 1, 1, 1, q => { for (let i = 0; i < 10; i++) q.at(0, 0, 0, i * 0.628, 0, 0, 1, 1, 1, r => r.box(0.24, 0, 0, 0.2, 0.03, 0.11, c, 0.3)); q.cyl(0, -0.02, 0, 0.17, 0.07, 10, hex('#4a2e12')); }); },
    alas(t, c) { for (const x of [-1, 1]) for (let i = 0; i < 4; i++) t.at(x * 0.1, 0.58 - i * 0.07, 0.3, 0, 0, x * (0.75 - i * 0.32), 1, 1, 1, q => q.box(x * (0.36 - i * 0.04), 0, i * 0.02, 0.62 - i * 0.09, 0.13, 0.02, i % 2 ? hex('#dcd6bf') : c, 0.15)); },
    cohete(t, c) { t.cyl(0, 0.2, 0.42, 0.15, 0.7, 9, c); t.cyl(0, 0.9, 0.42, 0.15, 0.28, 9, hex('#c0191c'), 0, 0); t.cyl(0, 0.1, 0.42, 0.11, 0.1, 8, N, 0, 0.08); for (const a of [0.4, 2.5, 4.6]) t.at(0, 0.26, 0.42, a, 0, 0, 1, 1, 1, q => q.box(0.2, 0, 0, 0.14, 0.2, 0.025, hex('#39c8ff'))); t.cyl(0, -0.08, 0.42, 0.02, 0.18, 6, OR, 1, 0.08); }
  };
  MOD.rider = function (cos) {
    const r = rider0.call(this, cos), h = hex(cos.helmet);
    if (cos.hs && CASCO[cos.hs]) CASCO[cos.hs](r.t, h); if (cos.fs && CARA[cos.fs]) CARA[cos.fs](r.t, hex(cos.fc || '#111418')); if (cos.bs && ESPALDA[cos.bs]) ESPALDA[cos.bs](r.t, hex(cos.bc || '#0e6378')); return r;
  };
  MOD.pet = function (k, col) {
    if (!/^m[4-7]$/.test(k)) return pet0.call(this, k, col); const m = new MB(), c = hex(col);
    if (k === 'm4') { m.ico(0, 0.26, 0.02, 0.2, c, 0, 0.85); m.ico(0, 0.52, -0.16, 0.12, c); m.box(0, 0.5, -0.31, 0.1, 0.035, 0.12, hex('#ff8a1e')); m.box(0, 0.64, -0.15, 0.17, 0.05, 0.17, N); m.box(0, 0.71, -0.15, 0.11, 0.1, 0.11, N); for (const x of [-0.07, 0.07]) { m.box(x, 0.55, -0.265, 0.025, 0.03, 0.02, N); m.box(x, 0.06, 0, 0.05, 0.12, 0.05, hex('#ff8a1e')); m.box(x * 2.4, 0.28, 0.05, 0.04, 0.14, 0.24, hex('#dcd6bf')); } }
    else if (k === 'm5') { m.box(0, 0.34, 0, 0.2, 0.2, 0.52, c); m.box(0, 0.5, -0.34, 0.2, 0.18, 0.2, c); m.box(0, 0.46, -0.48, 0.09, 0.08, 0.14, W); m.box(0, 0.47, -0.56, 0.04, 0.04, 0.03, N); for (const x of [-0.08, 0.08]) { m.cyl(x, 0.58, -0.3, 0.05, 0.16, 4, c, 0, 0); m.box(x * 0.7, 0.53, -0.445, 0.028, 0.03, 0.02, N); for (const z of [-0.18, 0.18]) m.box(x, 0.13, z, 0.06, 0.26, 0.06, N); } }
    else if (k === 'm6') { m.hemi(0, 0.2, 0, 0.27, 9, 3, c); m.cyl(0, 0.16, 0, 0.29, 0.05, 9, hex('#c49a2c')); m.ico(0, 0.3, -0.33, 0.09, hex('#8cc152')); for (const x of [-1, 1]) { m.box(x * 0.04, 0.33, -0.41, 0.025, 0.03, 0.02, N); for (const z of [-0.16, 0.18]) m.at(x * 0.2, 0.09, z, 0, 0, Math.PI / 2, 1, 1, 1, q => q.cyl(0, -0.03, 0, 0.09, 0.06, 8, N)); } m.box(0, 0.33, 0.24, 0.05, 0.05, 0.2, hex('#ff5a2a'), 1); }
    else { m.box(0, 0, 0, 0.26, 0.1, 0.26, c); m.ico(0, -0.07, -0.08, 0.07, N); m.box(0, -0.07, -0.15, 0.05, 0.05, 0.02, hex('#ff2a2a'), 1); for (const x of [-1, 1]) for (const z of [-1, 1]) { m.box(x * 0.17, 0.03, z * 0.17, 0.12, 0.03, 0.12, N); m.cyl(x * 0.2, 0.06, z * 0.2, 0.12, 0.012, 8, hex('#9ee8ff'), 0.4); } }
    const n = ESC.masc(k, col); n.lo = m; return n;
  };
  MOD.petTail = function (k, col) {
    if (!/^m[4-7]$/.test(k)) return tail0.call(this, k, col); const m = new MB();
    if (k === 'm5') m.at(0, 0, 0, 0, -0.9, 0, 1, 1, 1, q => { q.box(0, 0.14, 0, 0.13, 0.26, 0.13, hex(col)); q.box(0, 0.32, 0, 0.1, 0.1, 0.1, W); }); else if (k === 'm4') m.box(0, -0.2, -0.02, 0.1, 0.05, 0.12, hex(col)); else m.box(0, -0.22, -0.06, 0.03, 0.03, 0.1, hex(col));
    const n = ESC.mascCola(k, col); n.lo = m; return n;
  };
  const P1 = ['#ff2a2a', '#ff8a1e', '#ffe600', '#2dbd5a', '#39c8ff', '#a42cff'];
  RN.trail = function (g, dt, id) {
    const n = +String(id).slice(1); if (!(n > 4)) return trail0.call(this, g, dt, id);
    const P = g.p; if (!P.alive) return; this.trailT -= dt; if (this.trailT > 0) return; const r = () => Math.random() - 0.5, add = o => { if (this.parts.length < 160) this.parts.push(Object.assign({ x: P.x, y: P.y + 0.3, s: P.s - 0.4, vx: 0, vy: 0, vs: 0, life: 0.6, max: 0.6, col: W, sz: 0.1, gr: 0, sx: 1, sz2: 1 }, o)); };
    if (n === 5) { this.trailT = 0.09; add({ x: P.x + r() * 0.5, y: P.y + 0.9 + r() * 0.4, vx: r() * 2.4, vy: 1.6, vs: -1, life: 1.1, max: 1.1, col: Math.random() < 0.7 ? W : hex('#c9ccd2'), sz: 0.2, gr: 0.12, sx: 1, sz2: 1.35 }); }
    else if (n === 6) { this.trailT = 0.035; add({ x: P.x + r() * 0.4, y: 0.05 + P.y, col: hex('#16161c'), sz: 0.16 + Math.random() * 0.1, life: 1.2, max: 1.2, sx: 1.3, sz2: 2.2 }); if (Math.random() < 0.3) this.emit(2, P.x, P.y + 0.2, P.s - 0.3, hex('#2b2b33'), 3, 0.07, 0.6, 3); }
    else if (n === 7) { this.trailT = 0.08; add({ x: P.x + r() * 0.7, y: P.y + 0.3, vx: r(), vy: 1.4 + Math.random(), life: 1.2, max: 1.2, col: hex(Math.random() < 0.5 ? '#bfeaff' : '#e9d6ff'), sz: 0.09 + Math.random() * 0.09, gr: -0.05 }); }
    else if (n === 8) { this.trailT = 0.06; add({ x: P.x + r() * 0.8, y: P.y + 1 + r() * 0.6, vx: r() * 2, vy: 0.5, life: 1.1, max: 1.1, col: hex(Math.random() < 0.7 ? '#f4a6c0' : '#fff6ee'), sz: 0.1, gr: 0.12, sx: 1.2, sz2: 0.7 }); }
    else if (n === 9) { this.trailT = 0.02; add({ x: P.x + r() * 0.25, y: P.y + 0.15, vy: 1.6 + Math.random() * 1.4, life: 0.4, max: 0.4, col: hex(['#ff2a2a', '#ff8a1e', '#ffe600'][Math.floor(Math.random() * 3)]), sz: 0.17, gr: -0.2 }); }
    else if (n === 10) { this.trailT = 0.016; for (let i = 0; i < 6; i++) add({ x: P.x + (i - 2.5) * 0.09, y: P.y + 0.1, life: 0.5, max: 0.5, col: hex(P1[i]), sz: 0.09, sz2: 5 }); }
    else { this.trailT = 0.03; const z = Math.floor(g.t * 30) % 2 ? 0.28 : -0.28; add({ x: P.x + z, y: P.y + 0.35 + Math.random() * 0.4, life: 0.3, max: 0.3, col: hex(Math.random() < 0.3 ? '#ffffff' : '#ffe600'), sz: 0.1, sx: 4, sz2: 1 }); }
  };
  /* la tinta que se ve ahora: la que el jugador eligió o la de su temporada */
  RN.setTinta = function (id, still) { const c = COSI[id]; R.ink = c && c.k ? { k: c.k, a: hex(c.a), b: hex(c.b), inv: c.inv, pix: c.pix || 0, still } : null; this.inkId = c && c.k ? id : ''; };
}
