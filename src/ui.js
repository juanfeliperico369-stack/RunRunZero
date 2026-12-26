/* ===== INTERFAZ · progreso, guardado, pantallas ===== */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let fmtL = '', fmtF = null; const fmt = n => { const l = LOC(); if (l !== fmtL) { fmtL = l; fmtF = new Intl.NumberFormat(l); } return fmtF.format(Math.round(n)); };   /* (3.1) el formateador se guarda: se usa en cada cuadro */
const dayKey = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const VERSION = '3.3.0', SKEY = 'runscooter.v1', SKEY_ORBE = 'runscooter.orbe.v1';   /* (3.3) un solo juego; SKEY_ORBE es el guardado de la antigua Edición Orbe, que se junta una sola vez */
/* junta dos partidas sin perder nada: de cada récord, moneda, premio o visita queda lo mejor; los gustos (ajustes, vehículo, estilo) son los de la partida más avanzada */
const PROPIO = new Set(['v', 'set', 'veh', 'cos', 'mis', 'misLvl', 'daily', 'ch', 'word', 'ghost', 'reto', 'runs', 'fit', 'inj', 'tut', 'created']);
function juntaPartidas(a, b) {
  const av = d => ((d.camp && d.camp.n) || 1) * 1e6 + (+d.xp || 0), [m, o] = av(a) >= av(b) ? [a, b] : [b, a], obj = v => v && typeof v === 'object' && !Array.isArray(v);
  const f = (x, y) => { for (const k of Object.keys(y)) { if (k === '__proto__') continue; if (x[k] === undefined) x[k] = y[k]; else if (obj(x[k]) && obj(y[k])) f(x[k], y[k]); else if (typeof x[k] === 'number' && typeof y[k] === 'number') x[k] = Math.max(x[k], y[k]); else if (x[k] === '') x[k] = y[k]; } return x; };
  return f(m, Object.fromEntries(Object.entries(o).filter(([k]) => !PROPIO.has(k))));
}
const MREW = [100, 200, 350, 550, 800], MXP = [150, 300, 500, 800, 1200], DAILY = [100, 150, 200, 's1', 300, 400, 's3'];

