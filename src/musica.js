/* ===== (3.0) MÚSICA · doce temas propios compuestos y tocados por el juego, sin un solo archivo de sonido =====
   · Cada temporada tiene su tema, su género y su banda; la portada y el final tienen el suyo.
   · LAS CINCO LETRAS: un motivo de cinco notas (E‑M‑S‑A‑Y = grados 1‑3‑5‑8‑6) aparece en todos los temas. En la portada y en las
     temporadas queda abierto (no llega a la tónica); la Tinta Gris lo toca al revés; solo se resuelve en «El final».
   · Los instrumentos se fabrican una vez en memoria (cuerda pulsada, piano eléctrico, vientos, guitarras, batería) y luego se
     tocan como muestras: suenan mejor que un oscilador y gastan menos.
   · La música escucha la partida: el ritmo, los arreglos y el brillo suben con la velocidad y el estilo; en pausa suena detrás
     de una puerta; al caer se apaga y vuelve. Las monedas suenan afinadas con el acorde del momento.
   Notación de las melodías: «grado.duración» en semicorcheas, compases separados por |, r = silencio. */
const MODO = { may: [0, 2, 4, 5, 7, 9, 11], men: [0, 2, 3, 5, 7, 8, 10], dor: [0, 2, 3, 5, 7, 9, 10], fri: [0, 1, 3, 5, 7, 8, 10] };
/* k bombo · s caja · h platillo · o platillo abierto · p percusión (P otra) · bj bajo (0 fundamental, 5 quinta, 8 octava, 3 tercera, 7 séptima)
   ac [instrumento, patrón, volumen] · ar arpegio · gt guitarra (X larga, x tapada) · la/lb instrumento de la melodía A/B */
const TEMAS = [
  { /* 1 Página en blanco · boom bap */ bpm: 94, r: 50, m: 'men', sw: 0.16, pa: [0, 5, 2, 6], pb: [3, 6, 2, 5, 3, 6, 0, 0], k: ['X..x..x...X.....', 'X..x....x.X..x..'], s: ['....X.......X...', '....X.......X..o'], h: ['x.x.x.x.x.x.x.x.'], o: ['..............x.', '................'], bj: ['0..0..8...0.5...', '0..0....5.0..7..'], ins: 'bajo', ac: ['piano', 'X.....x...X.....', 0.34], ar: ['nylon', '..0.2.4...2.7...', 0.2], la: 'piano', lb: 'flauta',
    a: '0.4 2.2 4.2 7.6 5.2|5.6 r.2 4.2 5.2 7.4|4.4 2.4 1.2 2.6|1.6 3.2 1.4 r.4|0.4 2.2 4.2 7.6 5.2|7.4 5.2 7.2 9.8|6.4 4.4 2.2 4.6|3.4 1.4 -1.4 r.4',
    b: '7.6 5.2 3.4 5.4|6.6 3.2 1.4 3.4|4.6 2.2 4.4 6.4|5.8 r.4 7.4|10.6 9.2 7.4 5.4|8.6 6.2 3.4 6.4|7.4 4.2 2.2 0.8|r.4 0.2 2.2 4.4 7.4' },
  { /* 2 Correo urgente · ska con vientos */ bpm: 156, r: 55, m: 'may', sw: 0, pa: [0, 5, 3, 4], pb: [3, 4, 2, 5, 3, 4, 0, 0], k: ['X.......X.x.....', 'X.....x.X.......'], s: ['....X.......X...', '....X.......X.oo'], h: ['x...x...x...x...'], o: ['..x...x...x...x.'], bj: ['0...3...5...3...', '0...5...8...5...'], ins: 'bajo', ac: ['organo', '..X...X...X...X.', 0.3], gt: ['..x...x...x...x.', 0.24], la: 'metal', lb: 'metal',
    a: '0.2 r.2 2.2 r.2 4.2 r.2 7.4|5.4 r.4 7.2 5.2 4.4|3.2 r.2 5.2 r.2 7.2 r.2 5.4|4.6 r.2 4.2 6.2 8.4|7.2 r.2 4.2 r.2 2.2 r.2 4.4|5.4 7.4 9.4 7.4|10.4 9.4 7.4 5.4|8.4 6.4 4.4 r.4',
    b: '7.8 5.4 7.4|8.8 6.4 4.4|6.8 4.4 6.4|7.8 9.4 7.4|10.8 9.4 7.4|8.6 9.2 8.4 6.4|7.4 r.4 4.2 2.2 0.4|0.2 2.2 4.2 7.2 9.8' },
  { /* 3 La ciudad conversa · neón de madrugada */ bpm: 118, r: 54, m: 'men', sw: 0, pa: [5, 6, 0, 2], pb: [3, 4, 5, 6, 3, 4, 0, 0], k: ['X...X...X...X...'], s: ['....X.......X...', '....X.......X..x'], h: ['..x...x...x...x.', '..x...x...x..xx.'], o: ['..x...x...x...x.'], cl: 1, bj: ['0.00.00.0.00.08.', '0.00.00.0.08.05.'], ins: 'sinte', ac: ['cuerdas', 'X...............', 0.3], ar: ['pulso', '0.2.4.7.4.2.4.2.', 0.17], la: 'voz', lb: 'voz',
    a: '5.4 7.4 9.6 7.2|8.6 6.2 8.4 10.4|7.4 4.4 2.4 4.4|6.4 4.4 2.8|9.6 7.2 5.4 7.4|10.6 8.2 6.4 8.4|11.6 9.2 7.4 4.4|6.4 4.4 2.4 r.4',
    b: '3.4 5.2 7.2 10.6 7.2|4.4 6.2 8.2 11.6 8.2|5.4 7.2 9.2 12.6 9.2|10.8 8.8|10.6 9.2 7.4 5.4|8.6 6.2 4.4 6.4|7.4 9.2 11.2 14.6 12.2|11.8 r.8' },
  { /* 4 Cuesta arriba · cumbia andina */ bpm: 102, r: 57, m: 'men', sw: 0, pa: [0, 2, 6, 0], pb: [5, 2, 6, 0], k: ['X.......X.......'], s: ['................', '..............oo'], h: ['x.xxx.xxx.xxx.xx'], o: ['................'], p: ['....X..x....X.xx', '....X..x....XxX.'], P: ['x...............', 'x.......x.......'], bj: ['0.......5...8...', '0.......5...3...'], ins: 'bajo', ac: ['charango', '....X.x.....X.xx', 0.26], ar: ['nylon', '0.2.4.2.7.4.2.4.', 0.17], la: 'quena', lb: 'quena',
    a: '4.4 7.2 6.2 4.4 2.4|4.4 6.2 4.2 2.8|3.4 6.2 3.2 1.4 3.4|2.4 0.4 0.8|7.4 9.2 7.2 4.4 6.4|6.4 4.2 6.2 4.4 2.4|3.4 1.2 3.2 6.4 3.4|4.2 2.2 0.4 0.8',
    b: '9.6 7.2 5.4 7.4|6.6 4.2 6.4 9.4|8.6 6.2 3.4 6.4|7.4 4.4 4.8|9.6 10.2 9.4 7.4|11.6 9.2 6.4 4.4|6.4 3.4 1.4 3.4|0.4 2.2 4.2 7.6 5.2' },
  { /* 5 Todo en rojo · ruptura a toda marcha */ bpm: 168, r: 52, m: 'men', sw: 0, pa: [0, 0, 5, 4], pb: [3, 0, 5, 6, 3, 0, 5, 0], k: ['X.........X.....', 'X..x......X.....'], s: ['....X..o.o..X...', '....X..o....X.oo'], h: ['x.x.x.x.x.x.x.x.'], o: ['................', '..............x.'], bj: ['0.....0...8...0.', '0.....0..0..5.7.'], ins: 'sinte', ac: ['cuerdas', 'X...............', 0.26], ar: ['pulso', '0..0..7.0..0.4..', 0.17], la: 'voz', lb: 'cuerdas',
    a: '7.2 r.2 7.2 r.4 4.2 7.4|9.4 7.4 4.8|5.2 r.2 5.2 r.4 7.2 9.4|8.4 6.4 4.8|7.2 r.2 7.2 r.4 9.2 11.4|11.4 9.4 7.8|12.4 9.4 7.4 5.4|4.2 6.2 8.4 r.8',
    b: '10.12 9.4|9.12 7.4|7.12 9.4|8.8 6.8|10.6 12.2 10.8|11.12 9.4|9.8 7.8|0.2 2.2 4.4 7.4 5.4' },
  { /* 6 Baranda en blanco · punk de patineta con cuerdas de papel */ bpm: 152, r: 47, m: 'men', sw: 0, pa: [0, 6, 5, 6], pb: [2, 6, 0, 5], k: ['X..x..x.X..x....', 'X..x..x.X.x.x...'], s: ['....X.......X...', '....X.......X.XX'], h: ['x.x.x.x.x.x.x.x.'], o: ['................'], bj: ['0.0.0.0.0.0.0.0.'], ins: 'bajo', gt: ['X.x.x.x.X.x.x.x.', 0.3], ac: ['koto', 'X.....x...x.....', 0.16], la: 'koto', lb: 'koto', oct: 12,
    a: '7.2 4.2 2.2 4.2 7.4 9.4|8.4 6.2 8.2 10.4 8.4|9.2 7.2 5.2 7.2 9.4 12.4|10.6 8.2 6.8|7.2 4.2 2.2 4.2 7.4 11.4|10.4 8.4 6.4 8.4|7.4 5.4 7.4 9.4|8.4 6.4 8.2 10.2 r.4',
    b: '6.6 9.2 11.8|10.6 8.2 6.8|7.6 9.2 11.8|9.6 7.2 5.8|4.4 6.4 9.4 11.4|13.6 10.2 8.8|7.4 9.2 11.2 14.6 12.2|12.8 r.8' },
  { /* 7 Se compran páginas · jazz de sótano */ bpm: 136, r: 48, m: 'men', sw: 0.33, sw8: 1, dom: 1, pa: [0, 3, 1, 4], pb: [3, 6, 2, 5, 1, 4, 0, 0], k: ['x.......x.......', 'x.........x.....'], s: ['......o.......o.', '..o.......o...x.'], h: ['x...x.x.x...x.x.'], o: ['....x.......x...'], bj: ['w'], ins: 'contra', ac: ['piano', '..X.......x...X.', 0.28], sept: 1, la: 'sordina', lb: 'sordina',
    a: 'r.4 4.2 3.2 2.4 0.4|3.6 5.2 7.8|8.4 5.2 3.2 1.8|6.8 4.4 r.4|r.4 7.2 6.2 4.4 2.4|5.6 7.2 10.8|8.4 10.2 8.2 5.4 3.4|4.8 r.8',
    b: '10.6 9.2 7.8|8.6 10.2 8.4 6.4|9.6 8.2 6.8|7.6 9.2 7.4 5.4|8.6 7.2 5.8|6.6 8.2 6.4 4.4|0.2 2.2 4.2 7.6 5.4|4.8 r.8' },
  { /* 8 La Carretera de la Nada · guitarra de desierto */ bpm: 146, r: 52, m: 'men', sw: 0, dom: 1, pa: [0, 6, 5, 4], pb: [2, 6, 0, 4], k: ['X.....x.X.......', 'X.....x.X...x...'], s: ['....X.x.....X...', '....X.x.....X.xx'], h: ['x.xxx.xxx.xxx.xx'], o: ['................'], p: ['................'], bj: ['0.0.5.5.0.0.5.5.', '0.0.5.5.0.0.3.5.'], ins: 'bajo', ac: ['nylon', 'X..x..X.X..x..X.', 0.24], la: 'surf', lb: 'silbo',
    a: '4.2 4.2 7.4 4.2 4.2 2.4|3.2 3.2 6.4 3.2 3.2 1.4|2.2 2.2 5.4 2.2 2.2 0.4|-1.4 1.4 4.8|4.2 4.2 7.4 9.4 7.4|8.2 8.2 10.4 8.4 6.4|7.2 7.2 9.4 7.4 5.4|6.4 8.4 4.8',
    b: '9.12 8.4|8.8 6.8|0.4 2.2 4.2 7.6 5.2|6.8 4.8|9.6 11.2 9.8|10.8 8.8|11.8 9.4 7.4|8.8 r.8' },
  { /* 9 La Tinta Gris · el motivo al revés */ bpm: 126, r: 50, m: 'fri', sw: 0, pa: [0, 0, 1, 0], pb: [5, 6, 0, 1], k: ['X...X...X...X...', 'X...X...X...X.x.'], s: ['............X...', '....o.......X..o'], h: ['..x...x...x...x.'], o: ['..............x.'], P: ['...x......x..x..'], bj: ['..00..00..00..01', '..00..00..08..00'], ins: 'sinte', ac: ['cuerdas', 'X...............', 0.34], ar: ['pulso', '0..0..1..0..4..1', 0.15], la: 'surf', lb: 'cuerdas',
    a: '7.4 5.2 3.2 0.6 2.2|0.8 r.8|8.4 5.2 3.2 1.6 3.2|2.8 r.8|7.4 5.2 3.2 0.6 2.2|4.8 2.8|3.4 5.4 8.8|7.8 r.8',
    b: '9.8 7.8|8.8 10.8|11.8 9.8|8.12 r.4|12.8 9.8|10.8 8.8|7.4 5.2 3.2 0.8|1.8 r.8' },
  { /* 10 Página del domingo · himno */ bpm: 134, r: 50, m: 'may', sw: 0, pa: [0, 4, 5, 3], pb: [5, 3, 0, 4], k: ['X.....x.X.x.....', 'X.....x.X.x...x.'], s: ['....X.......X...', '....X.......X.xx'], h: ['x.x.x.x.x.x.x.x.'], o: ['................', '..............x.'], bj: ['0.0.0.0.0.0.5.8.'], ins: 'bajo', gt: ['X.......X.....x.', 0.24], ac: ['cuerdas', 'X...............', 0.3], ar: ['piano', '0.2.4.7.4.2.4.7.', 0.16], la: 'metal', lb: 'voz',
    a: '0.4 2.2 4.2 7.6 5.2|6.6 4.2 6.4 8.4|7.6 5.2 7.4 9.4|10.6 9.2 7.8|11.6 9.2 7.4 9.4|8.6 6.2 8.4 11.4|12.6 11.2 9.4 7.4|10.4 7.4 5.4 3.4',
    b: '9.8 7.4 5.4|10.8 7.4 5.4|9.8 7.4 4.4|8.8 6.4 4.4|12.8 9.4 7.4|10.8 12.4 10.4|0.2 2.2 4.4 7.8|8.4 6.4 8.4 11.4' },
  { /* 11 Portada */ bpm: 84, r: 57, m: 'may', sw: 0.14, pa: [0, 5, 1, 4], pb: [3, 2, 1, 4], sept: 1, k: ['X.....x.X.......'], s: ['....x.......x...'], h: ['x.x.x.x.x.x.x.x.'], o: ['................'], bj: ['0.....0.5.......', '0.....0.8...5...'], ins: 'contra', ac: ['piano', 'X.........x.....', 0.32], ar: ['nylon', '..2.4.7...4.2...', 0.2], la: 'nylon', lb: 'flauta',
    a: '0.4 2.2 4.2 7.6 5.2|5.8 4.8|3.6 5.2 8.8|6.8 r.8|7.4 4.2 2.2 4.8|7.6 9.2 7.8|8.6 5.2 3.8|4.8 r.8',
    b: '7.6 5.2 3.8|6.6 4.2 2.8|5.6 3.2 1.8|4.8 6.8|10.6 9.2 7.8|9.6 8.2 6.8|8.6 7.2 5.8|6.8 r.8' },
  { /* 12 El final · el motivo por fin llega a casa */ bpm: 96, r: 50, m: 'may', sw: 0.1, pa: [0, 4, 5, 3], pb: [5, 3, 0, 4], k: ['X.....x.X.......'], s: ['....x.......x...'], h: ['x.x.x.x.x.x.x.x.'], o: ['..............x.'], bj: ['0.....0.5...8...'], ins: 'contra', ac: ['cuerdas', 'X...............', 0.32], ar: ['piano', '0.2.4.7.4.2.4.7.', 0.2], la: 'piano', lb: 'metal',
    a: '0.4 2.2 4.2 5.2 7.6|6.8 8.8|9.6 7.2 5.8|7.8 5.8|7.4 9.2 11.2 12.2 14.6|13.8 11.8|12.6 11.2 9.8|10.8 7.8',
    b: '9.8 7.4 5.4|10.8 7.4 5.4|9.8 7.4 4.4|8.8 6.4 4.4|12.8 9.4 7.4|10.8 12.4 10.4|11.8 9.4 7.4|8.4 6.4 4.4 6.4' }
];
const T_PORTADA = 10, T_FINAL = 11, T_ROCK = [1, 5, 7, 9], T_ELEC = [2, 4, 8, 0];
/* tema de cada zona en la carrera sin fin */
const T_ZONA = [0, 1, 7, 6, 3, 8, 4, 5, 0, 9, 2, 1, 7, 8, 3];
const melos = txt => { const o = []; txt.split('|').forEach((b, i) => { let p = i * 16; for (const x of b.trim().split(' ')) { const [d, l] = x.split('.'); if (d !== 'r') o.push([p, +d, +l]); p += +l; } }); return o; };