const SV = {
  S: null,
  def() {
    return { v: 1, coins: 0, stars: 0, xp: 0, best: 0, bestDist: 0, veh: 'foot', owned: { foot: 1 }, cos: { casco: 'h0', ropa: 'r0', pintura: 'p0', estela: 't0', mascota: 'm0', piel: 's0', pelo: 'k0', cara: 'f0', espalda: 'b0', camara: 'c0', tinta: 'x0' }, ownedCos: { h0: 1, r0: 1, p0: 1, t0: 1, m0: 1 }, ach: {},
      fit: 25, skill: 0, inj: 0, ment: {}, vup: {}, cnt: { footM: 0, near: 0, perf: 0, boosts: 0, civic: 0, grind: 0, duels: 0, esc: 0 }, riv: { w: 0, l: 0 },
      up: { magnet: 0, turbo: 0, x2: 0, gift: 0, en: 0, rue: 0, fre: 0, mor: 0 }, clues: 0, readClues: 0, mis: [], misLvl: {}, misDone: 0, daily: { last: '', streak: 0 }, ch: { day: '', best: 0, rew: '' }, word: { day: '', got: '', done: 0, doneDay: '' }, boostTip: 0, rank: 0,
      set: { sfx: 1, music: 1, vib: 1, q: 'auto', fps: 0, lh: 0, mus: 'mix', full: 1, qn: 0, qd: '', hora: 1, comic: 1, lang: '' }, camp: { n: 1, pn: 0, p0: 0, p1: 0, p2: 0, hist: {}, vis: {}, adv: 0, fin: 0 }, abierto: CANAL === 'movil' ? 0 : 1, sinAvisos: 0, llaves: 0, propinas: 0, txs: '', orbe: { zv: {}, ped: 0, imp: 0 }, ghost: { day: '', d: 0, p: '' }, reto: { day: '', d: 0, ed: 0 }, clases: {}, tut: 1, runs: [], tot: { runs: 0, dist: 0, coins: 0, time: 0, deliv: 0 }, created: Date.now() };
  },
  merge(a, b) {
    if (!b || typeof b !== 'object' || Array.isArray(b)) return a;
    for (const k of Object.keys(b)) {
      const av = a[k], bv = b[k];
      if (av === undefined) { if (['number', 'string', 'boolean'].includes(typeof bv)) a[k] = bv; else if (bv && typeof bv === 'object' && !Array.isArray(bv)) a[k] = this.merge({}, bv); continue; }
      if (Array.isArray(av)) { if (Array.isArray(bv)) a[k] = bv.slice(0, 300); }
      else if (av && typeof av === 'object') a[k] = this.merge(av, bv);
      else if (typeof av === typeof bv && (typeof bv !== 'number' || Number.isFinite(bv))) a[k] = bv;
    }
    return a;
  },
  load() {
    const lee = k => { try { const d = JSON.parse(localStorage.getItem(k) || 'null'); return d && typeof d === 'object' && !Array.isArray(d) ? d : null; } catch (e) { return null; } };
    let d = lee(SKEY), imp = 0; const o = d && d.junta ? null : lee(SKEY_ORBE); if (o) { d = d ? juntaPartidas(d, o) : o; imp = 1; }
    this.S = this.merge(this.def(), d); this.S.junta = 1; this.fix(); if (imp) this.save(); this._imp = imp; return this.S;   /* la partida vieja no se borra: queda de respaldo */
  },
  fix() {
    const S = this.S;
    if (CANAL === 'movil' && !S.sinAvisos) S.abierto = 0; S.owned.foot = 1; if (!VEHI[S.veh] || !tieneV(S.veh)) S.veh = 'foot';
    { const C = S.camp; C.n = clamp(C.n | 0, 1, 101); C.adv = clamp(C.adv | 0, 0, 100); for (const k of ['p0', 'p1', 'p2']) C[k] = Math.max(0, +C[k] || 0); for (const k in C.hist) if (!/^n([1-9]\d?|100)$/.test(k)) delete C.hist[k]; }
    for (const id in COSI) { const c = COSI[id]; if (!c.p && !c.st && !c.ach) S.ownedCos[id] = 1; }
    for (const c in S.cos) if (!COS[c]) delete S.cos[c];
    for (const c in COS) if (!COSI[S.cos[c]] || COSI[S.cos[c]].cat !== c || !tieneC(S.cos[c])) S.cos[c] = COS[c][0].id;
    S.fit = clamp(+S.fit || 0, 0, 100); S.skill = clamp(+S.skill || 0, 0, 100); S.inj = clamp(S.inj | 0, 0, 3);
    S.mis = S.mis.filter(m => m && MIS.some(d => d.k === m.k) && typeof m.prog === 'number').slice(0, 3);
    while (S.mis.length < 3) S.mis.push(newMis(S, S.mis.map(m => m.k)));
    S.clues = clamp(S.clues | 0, 0, STORY.length); S.coins = Math.max(0, S.coins | 0); S.stars = Math.max(0, S.stars | 0);
  },
  save() { try { localStorage.setItem(SKEY, JSON.stringify(this.S)); return true; } catch (e) { return false; } }
};
const tieneV = id => !!(SV.S.abierto || SV.S.owned[id]), tieneC = id => !!(SV.S.abierto || SV.S.ownedCos[id]), upDe = () => { const S = SV.S; if (!S.abierto) return S.up; const o = {}; for (const u of UPG) o[u.id] = 5; return o; }, vupDe = id => SV.S.abierto ? { v: 5, b: 5, h: 5 } : SV.S.vup[id], pagsDe = () => SV.S.abierto ? STORY.length : SV.S.clues;   /* (3.0) lo que se puede usar: ganado o abierto */
function newMis(S, ex) { const pool = MIS.filter(m => !ex.includes(m.k)); const d = pool[Math.floor(Math.random() * pool.length)]; return { k: d.k, lvl: Math.min(4, S.misLvl[d.k] || 0), prog: 0, best: 0 }; }
const misDef = k => MIS.find(m => m.k === k);
const misVal = (k, g) => k === 'coins' ? g.coinsRun : k === 'dist' ? g.p.s : k === 'jumps' ? g.jumps : k === 'ducks' ? g.ducks : k === 'gifts' ? g.gifts : k === 'powers' ? g.powers : k === 'tricks' ? g.tricks : k === 'score' ? g.score : k === 'clean' ? Math.max(g.cleanBest, g.cleanS) : k === 'trucks' ? g.trucks : k === 'deliv' ? g.deliv : k === 'dstreak' ? g.dBest : k === 'perf' ? g.perf : k === 'near' ? g.near : k === 'civic' ? g.civic : k === 'grind' ? g.grindM : k === 'duels' ? g.duels : g.edition + 1;
const misText = m => misDef(m.k).t.replace('{n}', fmt(misDef(m.k).n[m.lvl]));
const cosCfg = S => { const h = COSI[S.cos.casco], r = COSI[S.cos.ropa], p = COSI[S.cos.pintura]; return { helmet: h.c, he: !!h.e, shirt: r.a, pants: r.b, se: !!r.e, paint: p.c, pe: !!p.e, pet: S.cos.mascota || 'm0', skin: (COSI[S.cos.piel] || COSI.s0).c, hair: (COSI[S.cos.pelo] || COSI.k0).hair, hc: (COSI[S.cos.pelo] || COSI.k0).c, hs: h.hs, fs: (COSI[S.cos.cara] || {}).fs, fc: (COSI[S.cos.cara] || {}).c, bs: (COSI[S.cos.espalda] || {}).bs, bc: (COSI[S.cos.espalda] || {}).c }; };
const perksOf = S => { const k = {}; for (const m of MENT) if ((S.abierto || S.ment[m.id]) && m.perk) k[m.perk] = 1; return k; };
const mentProg = (S, m) => m.key === 'pages' ? S.clues : (S.cnt[m.key] || 0);
const VUP = [['v', 'Velocidad', 2, 'Motor y ruedas: +2 % de velocidad por nivel'], ['b', 'Impulso', 6, 'Más empuje en cada toque de ⚡'], ['h', 'Manejo', 5, 'Cambios de carril más rápidos']];
const vupCost = (v, lv) => Math.round(Math.max(250, v.price * 0.1) * (lv + 1) / 50) * 50;
/* íconos dibujados de las entregas */
const DSVG = { get per() { return ICO.svg('diario'); }, get rev() { return ICO.svg('revista'); }, get cor() { return ICO.svg('sobre'); }, get pos() { return ICO.svg('poster'); }, get kio() { return ICO.svg('caja'); } };
const DNAME = { per: 'Periódico', rev: 'Revista', cor: 'Correo', pos: 'Póster', kio: 'Paquete' };
const UICO = { magnet: 'iman', turbo: 'rayo', x2: 'por2', gift: 'trebol', en: 'corazon', rue: 'tenis', fre: 'freno', mor: 'morral' };
const KIND = { h: 'Fuerza', e: 'Eléctrico', m: 'Motor', f: 'Especial' }, ENL = { h: 'ALIENTO', e: 'BATERÍA', m: 'GASOLINA', f: 'COMBUSTIBLE' }, DICO = { per: '📰', rev: '📖', cor: '✉', pos: '🖼', kio: '📦' }, DCOLS = { per: '#8a8f96', rev: '#6f9fa8', cor: '#d9a52f', pos: '#b5402f', kio: '#8fae7d' };
const priceTxt = it => it.ach ? '🏆 Logro: ' + (ACH.find(a => a[0] === it.ach) || ['', ''])[1] : it.st ? '✦ ' + it.st : '◉ ' + fmt(it.p || 0);
function checkAch(g) {
  const S = SV.S, got = [];
  for (const a of ACH) { if (S.ach[a[0]]) continue; let ok = false; try { ok = !!a[4](S, g); } catch (e) { ok = false; } if (!ok) continue;
    S.ach[a[0]] = dayKey(); S.stars += a[3]; got.push(a); if (a[5]) S.ownedCos[a[5]] = 1; UI.toast('🏆 LOGRO: ' + a[1] + ' · +✦ ' + a[3] + (a[5] ? ' · ¡' + COSI[a[5]].name + ' desbloqueado!' : ''), 'g'); }
  if (got.length) { SV.save(); if (typeof AU !== 'undefined') AU.sfx('rank'); }
  return got;
}

const UI = {
  cur: 'sCover', gtab: 'veh', rtab: 'city', preview: null, toastN: 0,
  show(id) { if (id !== 'sCover' && typeof ponTinta === 'function') ponTinta(null); if (AU.forz >= 0) AU.forz = -1;
    for (const s of document.querySelectorAll('.scr')) s.classList.toggle('on', s.id === id);
    this.cur = id;
    if (id === 'sCover') this.cover(); else if (id === 'sGarage') this.garage(); else if (id === 'sRank') this.rank(); else if (id === 'sStory') this.story(); else if (id === 'sMis') this.missions(); else if (id === 'sAch') this.ach(); else if (id === 'sMent') this.ment(); else if (id === 'sSet') this.settings(); else if (id === 'sNiv') this.tablero(); else if (id === 'sTienda') this.tienda();
    this.tp = '';
    if (id !== 'sCover') this.lista(id).scrollTop = 0;
  },
  lista(id) { return $(id).querySelector('.page') || $(id); },   /* (3.2) la pantalla no se mueve: se mueve su lista */
  hideScreens() { for (const s of document.querySelectorAll('.scr')) s.classList.remove('on'); this.cur = ''; },
  ov(id, on) { $(id).classList.toggle('on', !!on); },
  toast(txt, cls = '') {   /* (2.6) cola: los avisos salen uno tras otro y no chocan al empezar */
    const now = performance.now(), at = Math.max(now, this._tq || 0); if (at - now > 5000 || txt === this._tl) return; this._tq = at + 700; this._tl = txt; setTimeout(() => { if (this._tl === txt) this._tl = ''; }, at - now + 700);
    const show = () => { const box = $('toasts'); if (box.children.length > 2) box.firstChild.remove(); const d = document.createElement('div'); d.className = 'toast ' + cls; d.textContent = txt; box.appendChild(d); setTimeout(() => d.remove(), 2600); };
    if (at <= now) show(); else setTimeout(show, at - now);
  },
  wallet() { const S = SV.S; return `<span>◉ <b>${fmt(S.coins)}</b></span><span>✦ <b>${fmt(S.stars)}</b></span>`; },
  bars(S) { return `<div class="bar2"><span>Físico</span><i><b style="width:${S.fit.toFixed(0)}%"></b></i><span>${S.fit.toFixed(0)}</span></div><div class="bar2 sk"><span>Habilidad</span><i><b style="width:${S.skill.toFixed(0)}%"></b></i><span>${S.skill.toFixed(0)}</span></div>`; },
  cover() {
    this.nivCard(); const S = SV.S, rk = rankOf(S.xp), wg = S.word.day === dayKey() ? S.word.got : '';
    $('cCard').innerHTML = `<div class="rk">${rk + 1}</div><div class="nm">${esc(RANKS[rk])} · ${esc(VEHI[S.veh].name)}<span>◉ ${fmt(S.coins)} · ✦ ${S.stars}</span></div>${this.bars(S)}<div style="grid-column:span 2;display:flex;justify-content:space-between;gap:8px"><span>${tr('Mejor ' + fmt(S.best))} · ${tr('Letras')} ${'EMSAY'.split('').map((c, i) => i < wg.length ? c : '·').join('')}</span><span class="${S.inj ? 'inj' : ''}">${S.inj ? '🩹'.repeat(S.inj) + ' lesión' : 'Sin lesiones'}</span></div>`;
    const E = evToday(); $('cEvt').innerHTML = `<b>HOY</b> ${esc(E.name)}<span>${esc(E.desc)}</span>`;
    const news = STORY.filter((p, i) => i < S.clues && (p[2] === 'n' || p[2] === 'e' || p[2] === 'f')).map(p => p[0]);
    $('cTick').textContent = (news.length ? news.slice(-6) : ['EMSAY busca a los mejores velocistas de Orbe', 'Recupera páginas perdidas para leer los titulares', 'Hoy: carrera del día en la ciclovía']).join('  ✦  ');
    $('dCh').hidden = S.ch.day === dayKey();
    $('dStory').hidden = S.readClues >= pagsDe(); $('dMis').hidden = !S.mis.some(m => (misDef(m.k).run ? m.best : m.prog) >= misDef(m.k).n[m.lvl] * 0.8);
    $('cEd').textContent = 'Nº ' + Math.max(1, Math.floor(S.bestDist / 1000) + 1);
    requestAnimationFrame(() => this.fit());
    $('dMent').hidden = !MENT.some(m => !S.ment[m.id] && (mentProg(S, m) >= m.n || S.coins >= m.price));
  },
  /* que el título nunca se salga de la pantalla (fuentes grandes del celular, pantallas angostas) */
  fit() { for (const el of document.querySelectorAll('.cover .mega.t1, .cover .mega.t2')) { el.style.fontSize = ''; let fs = parseFloat(getComputedStyle(el).fontSize), n = 0; while (el.scrollWidth > el.clientWidth + 1 && fs > 24 && n++ < 8) { fs *= Math.min(0.98, el.clientWidth / el.scrollWidth); el.style.fontSize = fs.toFixed(1) + 'px'; } }
    for (const el of document.querySelectorAll('.cover .cgrid span')) { el.style.fontSize = ''; const k = el.clientWidth / el.scrollWidth; if (k < 0.99) el.style.fontSize = Math.max(7.5, parseFloat(getComputedStyle(el).fontSize) * k - 0.2).toFixed(1) + 'px'; } PANT.cabe(); },
  ment() {
    const S = SV.S; $('mtWallet').innerHTML = this.wallet();
    $('mtBody').innerHTML = MENT.map(m => {
      const ok = S.ment[m.id], pr = mentProg(S, m), done = pr >= m.n;
      return `<div class="ment${ok ? ' ok' : ''}"><button class="av" data-act="mprof" data-arg="${m.id}" aria-label="Perfil de ${esc(m.name)}">${avatar(m)}</button><div class="nm">${esc(m.name)}</div><div class="hb">${esc(m.hab)} · ${esc(m.barrio || '')}</div><div class="ds">${esc(m.desc)}</div>
        <div class="fv">Favor: ${esc(m.favor)} · ${fmt(Math.min(pr, m.n))} / ${fmt(m.n)}</div><div class="bar2"><i><b style="width:${clamp(pr / m.n * 100, 0, 100).toFixed(0)}%"></b></i></div>
        <div class="row"><button class="btn gh" data-act="mprof" data-arg="${m.id}">Ver perfil</button>${ok ? '<b>✔ Aprendido</b>' : `<button class="btn pri" data-act="ment" data-arg="${m.id}:f"${done ? '' : ' disabled'}>${done ? '¡Reclamar!' : 'Favor pendiente'}</button><button class="btn" data-act="ment" data-arg="${m.id}:p">◉ ${fmt(m.price)}</button>`}</div></div>`;
    }).join('');
  },
  mprof(id) {
    const S = SV.S, m = MENT.find(x => x.id === id); if (!m) return; this.mcur = id;
    const ok = S.ment[m.id], pr = mentProg(S, m), done = pr >= m.n;
    $('mpBody').innerHTML = `<div class="mprof"><div class="av">${avatar(m)}</div><div><div class="nm">${esc(m.name)}</div><div class="bz">${esc(m.barrio || 'Orbe')}</div></div></div>
      <p class="mquote">«${esc(m.frase || '')}»</p><p style="line-height:1.45;margin:0 0 8px">${esc(m.bio || '')}</p>
      <div class="mfacts"><b>Enseña</b><span>${esc(m.hab)} · ${esc(m.desc)}</span><b>Su vehículo</b><span>${esc(m.vfav || '')}</span><b>Favor</b><span>${esc(m.favor)} (${fmt(Math.min(pr, m.n))} / ${fmt(m.n)})</span><b>Clase</b><span>◉ ${fmt(m.price)}</span></div>
      <div class="row" style="margin-top:10px">${ok ? '<b>✔ Ya aprendiste su habilidad</b>' : `<button class="btn pri" data-act="ment" data-arg="${m.id}:f"${done ? '' : ' disabled'}>${done ? '¡Reclamar favor!' : 'Favor pendiente'}</button><button class="btn" data-act="ment" data-arg="${m.id}:p">Pagar ◉ ${fmt(m.price)}</button>`}<button class="btn gh" data-act="closeMent">Cerrar</button></div>`;
    this.ov('oMent', 1);
  },
  garage() {
    const S = SV.S; $('gWallet').innerHTML = this.wallet();
    const v = VEHI[this.preview || S.veh]; $('gName').textContent = v.name;
    for (const b of $('gTabs').children) b.classList.toggle('on', b.dataset.arg === this.gtab);
    let h = '';
    if (this.gtab === 'veh') {
      h = `<div class="pcard" style="margin-bottom:12px"><div class="rk">♥</div><div class="nm">Tu cuerpo<span>${S.inj ? '<b class="inj">' + '🩹'.repeat(S.inj) + ' −' + S.inj * 12 + ' % aliento</b>' : 'sano'}</span></div>${this.bars(S)}<div style="grid-column:span 2">El físico crece a pie y con vehículos de fuerza; la habilidad, con trucos y barandas.${S.inj ? ' <button class="btn" style="font-size:15px;min-height:32px;padding:2px 10px" data-act="heal">Botiquín ◉ 250</button>' : ''}</div></div>` + '<div class="cards">' + VEH.map(v => {
        const own = tieneV(v.id), sel = S.veh === v.id;
        const st = (n, x, a = 0.55, b = 0.75) => `<div class="stat">${n}<i style="--v:${Math.round(clamp((x - a) / b, 0.08, 1) * 100)}%"></i></div>`;
        return `<button class="card${sel ? ' sel' : ''}" data-act="veh" data-arg="${v.id}">${sel ? '<span class="tag">EN USO</span>' : ''}${MINI.vista('v', v.id)}<span class="nm">${esc(v.name)}</span><span class="ds"><span class="vkind">${KIND[v.kind]}</span>${v.street ? '<span class="vkind">Calle</span>' : ''}${esc(v.desc)}</span>${st('Vel', v.spd)}${st('Impulso', v.boost, 2, 8)}${st('Salto', v.jmp, 0.4, 0.8)}${st('Manejo', v.hnd, 0.7, 0.65)}<span class="ds"><b>★ ${esc(v.perk)}</b></span><span class="pr">${own ? (sel ? '✔ Seleccionado' : 'Toca para usar') : v.id === 'jetpack' ? '🎓 Capitana Cometa · ◉ ' + fmt(v.price) : '◉ ' + fmt(v.price)}</span></button>`;
      }).join('') + '</div>';
    } else if (this.gtab === 'cos') {
      const N = { piel: 'Tu personaje · piel', pelo: 'Tu personaje · peinado', casco: 'Casco', ropa: 'Ropa', pintura: 'Pintura del vehículo', estela: 'Estela', mascota: 'Mascota (atrapa monedas del carril vecino)', cara: 'Cara', espalda: 'Espalda', camara: 'Cámara: otra forma de mirar la calle', tinta: 'Tinta: cómo se dibuja Orbe' };
      for (const cat of ['tinta', 'camara', 'casco', 'cara', 'espalda', 'ropa', 'pelo', 'piel', 'pintura', 'estela', 'mascota']) {
        h += `<div class="cat">${N[cat]}</div><div class="cards">` + COS[cat].map(c => {
          const own = tieneC(c.id), sel = S.cos[cat] === c.id;
          const sw = cat === 'ropa' ? `linear-gradient(90deg,${c.a} 50%,${c.b} 50%)` : swatch(c);
          return `<button class="card${sel ? ' sel' : ''}" data-act="cos" data-arg="${c.id}">${sel ? '<span class="tag">PUESTO</span>' : ''}${c.k ? MINI.vista('t', c.id) : MINI.con(c) && (c.c || c.a) ? MINI.vista('c', c.id) : `<span class="sw" style="background:${sw}"></span>`}<span class="nm" style="font-size:18px">${esc(c.name)}</span><span class="pr">${own ? (sel ? '✔ Puesto' : 'Toca para usar') : priceTxt(c)}</span></button>`;
        }).join('') + '</div>';
      }
    } else {
      const V = VEHI[S.veh], VU = vupDe(S.veh) || {};
      h = `<div class="cat">Mejoras de tu ${esc(V.name)}</div><div class="cards">` + VUP.map(q => { const lv = VU[q[0]] || 0, max = lv >= 5; return `<button class="card" data-act="vup" data-arg="${q[0]}"><span class="nm ci">${ICO.svg({ v: 'ruedaI', b: 'rayo', h: 'metros' }[q[0]])}<span>${esc(q[1])}</span></span><span class="ds">${'■'.repeat(lv)}${'□'.repeat(5 - lv)} · +${q[2] * lv} %</span><span class="ds">${esc(q[3])}</span><span class="pr">${max ? 'MÁXIMO' : '◉ ' + fmt(vupCost(V, lv))}</span></button>`; }).join('') + '</div><div class="cat">Mejoras generales</div>' +
      '<div class="cards">' + UPG.map(u => {
        const lv = upDe()[u.id] || 0, max = lv >= 5, pr = UPC[lv];
        const eff = u.id === 'gift' ? `Suerte +${lv * 3}%` : u.pct ? `+${u.per * lv} %` : `${(u.base + u.per * lv).toFixed(1).replace('.0', '')} s`;
        return `<button class="card" data-act="upg" data-arg="${u.id}"><span class="nm ci">${ICO.svg(UICO[u.id])}<span>${esc(u.name)}</span></span><span class="ds">${'■'.repeat(lv)}${'□'.repeat(5 - lv)} · ${eff}</span><span class="pr">${max ? 'MÁXIMO' : '◉ ' + fmt(pr)}</span></button>`;
      }).join('') + '</div>';
    }
    $('gBody').innerHTML = h; MINI.llena($('gBody'));
  },
  rank() {
    const S = SV.S, rk = rankOf(S.xp), nx = RANKXP[rk + 1], cur = RANKXP[rk], pct = nx ? (S.xp - cur) / (nx - cur) * 100 : 100;
    $('rCard').innerHTML = `<div class="rkcard"><div class="rkn">${rk + 1}</div><div class="rkt"><div class="pag">Rango</div><div class="mega">${esc(RANKS[rk])}</div><div class="xpbar"><i style="width:${pct.toFixed(1)}%"></i></div><div class="pag" style="margin-top:4px">${fmt(S.xp)} XP${nx ? ' / ' + fmt(nx) : ' · ¡máximo!'} · Puntos ×${(1 + 0.25 * rk).toFixed(2)}</div></div></div>`;
    for (const b of $('rTabs').children) b.classList.toggle('on', b.dataset.arg === this.rtab);
    let h = '<div class="list">';
    if (this.rtab === 'city') {
      const L = CITY.map(c => ({ n: c[0], v: c[1] })); L.push({ n: 'Tú', v: S.best, me: 1 }); L.sort((a, b) => b.v - a.v);
      L.forEach((x, i) => { h += `<div class="li${x.me ? ' me' : ''}"><span class="p">${i + 1}</span><span class="n">${esc(x.n)}${x.me ? ' <small>' + esc(RANKS[rk]) + ' · tu mejor partida</small>' : ''}</span><span class="v">${fmt(x.v)}</span></div>`; });
    } else {
      const R2 = S.runs.slice().sort((a, b) => b.score - a.score).slice(0, 10);
      if (!R2.length) h += '<div class="li"><span class="n">Aún no hay partidas. ¡A rodar!</span></div>';
      R2.forEach((r, i) => { h += `<div class="li"><span class="p">${i + 1}</span><span class="n">${fmt(r.score)} pts<small>${fmt(r.dist)} m · ${esc((VEHI[r.veh] || VEH[0]).name)} · ${esc((r.d || '').slice(0, 10))}</small></span><span class="v">◉ ${fmt(r.coins)}</span></div>`; });
      h += `</div><div class="film" style="margin-top:14px">Partidas: ${fmt(S.tot.runs)} · Distancia total: ${fmt(S.tot.dist)} m<br>Monedas totales: ${fmt(S.tot.coins)} · Tiempo: ${Math.round(S.tot.time / 60)} min<br>Récord de distancia: ${fmt(S.bestDist)} m</div><div>`;
    }
    $('rBody').innerHTML = h + '</div>';
  },
  stab: 'all',
  story() {
    const S = SV.S, tb = this.stab, nC = pagsDe();
    $('stLede').textContent = nC >= STORY.length ? '¡Hemeroteca completa! Recuperaste todas las páginas. Don Gustavo estaría orgulloso.' : `Has recuperado ${S.clues} de ${STORY.length} páginas. Búscalas en la ciclovía: brillan en verde menta.`;
    $('stTabs').innerHTML = [['all', 'Todas']].concat(Object.entries(SECT)).map(x => `<button class="${tb === x[0] ? 'on' : ''}" data-act="stab" data-arg="${x[0]}">${x[1]}</button>`).join('');
    $('stGrid').innerHTML = STORY.map((p, i) => tb !== 'all' && p[2] !== tb ? '' : i < nC ? `<button class="ptile" data-act="read" data-arg="${i}"><span class="sc">${SECT[p[2]]}</span><span class="k">Nº${i + 1}</span><span class="g" data-nt>${ICO.svg({ h: 'mundo', f: 'corona', n: 'diario', l: 'revista', e: 'bandera', d: 'poster' }[p[2]])}</span><span class="t">${esc(p[0])}</span></button>` : `<div class="ptile lock"><span class="sc">${SECT[p[2]]}</span><span class="k">?</span><span class="t">Página ${i + 1}</span></div>`).join('');
  },
  read(i) {
    const p = STORY[i]; if (!p) return; $('rdN').textContent = SECT[p[2]].toUpperCase() + ' · ' + (i + 1) + ' / ' + STORY.length; $('rdT').textContent = p[0]; $('rdX').textContent = p[1];
    SV.S.readClues = Math.max(SV.S.readClues, i + 1); SV.save(); this.ov('oRead', 1);
  },
  ach() {
    const S = SV.S, n = ACH.filter(a => S.ach[a[0]]).length;
    $('achN').textContent = n + ' / ' + ACH.length;
    $('achBody').innerHTML = ACH.map((a, i) => { const ok = S.ach[a[0]]; return `<div class="ach${ok ? ' ok' : ''}" style="--r:${((i * 37) % 9 - 4) * 0.7}deg"><b>${ok ? '★' : '?'}</b><span class="nm">${esc(a[1])}</span><span class="ds">${esc(a[2])}</span><span class="rw">✦ ${a[3]}${a[5] ? ' + ' + esc(COSI[a[5]].name) : ''}</span></div>`; }).join('');
  },
  missions() {
    const S = SV.S;
    $('mBody').innerHTML = S.mis.map(m => {
      const d = misDef(m.k), tg = d.n[m.lvl], cur = d.run ? m.best : m.prog, pct = clamp(cur / tg, 0, 1) * 100;
      return `<div class="mis"><div class="t">${esc(misText(m))}</div><div class="bar"><i style="width:${pct.toFixed(1)}%"></i></div><div class="r"><span>${d.run ? 'Mejor: ' : ''}${fmt(Math.max(0, cur))} / ${fmt(tg)}</span><span>◉ ${MREW[m.lvl]} · ${MXP[m.lvl]} XP</span></div></div>`;
    }).join('') + `<p style="font-family:var(--fs);font-style:italic">Misiones cumplidas: ${S.misDone}. Cada 3 misiones ganas ✦ 1 estrella.</p>`;
  },
  settings() {
    const S = SV.S, t = (k, on, lab, sub) => `<div class="opt"><span>${lab}${sub ? '<small>' + sub + '</small>' : ''}</span><button class="tg${on ? ' on' : ''}" data-act="set" data-arg="${k}">${on ? 'SÍ' : 'NO'}</button></div>`;
    const q = ['auto', 'alta', 'baja'].map(x => `<button class="${S.set.q === x ? 'on' : ''}" data-act="qual" data-arg="${x}">${x}</button>`).join('');
    $('setBody').innerHTML = idiomaSel() + t('comic', S.set.comic, 'Estética de cómic', 'Tinta, semitono y papel. Cámbiala en Garaje → Estilo') + t('sfx', S.set.sfx, 'Efectos de sonido') + t('music', S.set.music, 'Música') + t('vib', S.set.vib, 'Vibración', 'En celulares compatibles') + (PANT.nativo() || !matchMedia('(pointer:coarse)').matches ? '' : t('full', S.set.full, 'Pantalla completa', 'Al jugar, esconde la barra del navegador')) + t('fps', S.set.fps, 'Mostrar FPS') + t('lh', S.set.lh, 'Modo zurdo', 'Botón ⚡ IMPULSO a la izquierda') + t('hora', S.set.hora, 'Hora real', 'El cielo de Orbe sigue la hora de tu celular: atardecer y noche') +
      `<div class="opt"><span>Calidad gráfica<small>Auto ajusta según tu celular</small></span><div class="seg">${q}</div></div>
      <div class="opt"><span>Banda sonora<small>Mezcla: cada temporada y cada barrio con su tema. O solo rock, o solo electrónica</small></span><div class="seg">${[['mix', 'Mezcla'], ['rock', 'Rock'], ['electro', 'Electro']].map(x => `<button class="${S.set.mus === x[0] ? 'on' : ''}" data-act="mus" data-arg="${x[0]}">${x[1]}</button>`).join('')}</div></div>
      <div class="opt disco"><span>Tocadiscos<small>Doce temas propios. Cada temporada tiene el suyo: toca uno para oírlo</small></span><div class="row">${TEMP.map((T, i) => T.t).concat(['Portada', 'El final']).map((n, i) => `<button class="chip${AU.forz === i ? ' on' : ''}" data-act="tema" data-arg="${i}">${AU.forz === i ? '■' : '▶'} ${esc(n)}</button>`).join('')}</div></div>
      <div class="opt"><span>Controles<small>Desliza ← → ↑ ↓ · Botones: ⚡ impulso, ■ freno, ✉ entregas · Teclado: flechas/WASD, espacio salta, F o Shift impulso, X freno, Q y E entregan, P pausa</small></span></div>
      <div class="opt"><span>Reto de un amigo<small>${S.reto.day === dayKey() && S.reto.d ? 'Hoy: llegar a ' + fmt(S.reto.d) + ' m en ★ Carrera del día' : 'Escribe su código de 6 letras (vale solo el mismo día)'}</small></span><span class="rin"><input id="retoIn" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Código de reto" placeholder="ABC234"><button class="tg" data-act="reto">OK</button></span></div>
      <div class="opt"><span>Tutorial<small>Volver a ver los gestos básicos</small></span><button class="tg" data-act="tut">VER</button></div>
      <div class="cat" style="color:#2b2112">Mis partidas (${S.runs.length})</div>
      <div class="row"><button class="btn" data-act="exp">Exportar .json</button><button class="btn" data-act="csv">Exportar .csv</button><button class="btn gh" data-act="imp">Importar</button></div>
      <div class="cat" style="color:#2b2112">Zona peligrosa</div><button class="btn red" data-act="reset">Borrar progreso</button>
      <div class="film" style="margin-top:16px;--fc:#1b4459">RUN SCOOTER v${VERSION} · juego sin internet<br>Ciudad de Orbe · editorial EMSAY<br>Motor 3D propio · sin librerías · sin internet<br>Alegreya Sans © The Alegreya Sans Project Authors · SIL OFL 1.1</div>`;
  },
  hud: { s: -1, c: -1, d: -1, m: '', pk: '', b: -1, sl: 99, dl: '', en: -1, top: '' },
  updHud(g) {
    const H = this.hud, P = g.p; nivHud(g); const sc = Math.floor(g.score), c = g.coinsRun, d = Math.floor(P.s);
    if (sc !== H.s) { H.s = sc; $('hScore').textContent = fmt(sc); }
    if (c !== H.c) { H.c = c; $('hCoins').textContent = fmt(c); }
    const wd = SV.S.word, wg = wd.day === dayKey() ? wd.got : ''; if (wg !== H.w) { H.w = wg; $('hWord').innerHTML = 'EMSAY'.split('').map((ch, i) => `<i class="${i < wg.length ? 'on' : ''}">${ch}</i>`).join(''); }
    const dl = g.deliv + ':' + g.dStreak; if (dl !== H.dl) { H.dl = dl; const el = $('hDel'); el.hidden = !g.deliv; el.innerHTML = `✉ <b>${g.deliv}</b>${g.dStreak > 1 ? ' <small>racha ×' + g.dStreak + '</small>' : ''}`; }
    if (g.dest !== H.dst) { H.dst = g.dest; const el = $('hDest'); el.hidden = !(g.ped && g.dest >= 0); if (!el.hidden) el.innerHTML = `📦 Pedido para <b>${esc(zShort(ZONES[g.dest]))}</b>`; }
    const CN = g.corners.find(c => !c.done && c.s - P.s < 150 && c.s - P.s > -2), sel = P.lane === 0 ? 'l' : P.lane === 3 ? 'r' : 's', ck = CN ? CN.s + sel + g.dest : '';
    if (ck !== H.ck) { H.ck = ck; const el = $('hCorner'); el.hidden = !CN;
      if (CN) { const nm = b => b.n === 1 ? 'callejón · 1 carril' : 'calle · 2 carriles';
        const pk = b => g.ped && b.z === g.dest ? '📦 ' : '';
        el.innerHTML = `<div class="cb l${sel === 'l' ? ' on' : ''}"><b>${pk(CN.L)}${esc(zShort(ZONES[CN.L.z]))}</b><small>${nm(CN.L)}</small></div><div class="cb s${sel === 's' ? ' on' : ''}"><b>SIGUE</b><small>${esc(zShort(ZONES[CN.z]))}</small></div><div class="cb r${sel === 'r' ? ' on' : ''}"><b>${pk(CN.R)}${esc(zShort(ZONES[CN.R.z]))}</b><small>${nm(CN.R)}</small></div>`; } }
    if (g.free) { const dk = g.drI + ':' + Math.floor(g.drCur * 10); if (dk !== H.dk) { H.dk = dk; const A = drillAt(g, g.drI), D = A.D, el = $('hDrill'); el.hidden = false; el.style.setProperty('--p', (g.drP * 100).toFixed(0) + '%');
      el.innerHTML = `${A.cl ? '🎓 ' + esc(MENT.find(m => m.id === g.clase).name.toUpperCase()) + ' ' + (g.drI + 1) + '/' + CLASE[g.clase].length : '🎯 RETO ' + (g.drI + 1)} · ${esc(drillTxt(D, g.drNeed))} <small>${D.k === 'combo' ? '×' + g.combo.toFixed(1) : fmtN(Math.min(g.drCur, g.drNeed))}/${D.k === 'combo' ? g.drNeed.toFixed(1) : fmtN(g.drNeed)}</small>`; } }
    if (d !== H.d) { H.d = d; $('hDist').textContent = fmt(d) + ' M · ED. ' + (g.edition + 1); }
    const b = Math.round(P.boost * 40); if (b !== H.b) { H.b = b; $('bbF').style.setProperty('--o', (113 * (1 - b / 40)).toFixed(1)); }
    const sl = Math.round(P.sl * 100); if (sl !== H.sl) { H.sl = sl; const el = $('hSlope'); el.hidden = Math.abs(sl) < 3; el.className = 'slope ' + (sl > 0 ? 'up' : 'dn'); el.textContent = (sl > 0 ? '▲ SUBIDA ' : '▼ BAJADA ') + Math.abs(sl) + ' %'; }
    const en = Math.round(P.en / Math.max(g.enMax, 0.01) * 25); if (en !== H.en) { H.en = en; $('enF').style.width = (en * 4) + '%'; $('enF').parentNode.parentNode.classList.toggle('low', en < 5); }
    // avisos: semáforo, policía, animales, bajada, vía angosta, rival y estilo
    let lt = '', ltc = '', pol = '', warn = '', riv = '', combo = g.combo > 1.05 ? 'ESTILO ×' + g.combo.toFixed(1) : '';
    for (const X of g.xs) { const dC = X.s - P.s; if (X.pass || dC > 95 || dC < 0) continue; const st = lightAt(X, g.t); ltc = st === 2 ? 'r' : st === 1 ? 'y' : ''; lt = (st === 2 ? 'ROJO · FRENA' : st === 1 ? 'AMARILLO' : 'VERDE · SIGUE') + ' · ' + Math.round(dC / 5) * 5 + ' m'; }
    if (g.pol) pol = g.pol.k === 'pol' ? '🚓 POLICÍA A ' + Math.round(g.pol.d) + ' m' : '🐕 ¡PERRO! acelera o frena';
    for (const c of g.crs) if (!c.done && c.s - P.s > 0 && c.s - P.s < 60 && c.t0 >= 0) warn = '⚠ ANIMAL CRUZANDO';
    if (!warn && P.over > 0.4) warn = '⚠ ¡FRENA EN LA BAJADA!';
    const nN = g.nars.find(n => n.a - P.s > 0 && n.a - P.s < 55);
    if (!warn && nN) warn = '⚠ VÍA ANGOSTA · carril' + (nN.open.length > 1 ? 'es ' : ' ') + nN.open.map(l => l + 1).join(' y ');
    if (!warn && P.inPark) warn = g.rested ? '🌳 PARQUE · trucos ×2' : '🌳 PARQUE · trucos ×2 · frena para descansar';
    if (!warn) { const f = g.forks.find(f => f.a - P.s > -4 && f.a - P.s < 75); if (f) warn = f.dl ? '⑂ ⚡ IMPULSO ◀ · ▶ ✉ ENTREGAS' : '⑂ ✉ ENTREGAS ◀ · ▶ ⚡ IMPULSO'; }
    if (g.riv) { const gp = g.riv.s - P.s; riv = '🏁 ' + g.riv.name + (gp > 0 ? ' +' + Math.round(gp) + ' m' : ' detrás'); }
    const top = lt + '|' + ltc + '|' + pol + '|' + warn + '|' + riv + '|' + combo;
    if (top !== H.top) { H.top = top; const set = (id, t, cl) => { const el = $(id); el.hidden = !t; if (t) { if (id === 'hLight') { el.className = 'lt ' + cl; el.innerHTML = '<i></i>' + t; } else el.textContent = t; } }; set('hLight', lt, ltc); set('hPol', pol); set('hWarn', warn); set('hRiv', riv); set('hCombo', combo); }
    // botones de entrega: aparecen cuando hay un buzón, casita, muro o kiosco a tiro
    for (const sd of [-1, 1]) {
      let d = null; for (const q of g.dels) { if (q.done || q.miss || q.side !== sd) continue; const a = q.s - P.s; if (a < -2.5 || a > (g.perks.brazo ? 28 : 22)) continue; if (!d || q.s < d.s) d = q; }
      const el = $(sd < 0 ? 'bDelL' : 'bDelR'), key = d ? d.k + (d.s - P.s >= 2 && d.s - P.s <= 9.5 ? '!' : '') : '';
      if (key !== el._k) { el._k = key; el.hidden = !d; if (d) { el.querySelector('.ic').innerHTML = DSVG[d.k]; el.querySelector('small').textContent = key.endsWith('!') ? '¡YA!' : DNAME[d.k]; el.style.setProperty('--dc', DCOLS[d.k]); el.classList.toggle('ok', key.endsWith('!')); } }
      if (d) el.style.setProperty('--o', (113 * clamp((d.s - P.s) / 22, 0, 1)).toFixed(0));
    }
    const m = '×' + (g.mult * (P.x2 > 0 ? 2 : 1) * (g.veh.id === 'bike' ? 1.15 : 1) * (1 + 0.5 * P.boost)).toFixed(2).replace(/\.?0+$/, '');
    if (m !== H.m) { H.m = m; $('hMult').textContent = m; }
    const pw = [['magnet', 'IMÁN', '#cf5a2e'], ['turbo', 'TURBO', '#d9a52f'], ['x2', '×2', '#b5402f'], ['glide', 'PARAGUAS', '#8fae7d']].filter(p => P[p[0]] > 0);
    const pk = pw.map(p => p[0]).join() + (P.shield ? 'S' : '');
    if (pk !== H.pk) { H.pk = pk; $('hPow').innerHTML = pw.map(p => `<div class="pw" style="--c:${p[2]}"><span>${p[1]}</span><i><b id="pb-${p[0]}"></b></i></div>`).join('') + (P.shield ? '<div class="pw" style="--c:#6f9fa8"><span>✔ CASCO</span></div>' : ''); }
    for (const p of pw) { const el = $('pb-' + p[0]); if (el) el.style.width = (P[p[0]] / g.dur[p[0]] * 100).toFixed(1) + '%'; }
    $('hStum').hidden = !(P.stumble > 0 && P.alive);
  },
  pop(txt, cls = '') { const el = $('hPop'); el.className = ''; el.textContent = txt; cancelAnimationFrame(this._pr); this._pr = requestAnimationFrame(() => { el.className = 'pop ' + cls; }); },   /* (2.6) sin forzar reflow */
  banner(ed, zi) { const z = ZONES[zi == null ? ed % ZONES.length : zi]; setTimeout(() => { this.bsub = ''; }, 0); $('hBanner').innerHTML = `<div class="banner"><div class="sp">Edición ${ed + 1}${RAINY(ed) ? ' · ☂ lluvia' : ''}${this.bsub ? ' · ' + this.bsub : ''}</div><div class="mega">${esc(z.name)}</div></div>`; },
  mapa() {   /* mapa de barrios descubiertos y pedidos entregados */
    const S = SV.S, M = S.orbe.zv, all = ZSEQ.concat(ZRUTA), n = all.filter(z => M[z]).length;
    $('mapaIn').innerHTML = `<p class="kick" style="font-size:18px;margin:0 0 8px">Descubriste ${n} de ${all.length} barrios · 📦 ${fmt(S.orbe.ped)} pedidos</p><div class="mapa">${all.map(z => { const Z = ZONES[z], v = M[z] | 0; return `<div class="mz${v ? ' on' : ''}"><b>${v ? esc(Z.name) : '? ? ?'}</b><small>${v ? v + (v === 1 ? ' visita' : ' visitas') : 'dobla en una esquina'}</small></div>`; }).join('')}</div><p style="font-size:13px;margin:8px 0">Cada barrio nuevo da ◉ 50. El pedido dice a qué barrio ir: en las esquinas, busca la calle marcada.</p><button class="btn pri" data-act="closeMapa">Cerrar</button>`;
    this.ov('oMapa', 1);
  },
  tut(i) { const T = TUT[i]; const el = $('hTut'); if (i < 0 || !T) { el.hidden = true; return; } el.innerHTML = `<b>${T.msg}</b><small>${esc(T.pc)}</small>`; el.hidden = false; }
};