/* ---- taller de instrumentos: cada función devuelve las muestras de una nota ---- */
let SR = 32000;
const TALLER = {
  n(d) { return new Float32Array(Math.floor(SR * d)); },
  /* cuerda pulsada (Karplus‑Strong): b brillo del ataque, g cuánto dura */
  ks(f, d, b, g) { const o = this.n(d), L = SR / f - 0.5, N = Math.floor(L), fr = L - N, r = new Float32Array(N + 1); let y = 0; for (let i = 0; i <= N; i++) { y += ((Math.random() * 2 - 1) - y) * b; r[i] = y; } let p = 0, z = 0; for (let i = 0; i < o.length; i++) { const q = (p + 1) % (N + 1), a = r[p] * (1 - fr) + r[q] * fr; o[i] = r[p]; r[p] = (a + z) * 0.5 * g; z = a; p = q; } return o; },
  saw(f, d, det, o) { o = o || this.n(d); for (const m of det) { const w = f * m / SR; let p = Math.random(); for (let i = 0; i < o.length; i++) { let v = 2 * p - 1; if (p < w) { const t = p / w; v -= t + t - t * t - 1; } else if (p > 1 - w) { const t = (p - 1) / w; v -= t * t + t + t + 1; } o[i] += v / det.length; p += w; if (p >= 1) p -= 1; } } return o; },
  /* filtro pasa‑bajos de dos polos con envolvente */
  lp(o, fn) { let a = 0, b = 0; for (let i = 0; i < o.length; i++) { const k = 1 - Math.exp(-6.283 * Math.min(12000, fn(i / SR)) / SR); a += (o[i] - a) * k; b += (a - b) * k; o[i] = b; } return o; },
  env(o, at, dc, su) { for (let i = 0; i < o.length; i++) { const t = i / SR; o[i] *= t < at ? t / at : su + (1 - su) * Math.exp(-(t - at) / dc); } return this.fin(o); },
  fin(o) { const n = Math.min(o.length, SR * 0.02 | 0); for (let i = 0; i < n; i++) o[o.length - 1 - i] *= i / n; let m = 0; for (const v of o) m = Math.max(m, Math.abs(v)); if (m) for (let i = 0; i < o.length; i++) o[i] *= 0.9 / m; return o; },
  sum(d, fn) { const o = this.n(d); for (let i = 0; i < o.length; i++) o[i] = fn(i / SR); return o; },
  nylon(f) { return this.fin(this.lp(this.ks(f, 1.5, 0.45, 0.996), () => 4200)); },
  charango(f) { const a = this.ks(f, 0.9, 0.9, 0.992), b = this.ks(f * 1.004, 0.9, 0.9, 0.992); for (let i = 0; i < a.length; i++) a[i] += b[i]; return this.fin(a); },
  koto(f) { const o = this.ks(f, 1.3, 1, 0.995); for (let i = 0; i < o.length; i++) o[i] = Math.tanh(o[i] * 1.6); return this.fin(o); },
  surf(f) { const o = this.ks(f, 1.4, 0.8, 0.997); for (let i = 0; i < o.length; i++) o[i] = Math.tanh(o[i] * 1.8) * (1 + 0.28 * Math.sin(6.283 * 6.2 * i / SR)); return this.fin(this.lp(o, () => 5200)); },
  bajo(f) { const o = this.ks(f, 1, 0.3, 0.994); for (let i = 0; i < o.length; i++) o[i] = o[i] * 0.8 + 0.5 * Math.sin(6.283 * f * i / SR) * Math.exp(-i / SR * 2.6); return this.fin(this.lp(o, t => 500 + 1700 * Math.exp(-t * 14))); },
  contra(f) { const o = this.ks(f, 1, 0.16, 0.992); for (let i = 0; i < o.length; i++) o[i] = o[i] + 0.35 * Math.sin(6.283 * f * i / SR) * Math.exp(-i / SR * 3); return this.fin(this.lp(o, t => 380 + 900 * Math.exp(-t * 20))); },
  sinte(f) { const o = this.saw(f, 0.7, [1, 1.006]); for (let i = 0; i < o.length; i++) o[i] = o[i] * 0.8 + 0.5 * Math.sin(3.1416 * 2 * f * i / SR); return this.env(this.lp(o, t => 220 + 2400 * Math.exp(-t * 11)), 0.004, 0.32, 0.25); },
  piano(f) { return this.fin(this.sum(2, t => Math.sin(6.283 * f * t + 1.5 * Math.exp(-t * 5) * Math.sin(6.283 * f * t)) * Math.exp(-t * 2.1) + 0.14 * Math.sin(6.283 * f * 7 * t) * Math.exp(-t * 16) + 0.25 * Math.sin(6.283 * f * 2.001 * t) * Math.exp(-t * 3.4))); },
  organo(f) { return this.env(this.sum(0.5, t => [1, 0.7, 0.5, 0.35, 0.2].reduce((a, v, i) => a + v * Math.sin(6.283 * f * [1, 2, 3, 4, 6][i] * t), 0)), 0.004, 0.2, 0.5); },
  metal(f) { return this.env(this.lp(this.saw(f, 1.1, [0.997, 1, 1.004]), t => 500 + 3800 * Math.min(1, t / 0.05) * (0.55 + 0.45 * Math.exp(-t * 5))), 0.02, 0.5, 0.65); },
  sordina(f) { const o = this.lp(this.saw(f, 1.3, [1, 1.002]), t => 900 + 1500 * Math.min(1, t / 0.09)); let y = 0; for (let i = 0; i < o.length; i++) { const x = o[i]; y += (x - y) * 0.09; o[i] = (x - y) * (1 + 0.12 * Math.sin(6.283 * 5.2 * i / SR) * Math.min(1, i / SR / 0.4)); } return this.env(o, 0.04, 0.8, 0.6); },
  voz(f) { let p = 0; const o = this.saw(f, 1.5, [0.994, 1, 1.006]); for (let i = 0; i < o.length; i++) { p += f * 0.5 / SR; o[i] = o[i] * 0.8 + ((p % 1) < 0.5 ? 0.25 : -0.25); } return this.env(this.lp(o, t => 1400 + 2600 * Math.exp(-t * 4)), 0.012, 0.9, 0.55); },
  pulso(f) { const w = f / SR; let p = 0; return this.env(this.lp(this.sum(0.4, () => { p = (p + w) % 1; return p < 0.3 ? 0.7 : -0.3; }), t => 600 + 4200 * Math.exp(-t * 14)), 0.002, 0.13, 0); },
  cuerdas(f) { return this.env(this.lp(this.saw(f, 2.2, [0.991, 0.996, 1.0, 1.005, 1.009]), t => 900 + 900 * Math.min(1, t / 0.6)), 0.14, 3, 0.8); },
  flauta(f) { return this.viento(f, 0.05, 0.1); },
  quena(f) { return this.viento(f, 0.16, 0.22); },
  silbo(f) { return this.viento(f, 0.03, 0); },
  viento(f, aire, h) { let ph = 0, y = 0; const v = this.sum(1.6, t => { const vb = 1 + 0.006 * Math.sin(6.283 * 5.4 * t) * Math.min(1, Math.max(0, (t - 0.15) / 0.3)), en = Math.min(1, t / 0.03) * (0.8 + 0.2 * Math.exp(-t * 5)); ph += 6.283 * f * vb * (1 - 0.03 * Math.exp(-t * 60)) / SR; y += ((Math.random() * 2 - 1) - y) * 0.35; return (Math.sin(ph) + h * 1.4 * Math.sin(2 * ph) + h * Math.sin(3 * ph) + aire * y * (0.6 + 2 * Math.exp(-t * 30))) * en; }); return this.fin(v); },
  /* guitarra con amplificador: quinta y octava pulsadas, saturación y caja */
  gtr(f, d, g) { const o = this.ks(f, d, 0.9, g), b = this.ks(f * 1.4983, d, 0.9, g), c = this.ks(f * 2.003, d, 0.9, g); let y = 0; for (let i = 0; i < o.length; i++) { const x = o[i] + b[i] * 0.8 + c[i] * 0.6; y += (x - y) * 0.03; o[i] = Math.tanh((x - y) * 6); } return this.fin(this.lp(this.lp(o, () => 3600), () => 4600)); },
  gtrL(f) { return this.gtr(f, 1.7, 0.998); },
  gtrT(f) { const o = this.gtr(f, 0.2, 0.96); for (let i = 0; i < o.length; i++) o[i] *= Math.exp(-i / SR * 16); return this.fin(o); },
  /* batería */
  bombo() { let p = 0; return this.fin(this.sum(0.34, t => { p += 6.283 * (46 + 150 * Math.exp(-t * 34)) / SR; return Math.tanh(1.7 * Math.sin(p)) * Math.exp(-t * 9) + (t < 0.004 ? 0.5 * (Math.random() * 2 - 1) : 0); })); },
  caja() { let y = 0; return this.fin(this.sum(0.26, t => { const w = Math.random() * 2 - 1; y += (w - y) * 0.22; return (w - y) * 0.8 * Math.exp(-t * 17) + (Math.sin(6.283 * 186 * t) + 0.6 * Math.sin(6.283 * 331 * t)) * 0.6 * Math.exp(-t * 26); })); },
  palma() { let y = 0, z = 0; return this.fin(this.sum(0.24, t => { const w = Math.random() * 2 - 1; y += (w - y) * 0.35; z += (y - z) * 0.1; const e = t < 0.03 ? Math.exp(-(t % 0.01) * 260) : Math.exp(-(t - 0.03) * 21); return (y - z) * e; })); },
  plat(d, k) { let y = 0, z = 0; return this.fin(this.sum(d, t => { let v = Math.random() * 2 - 1; for (const f of [5310, 6870, 8230, 9790]) v += 0.4 * (((t * f) % 1) < 0.5 ? 1 : -1); y += (v - y) * 0.75; z += (y - z) * 0.6; return (v - z) * Math.exp(-t * k); })); },
  hat() { return this.plat(0.07, 62); }, abre() { return this.plat(0.3, 13); }, golpe() { return this.plat(1.5, 3); },
  conga() { let p = 0; return this.fin(this.sum(0.22, t => { p += 6.283 * (300 + 90 * Math.exp(-t * 60)) / SR; return Math.sin(p) * Math.exp(-t * 20) + (t < 0.006 ? 0.35 * (Math.random() * 2 - 1) : 0); })); },
  tambora() { let p = 0; return this.fin(this.sum(0.4, t => { p += 6.283 * (92 + 40 * Math.exp(-t * 30)) / SR; return Math.sin(p) * Math.exp(-t * 9); })); },
  tom() { let p = 0; return this.fin(this.sum(0.3, t => { p += 6.283 * (110 + 80 * Math.exp(-t * 20)) / SR; return Math.sin(p) * Math.exp(-t * 11) + 0.12 * (Math.random() * 2 - 1) * Math.exp(-t * 40); })); }
};
const BATER = { bombo: 1, caja: 1, palma: 1, hat: 1, abre: 1, golpe: 1, conga: 1, tambora: 1, tom: 1 };
/* volumen y lugar (−1 izquierda, 1 derecha) de cada instrumento */
const MESA = { bombo: [0.72, 0], caja: [0.5, 0.05], palma: [0.42, -0.08], hat: [0.24, 0.3], abre: [0.2, 0.3], golpe: [0.24, -0.25], conga: [0.3, 0.35], tambora: [0.5, -0.12], tom: [0.4, -0.2], bajo: [0.44, 0], contra: [0.52, 0], sinte: [0.33, 0], gtrL: [1, -0.35], gtrT: [1, 0.35], surf: [0.5, 0.12], koto: [0.5, -0.1], quena: [0.36, 0], flauta: [0.34, 0.1], silbo: [0.33, 0], voz: [0.31, 0], metal: [0.35, -0.06], sordina: [0.42, 0.06], piano: [0.36, 0.08], nylon: [0.4, -0.12], cuerdas: [0.26, 0] };