/* ---- exportar / importar ---- */
async function saveFile(name, text, mime) {
  const P = window.Capacitor && window.Capacitor.Plugins;
  if (P && P.Filesystem) {
    try {
      await P.Filesystem.writeFile({ path: name, data: text, directory: 'CACHE', encoding: 'utf8' });
      const u = await P.Filesystem.getUri({ path: name, directory: 'CACHE' });
      if (P.Share) await P.Share.share({ title: name, url: u.uri, dialogTitle: tr('Guardar partidas') });
      return true;
    } catch (e) { /* cae al método web */ }
  }
  const blob = new Blob([text], { type: mime });
  try {
    const f = new File([blob], name, { type: mime });
    if (navigator.canShare && navigator.canShare({ files: [f] }) && matchMedia('(pointer:coarse)').matches) { await navigator.share({ files: [f], title: name }); return true; }
  } catch (e) { if (e && e.name === 'AbortError') return false; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000); return true;
}
function exportJSON() { const S = SV.S; return JSON.stringify({ app: 'Run Scooter', version: VERSION, exportado: new Date().toISOString(), partidas: S.runs, perfil: S }, null, 1); }
function exportCSV() {
  const K = ['d', 'ch', 'deliv', 'perf', 'duels', 'civic', 'veh', 'dist', 'score', 'coins', 'stars', 'clues', 'gifts', 'jumps', 'ducks', 'tricks', 'powers', 'trucks', 'ed', 'rev', 'time', 'cause', 'seed'];
  const H = ['fecha', 'carrera_dia', 'entregas', 'perfectas', 'duelos', 'semaforos', 'vehiculo', 'metros', 'puntos', 'monedas', 'estrellas', 'paginas', 'regalos', 'saltos', 'agachadas', 'trucos', 'poderes', 'furgones', 'edicion', 'revivir', 'segundos', 'causa', 'semilla'];
  return [H.join(';')].concat(SV.S.runs.map(r => K.map(k => '"' + String(r[k] == null ? '' : r[k]).replace(/"/g, '""') + '"').join(';'))).join('\n');
}
function importJSON(text) {   /* (2.6, seguridad) tamaño máximo, sin claves peligrosas y solo campos conocidos (merge) */
  if (typeof text !== 'string' || text.length > 2e6) return false;
  let o; try { o = JSON.parse(text, (k, v) => (k === '__proto__' || k === 'constructor' || k === 'prototype') ? undefined : v); } catch (e) { return false; }
  const p = o && typeof o === 'object' && o.perfil ? o.perfil : o; if (!p || typeof p !== 'object' || p.v !== 1 || typeof p.coins !== 'number' || !Number.isFinite(p.coins)) return false;
  const A = SV.S, caja = [A.sinAvisos, A.abierto, A.llaves, A.txs]; SV.S = SV.merge(SV.def(), p); if (CANAL === 'movil') [SV.S.sinAvisos, SV.S.abierto, SV.S.llaves, SV.S.txs] = caja; /* lo comprado vive en la tienda, no en el archivo */ SV.fix(); SV.save(); return true;
}