Object.assign(AU, {
  mv: 0.42, mu: {}, cola: [], pend: new Map(), hist: -1, tm: -1, E: 0.15, Eo: 0.15, compas: 0, seg: 0, forz: -1,
  /* mesa de mezcla: cada familia por su canal → filtro general → compresor. El bombo aparta un poco el bajo y la armonía */
  mesa(c, salida) {
    const M = this.M = { c }, G = (v, d) => { const g = c.createGain(); g.gain.value = v; if (d) g.connect(d); return g; };
    const cp = c.createDynamicsCompressor(); cp.threshold.value = -16; cp.ratio.value = 3.2; cp.attack.value = 0.008; cp.release.value = 0.16; cp.knee.value = 10; cp.connect(salida);
    M.f = c.createBiquadFilter(); M.f.type = 'lowpass'; M.f.frequency.value = 18000; M.f.Q.value = 0.5; const gr = c.createBiquadFilter(), ag = c.createBiquadFilter(); gr.type = 'lowshelf'; gr.frequency.value = 180; gr.gain.value = -3.5; ag.type = 'highshelf'; ag.frequency.value = 3200; ag.gain.value = 5; M.f.connect(gr); gr.connect(ag); ag.connect(cp);
    M.bat = G(1, M.f); M.baj = G(1, M.f); M.arm = G(1, M.f); M.mel = G(1, M.f);
    // sala: respuesta corta fabricada con ruido que se apaga
    const L = Math.floor(c.sampleRate * 1.1), ir = c.createBuffer(2, L, c.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); let y = 0; for (let i = 0; i < L; i++) { y += ((Math.random() * 2 - 1) - y) * 0.45; d[i] = y * Math.pow(1 - i / L, 3.2); } }
    const cv = c.createConvolver(); cv.buffer = ir; M.sala = G(0.5, cv); cv.connect(M.f);
    M.eco = c.createDelay(1); M.eco.delayTime.value = 0.3; const fb = G(0.28), ef = c.createBiquadFilter(); ef.type = 'bandpass'; ef.frequency.value = 1700; ef.Q.value = 0.4; M.eco.connect(ef); ef.connect(fb); fb.connect(M.eco); ef.connect(M.f); M.ecoIn = G(0.3, M.eco);
    M.mel.connect(M.ecoIn); M.sm = G(0.32, M.sala); M.mel.connect(M.sm); M.sa = G(0.22, M.sala); M.arm.connect(M.sa); M.sb = G(0.06, M.sala); M.bat.connect(M.sb);
  },
  /* muestras: se fabrican de a una, entre cuadros; lo que aún no está listo simplemente no suena */
  base(ins, mid) { return BATER[ins] ? 60 : Math.round((mid - 4) / 12) * 12 + 4; },
  pide(ins, mid) { const b = this.base(ins, mid), k = ins + b; if (this.mu[k] !== undefined) return this.mu[k]; this.mu[k] = null; this.cola.push([ins, b, k]); return null; },
  guarda(k, d, sr) { if (!this.ctx || !d) return; const b = this.ctx.createBuffer(1, d.length, sr); b.copyToChannel(d, 0); this.mu[k] = b; },
  /* el taller trabaja en otro hilo para no robarle cuadros al juego; si el aparato no deja, una muestra por vuelta aquí mismo */
  obrero() {
    if (this.ob !== undefined) return this.ob; this.ob = null;
    try {
      const src = 'let SR=32000;const TALLER={' + Object.values(TALLER).map(String).join(',\n') + '};onmessage=e=>{const[n,f,k,s]=e.data;SR=s;const d=TALLER[n](f);postMessage([k,d,s],[d.buffer]);};';
      const w = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })));
      w.onmessage = e => { const [k, d, s] = e.data; this.pend.delete(k); if (this.mu[k] === null) this.guarda(k, d, s); };
      w.onerror = () => { this.ob = null; for (const x of this.pend.values()) this.cola.push(x); this.pend.clear(); };
      this.ob = w;
    } catch (e) { this.ob = null; }
    return this.ob;
  },
  fabrica() {
    const w = this.obrero(), hz = x => 440 * Math.pow(2, (x[1] - 69) / 12), sr = x => BATER[x[0]] ? 32000 : 24000;
    if (w) { for (const x of this.cola) { this.pend.set(x[2], x); w.postMessage([x[0], hz(x), x[2], sr(x)]); } this.cola.length = 0; return; }
    const x = this.cola.shift(); if (!x) return; SR = sr(x); this.guarda(x[2], TALLER[x[0]](hz(x)), SR);
  },
  prepara(i) { const T = this.tema(i); for (const e of T.lista) this.pide(e[0], e[1]); },
  tema(i) {
    const T = TEMAS[i]; if (T.lista) return T; T.A = melos(T.a); T.B = melos(T.b); T.i = i;
    const L = {}, add = (n, m) => { L[n + this.base(n, m)] = [n, m]; }, up = 12 + (T.oct || 0);
    for (const n of ['bombo', 'caja'].concat(T.cl ? ['palma'] : [], [ 'hat', 'abre', 'golpe', 'tom'], T.p ? ['conga'] : [], T.P ? ['tambora'] : [])) add(n, 60);
    for (let m = 28; m < 53; m += 3) add(T.ins, m); if (T.gt) for (let m = 38; m < 54; m += 3) { add('gtrL', m); add('gtrT', m); }
    for (const [d, n] of T.A.map(x => [x[1], T.la]).concat(T.B.map(x => [x[1], T.lb]))) for (const k of [d, d - 2]) add(n, this.nota(T, k, 0) + up);
    for (let m = 52; m < 72; m += 4) add(T.ac[0], m); if (T.ar) for (let m = 60; m < 88; m += 4) add(T.ar[0], m);
    T.lista = Object.values(L); return T;
  },
  nota(T, g, ch) { const e = MODO[T.m], o = Math.floor(g / 7), i = ((g % 7) + 7) % 7; return T.r + e[i] + 12 * o + (T.dom && ch === 4 && i === 6 ? 1 : 0); },
  toca(ins, mid, t, vol, dur, bus) {
    const b = this.pide(ins, mid), M = this.M, c = M.c; if (!b) return; const q = MESA[ins] || [0.25, 0], v = q[0] * vol, s = c.createBufferSource(), g = c.createGain(), r = BATER[ins] ? 1 : Math.pow(2, (mid - this.base(ins, mid)) / 12);
    s.buffer = b; s.playbackRate.value = r; const fin = Math.min(b.duration / r, dur + 0.09); g.gain.setValueAtTime(v, t); if (dur + 0.09 < b.duration / r) g.gain.setTargetAtTime(0, t + dur, 0.025);
    s.connect(g); if (q[1] && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = q[1]; g.connect(p); p.connect(bus); } else g.connect(bus); s.start(t); s.stop(t + fin + 0.05);
  },
  /* un paso (semicorchea) del tema: n paso desde el principio, E intensidad 0…1 */
  paso(T, n, t, dt, E) {
    const M = this.M, s = n % 16, bar = Math.floor(n / 16), F = 'iAaBAaBb', sec = F[Math.floor(bar / 8) % 8], bb = bar % 8, esB = sec === 'B' || sec === 'b', pr = esB ? T.pb : T.pa, ch = pr[bb % pr.length], on = (p, d) => { const x = p[(d === undefined ? bar : d) % p.length][s]; return x === 'X' ? 1 : x === 'x' ? 0.72 : x === 'o' ? 0.3 : 0; };
    const intro = bar < 4, puente = sec === 'b' && bb < 4, full = E > 0.22 && !puente, llena = bb === 7 && s >= 12 && full, hu = () => 0.9 + Math.random() * 0.16;
    if (T.sw && (T.sw8 ? s % 4 === 2 : s % 2 === 1)) t += dt * T.sw * (T.sw8 ? 2 : 1.6);
    this.ac = [0, 2, 4, 7, 9, 11].map(d => this.nota(T, ch + d, ch) + 24);
    // batería
    if (E > 0.12) {
      const kv = on(T.k); if (kv && !(puente && bb > 1)) { this.toca('bombo', 60, t, kv * (E < 0.22 ? 0.6 : 1), 1, M.bat); for (const g of [M.baj.gain, M.arm.gain]) { g.setValueAtTime(0.66, t); g.linearRampToValueAtTime(1, t + 0.17); } }
      const sv = on(T.s); if (sv && !llena && !(intro && bar < 2)) this.toca(T.cl ? 'palma' : 'caja', 60, t, sv * hu() * (E < 0.22 ? 0.5 : 1), 1, M.bat);
      if (llena) this.toca(s < 14 ? 'caja' : 'tom', 60, t, 0.55 + (s - 12) * 0.13, 1, M.bat);
      const hv = on(T.h) || (E > 0.72 ? 0.42 : 0); if (hv) this.toca('hat', 60, t, hv * hu() * (s % 4 ? 0.8 : 1), 1, M.bat);
      if (E > 0.35 && on(T.o)) this.toca('abre', 60, t, 0.8 * hu(), 1, M.bat);
      if (T.p && on(T.p)) this.toca('conga', 60, t, on(T.p) * hu(), 1, M.bat); if (T.P && on(T.P)) this.toca('tambora', 60, t, on(T.P), 1, M.bat);
      if (s === 0 && bb === 0 && bar > 0 && full) this.toca('golpe', 60, t, 0.9, 2, M.bat);
    }
    // bajo
    if (bar >= 2 || E < 0.12) {
      const rz = this.nota(T, ch, ch), b0 = rz - 12 - (rz - 12 > 45 ? 12 : 0) - (rz - 12 > 57 ? 12 : 0);
      if (T.bj[0] === 'w') { if (s % 4 === 0) { const sg = this.nota(T, pr[(bb + 1) % pr.length], 0), x = s === 0 ? 0 : s === 4 ? this.nota(T, ch + 2, ch) - rz : s === 8 ? this.nota(T, ch + 4, ch) - rz : ((sg - rz) % 12 + 12) % 12 + 1; this.toca(T.ins, b0 + x, t, hu(), dt * 3.6, M.baj); } }
      else { const x = T.bj[bar % T.bj.length][s]; if (x !== '.' && x !== undefined) { const iv = x === '8' ? 12 : x === '5' ? this.nota(T, ch + 4, ch) - rz : x === '3' ? this.nota(T, ch + 2, ch) - rz : x === '7' ? this.nota(T, ch + 6, ch) - rz : x === '1' ? 1 : 0; let l = 1; while (s + l < 16 && l < 4 && T.bj[bar % T.bj.length][s + l] === '.') l++; this.toca(T.ins, b0 + iv, t, (s % 4 ? 0.85 : 1) * (E < 0.12 ? 0.7 : 1), dt * l * 0.92, M.baj); } }
    }
    // armonía: el acorde se acomoda cerca del centro para que no salte
    const av = on(T.ac[1], 0); if (av) { const nt = [0, 2, 4].concat(T.sept ? [6] : []); let l = 1; while (s + l < 16 && T.ac[1][s + l] === '.') l++; for (const d of nt) { let m = this.nota(T, ch + d, ch); while (m > 67) m -= 12; while (m < 55) m += 12; this.toca(T.ac[0], m, t, av * T.ac[2] * 2.2 * (puente ? 1.15 : 1), dt * l * 0.95, M.arm); } }
    if (T.gt && E > 0.3 && !puente && !(intro && bar < 2)) { const x = T.gt[0][s]; if (x !== '.') { let m = this.nota(T, ch, ch); while (m > 52) m -= 12; while (m < 38) m += 12; this.toca(x === 'X' ? 'gtrL' : 'gtrT', m, t, T.gt[1] * (0.7 + 0.45 * E), x === 'X' ? dt * 1.9 : dt * 0.9, M.arm); } }
    if (T.ar && (E > 0.42 || E < 0.12 || puente)) { const x = T.ar[1][s]; if (x !== '.') { let m = this.nota(T, ch + +x, ch) + 12; while (m > 86) m -= 12; this.toca(T.ar[0], m, t, T.ar[2] * 1.7 * hu(), dt * 2, M.arm); } }
    // melodía: canta en A y B; la primera vez entra sola con el motivo; en la «a» repetida la dobla una tercera
    if (!intro && !(sec === 'i' && bb < 4)) {
      const L = sec === 'i' ? T.A.filter(x => x[0] < 16).map(x => [x[0] + 64, x[1], x[2]]) : esB ? T.B : T.A, ps = bb * 16 + s, ins = esB ? T.lb : T.la, up = 12 + (T.oct || 0);
      for (const x of L) if (x[0] === ps) { const m = this.nota(T, x[1], ch) + up, d = Math.max(0.07, dt * x[2] * 0.94), v = (s % 8 === 0 ? 1 : 0.88) * (puente ? 0.75 : 1); this.toca(ins, m, t, v, d, M.mel); if ((sec === 'a' && E > 0.5 || E > 0.85) && x[2] >= 2) this.toca(ins, this.nota(T, x[1] - 2, ch) + up, t + 0.006, v * 0.5, d, M.mel); }
    }
  },
  /* suelta las muestras de los temas que ya no suenan (cada tema ocupa unos 5 MB) */
  limpia() { const q = {}; for (const i of [this.tm, T_PORTADA]) for (const e of this.tema(i).lista) q[e[0] + this.base(e[0], e[1])] = 1; for (const k in this.mu) if (!q[k] && !BATER[k.replace(/\d+$/, '')]) delete this.mu[k]; },
  /* qué tema toca ahora */
  elige() {
    const st = this.style || 'mix'; if (this.forz >= 0) return this.forz; if (!this.inPlay && !this.ses) return this.hist >= 0 ? this.hist : T_PORTADA;
    const s = this.nivS >= 0 ? this.nivS : -1; if (st === 'rock') return T_ROCK[(s >= 0 ? s : this.zone) % 4]; if (st === 'electro') return T_ELEC[(s >= 0 ? s : this.zone) % 4];
    return s >= 0 ? s : T_ZONA[(this.zid || 0) % T_ZONA.length];
  },
  /* la partida le cuenta a la música cómo va (una vez por cuadro) */
  estado(g, modo) {
    const j = modo === 'play' || modo === 'count'; this.ses = j || modo === 'pause' || modo === 'dead'; this.nivS = g && g.niv ? g.niv.s : -1; if (g && !g.demo && g.p) this.zid = zinfo(g, g.p.s).z;
    if (this.hist >= 0 && !['oComic', 'oPre', 'oNivel'].some(k => $(k).classList.contains('on'))) this.hist = -1;
    let e = this.forz >= 0 ? 0.6 : 0.1; if (this.ses && g && g.p) { e = 0.24 + clamp((g.p.v - 8) / 22, 0, 1) * 0.42 + clamp(((g.mult || 1) - 1) / 2.5, 0, 1) * 0.2; if (g.niv && g.niv.boss) e += 0.16; if (g.pol) e += 0.12; if (g.p.turbo > 0) e += 0.14; if (modo !== 'play') e = 0.3; }
    this.Eo = clamp(e, 0.1, 1); this.E += (this.Eo - this.E) * (this.Eo > this.E ? 0.02 : 0.008);
    if (!this.M || !this.ctx) return; const f = this.anun ? 500 : modo === 'pause' ? 650 : modo === 'dead' ? 420 : this.golpeT > this.ctx.currentTime ? 700 : 18000;
    if (f !== this.fv) { this.fv = f; const p = this.M.f.frequency, t = this.ctx.currentTime; p.cancelScheduledValues(t); p.setTargetAtTime(f, t, f > 5000 ? 0.35 : 0.09); }
  },
  duck(on) { this.anun = !!on; },
  sched() {
    const c = this.ctx; if (!c || c.state !== 'running') return; if (!this.M) { this.mesa(c, this.mg); }
    this.fabrica(); const q = this.elige();
    if (this.tm < 0) { this.tm = q; this.prepara(q); this.stepN = 0; this.nextT = c.currentTime + 0.25; }
    if (q !== this.prox) { this.prox = q; this.prepara(q); }
    if (this.nextT < c.currentTime - 0.4) this.nextT = c.currentTime + 0.05;
    while (this.nextT < c.currentTime + 0.16) {
      // el cambio de tema espera el final del compás y a que sus instrumentos estén listos
      if (q !== this.tm && this.stepN % 16 === 0 && !this.cola.length && !this.pend.size) { this.tm = q; this.limpia(); this.stepN = this.inPlay ? 32 : 0; this.M.eco.delayTime.setTargetAtTime(Math.min(0.9, 45 / TEMAS[q].bpm), this.nextT, 0.05); if (this.inPlay) this.toca('golpe', 60, this.nextT, 0.9, 2, this.M.bat); }
      const T = this.tema(this.tm), dt = 60 / (T.bpm * (this.inPlay ? 1 + 0.06 * Math.max(0, this.E - 0.45) / 0.55 : 1)) / 4;
      if (this.musOn) this.paso(T, this.stepN, this.nextT, dt, this.E);
      this.nextT += dt; this.stepN++;
    }
  }
});
/* efectos que se tocan junto con la música: la moneda sube por el acorde del momento; la caída apaga la banda un segundo */
{ const sfx0 = AU.sfx; AU.sfx = function (k) {
  if (k === 'crash' && this.ctx) this.golpeT = this.ctx.currentTime + 1.1;
  if (k === 'coin' && this.ac && this.musOn && this.playing && this.ctx && this.ctx.state === 'running' && this.sfxOn) {
    const t = this.ctx.currentTime + 0.005; if (t - this.comboT > 0.6) this.combo = 0; const i = this.combo % 12, o = Math.floor(i / 6); this.combo++; this.comboT = t; const f = 440 * Math.pow(2, (this.ac[i % 6] - 69 + 12 * o) / 12);
    this.tone(f, t, 0.07, 'triangle', 0.13); this.tone(f * 2, t + 0.05, 0.12, 'triangle', 0.07); return;
  }
  return sfx0.call(this, k);
}; }
