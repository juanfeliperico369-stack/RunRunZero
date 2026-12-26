/* ===== (3.0) EL TABLERO · flujo de los cien niveles ===== */
const nivMax = () => Math.min(100, SV.S.camp.n), nivOk = n => n >= 1 && n <= 100 && (n <= SV.S.camp.n || !!SV.S.abierto), nivHecho = n => !!SV.S.camp.hist['n' + n];
function nivSet(n) { const C = SV.S.camp; if (C.pn !== n) { C.pn = n; C.p0 = C.p1 = C.p2 = 0; } }
const probTxt = p => p.k === 'guia' ? 'Llega antes que tu guía a los ' + fmt(p.n) + ' m' : (p.run ? misDef(p.k).t : misDef(p.k).t.replace(/ en una (sola )?partida/, '')).replace('{n}', fmt(p.n));
const probVal = (p, g, base) => { if (base >= p.n) return p.n; if (p.k === 'guia') return g.guia && g.guia.win ? p.n : 0; const v = misVal(p.k, g); return Math.min(p.n, Math.floor(p.run ? Math.max(base, v) : base + v)); };
/* preparar la partida de un nivel (lo llama startRun) */
function nivOpts(n, NO) {
  const S = SV.S, L = NIV[n], q = L.giro; nivSet(n); NO.zs = L.zs; NO.evt = q.ev || ''; if (L.s === 7) NO.ruta = 1;
  if (q.pr) { NO.veh = q.pr; NO.vup = vupDe(q.pr); }
  return L;
}
function nivClima(L) { const q = L ? L.giro : {}; LLUEVE.on = L ? (q.ll ? 1 : -1) : 0; RN.nocheF = q.no ? 1 : 0; RN.nieblaF = q.ni ? 1 : 0; RN.hr = null; }
function nivArranca(g, L) {
  g.niv = L; g.nivP = [SV.S.camp.p0, SV.S.camp.p1, SV.S.camp.p2]; g.nivOk = L.p.map((p, i) => g.nivP[i] >= p.n);
  if (L.boss) { const G0 = guiaDe(TEMP[L.s].guia); g.guia = { name: G0.name, s: 16, x: LX(1), y: 0, lane: 1, v: 8, k: 0.965 + 0.006 * L.s, d: L.p[0].n, col: hex(G0.col), lc: 2 }; g.nextRiv = 1e12; }
}
function guiaStep(g, dt) {
  const q = g.guia; if (!q || q.fin) return; const gap = q.s - g.p.s;
  q.v = lerp(q.v, vEst(g, q.s) * q.k * (gap > 40 ? 0.84 : gap > 24 ? 0.94 : gap < -18 ? 1.07 : 1), Math.min(1, dt * 1.4)); q.s += q.v * dt; q.lc -= dt;
  if (q.lc <= 0) { q.lc = 1.4 + Math.random() * 2.4; q.lane = clamp(q.lane + (Math.random() < 0.5 ? -1 : 1), 0, 3); if (Math.abs(gap) < 5 && q.lane === g.p.lane) q.lane = (q.lane + 2) % 4; } q.x = lerp(q.x, LX(q.lane), Math.min(1, dt * 5)); g.ghostQ = q;
  if (g.p.s >= q.d && g.p.s >= q.s) { q.fin = q.win = 1; g.ghostQ = null; AU.sfx('rank'); UI.pop('👑 ¡Le ganaste a ' + q.name + '!'); }
  else if (q.s >= q.d) { q.fin = 1; if (g.nivOk[0]) return; g.perdio = 1; UI.toast('👑 ' + q.name + ' llegó primero. ¡Revancha!', 'm'); setTimeout(() => { if (mode === 'play' && G === g) endRun(); }, 1100); }
}
/* revisar problemas: cada 0,3 s y al terminar */
function nivTick(g, fin) {
  const L = g.niv, C = SV.S.camp; if (!L || g.win) return; let ok = 0;
  L.p.forEach((p, i) => { const v = probVal(p, g, g.nivP[i]); g.nivV = g.nivV || []; g.nivV[i] = v; if (v >= p.n) { ok++; if (!g.nivOk[i]) { g.nivOk[i] = true; C['p' + i] = p.n; SV.save(); AU.sfx('combo'); UI.pop(MICO[p.k] + ' ¡Resuelto!'); } } else if (fin) C['p' + i] = p.run || p.k === 'guia' ? g.nivP[i] : v; });
  if (ok === 3) nivGana(g); return ok;
}
function nivHud(g) {
  const el = $('hNiv'), L = g.niv; if (!L) { if (!el.hidden) el.hidden = true; return; }
  const V = g.nivV || g.nivP, k = L.n + '|' + V.join() + '|' + (g.guia && !g.guia.fin ? Math.round((g.guia.s - g.p.s) / 2) : ''); if (k === g._nk) return; g._nk = k; el.hidden = false;
  el.innerHTML = L.p.map((p, i) => { const ok = V[i] >= p.n, c = p.k === 'guia' ? (ok ? '' : g.guia ? (g.guia.s > g.p.s ? '+' : '−') + Math.abs(Math.round(g.guia.s - g.p.s)) + ' m' : '') : fmt(V[i]) + '/' + fmt(p.n); return `<div class="${ok ? 'ok' : ''}" style="--p:${Math.round(V[i] / p.n * 100)}%"><i data-nt>${ok ? '✔' : ICO.deReto(p.k)}</i><span>${ok ? '' : c}</span></div>`; }).join('');
}
function nivGana(g) {
  const S = SV.S, C = S.camp, L = g.niv, n = L.n, prim = !nivHecho(n); g.win = 1; C.p0 = C.p1 = C.p2 = 0; C.pn = 0; C.hist['n' + n] = 1; if (n >= C.n) C.n = n + 1;
  endRun(true); const dados = [];
  if (prim) {
    for (const r of REW[n]) { const own = r.v ? S.owned[r.v] : S.ownedCos[r.c]; if (own) S.coins += 200; else if (r.v) S.owned[r.v] = 1; else S.ownedCos[r.c] = 1; dados.push([r, !!own]); }
    S.coins += rewCoins(n); if (S.clues < STORY.length) S.clues++;
    if (L.boss) { S.stars += 5; const m = MENT.find(x => x.id === TEMP[L.s].guia); if (m) S.ment[m.id] = 1; }
    if (n === 100) { darTodo(); C.fin = 1; }
  }
  checkAch(null); SV.save(); AU.sfx('rank'); vib([40, 60, 120]); setTimeout(() => { if (G === g && mode === 'over') UI.nivel(L, dados, prim); }, 700);
}
const swatch = c => c.cat === 'ropa' ? `linear-gradient(90deg,${c.a} 50%,${c.b} 50%)` : c.cat === 'tinta' && c.k ? `radial-gradient(circle,${c.a} 34%,transparent 36%) 0 0/9px 9px,linear-gradient(90deg,${c.b} 60%,${c.c} 60%)` : c.c || '#111';
const CATN = { piel: 'Piel', pelo: 'Peinado', casco: 'Casco', cara: 'Cara', ropa: 'Ropa', espalda: 'Espalda', pintura: 'Pintura', estela: 'Estela', mascota: 'Mascota', tinta: 'Tinta', camara: 'Cámara' };
const premio = (r, own) => { const c = r.c && COSI[r.c]; return `<div class="prem${own ? ' ya' : ''}">${!c ? (r.v ? MINI.vista('v', r.v, 'pm') : `<span class="sw" style="background:var(--amb)">🛴</span>`) : c.k ? MINI.vista('t', c.id, 'pm') : MINI.con(c) && (c.c || c.a) ? MINI.vista('c', c.id, 'pm') : `<span class="sw" style="background:${swatch(c)}"></span>`}<small>${c ? CATN[c.cat] : 'Vehículo'}</small><b>${esc(rewTxt(r))}</b>${own ? '<em>Ya lo tenías · ◉ 200</em>' : ''}</div>`; };

UI.nivel = function (L, dados, prim) {
  const T = TEMP[L.s], g0 = guiaDe(T.guia), sig = L.n < 100 ? NIV[L.n + 1] : null;
  $('nvBody').innerHTML = `<div class="nvh"><svg viewBox="0 0 320 130">${COMIC.boom(L.n === 100 ? '¡Nº 1!' : '¡' + L.n + '!', T.col[1], 160, 64, 1.25)}</svg></div>
    <h2 class="mega tit">${esc(L.t)}</h2><div class="pto"><span>${puesto(L.n) + 1}</span><b>▲</b><span class="k">${puesto(L.n)}</span><small>Tu puesto en el Tablero</small></div>
    ${L.boss ? `<div class="dicho"><div class="av">${avatar(g0)}</div><p class="globo der">${esc(T.gana)}</p></div>` : ''}
    ${prim ? `<div class="prems">${dados.map(d => premio(d[0], d[1])).join('')}</div><p class="mini">◉ +${fmt(rewCoins(L.n))}${L.boss ? ' · ✦ +5' : ''} · 📰 +1</p>` : ''}
    <div class="cbtns" style="margin:10px auto 0"><button class="btn pri big" data-act="nivSig" data-arg="${L.n}">${sig ? 'Siguiente ▶' : 'El final ▶'}</button><div class="cgrid"><button class="btn" data-act="go" data-arg="sNiv">Tablero</button><button class="btn red" data-act="share">📲 Compartir</button></div></div>`;
  UI.ov('oNivel', 1);
};
/* antes de salir: el titular, los tres problemas, el giro y el premio */
UI.pre = function (n) {
  const S = SV.S, L = NIV[n], T = TEMP[L.s], g0 = guiaDe(T.guia), C = S.camp, q = L.giro; nivSet(n); this.nsel = n; const E = q.ev && EVT.find(e => e.id === q.ev);
  const gi = ['ll', 'no', 'ni'].filter(k => q[k]).map(k => `<span class="chip">${GIROT[k]}</span>`).join('') + (E ? `<span class="chip"><b>${esc(E.name)}</b></span>` : '') + (q.pr ? `<span class="chip">⇄ <b>${esc(VEHI[q.pr].name)}</b></span>` : '');
  $('preN').textContent = 'Nº ' + n; $('preBody').innerHTML = `<p class="pag"><span>${esc(T.t)}</span></p><h2 class="mega tit">${esc(L.t)}</h2>${L.boss ? `<div class="dicho"><div class="av">${avatar(g0)}</div><p class="globo der">${esc(T.reta)}</p></div>` : ''}${gi ? `<div class="row giro">${gi}</div>` : ''}
    <ul class="probs">${L.p.map((p, i) => { const v = Math.min(p.n, C['p' + i] || 0), ok = v >= p.n; return `<li class="${ok ? 'ok' : ''}"><i data-nt>${ok ? '✔' : ICO.deReto(p.k)}</i><span>${esc(probTxt(p))}</span>${v && !ok ? `<b>${fmt(v)}</b>` : ''}</li>`; }).join('')}</ul>
    ${nivHecho(n) ? '' : `<div class="prems ch">${REW[n].map(r => premio(r, false)).join('')}</div>`}
    <div class="cbtns" style="margin:8px auto 0"><button class="btn pri big" data-act="nivGo" data-arg="${n}">▶ ¡A rodar!</button><div class="cgrid"><button class="btn gh" data-act="preNo">Volver</button><button class="btn" data-act="preGar">Garaje</button></div></div>`;
  AU.hist = NIV[n].s; UI.ov('oPre', 1);
};
UI.comic = function (s, fin, cb) {
  const T = TEMP[s]; this.ccb = cb; AU.hist = fin ? T_FINAL : s; $('cmN').textContent = fin ? 'Nº 1' : (s + 1) + ' / 10';
  $('cmBody').innerHTML = `<h2 class="mega tit">${esc(fin ? 'Sin fin' : T.t)}</h2>${COMIC.tira(fin ? FINAL : T.comic, T.col)}<button class="btn pri big" data-act="cmOk" style="width:100%;margin-top:12px">Seguir ▶</button>`; UI.ov('oComic', 1); $('oComic').scrollTop = 0;
};
/* abrir un nivel: si es la primera vez en la temporada, primero la historieta */
function nivAbrir(n) {
  n = clamp(n | 0, 1, 100); if (!nivOk(n)) { UI.toast('Todavía no llegas a ese puesto', 'm'); return; } const s = NIV[n].s, C = SV.S.camp;
  if (!C.vis['s' + s]) { C.vis['s' + s] = 1; SV.save(); UI.comic(s, false, () => UI.pre(n)); } else UI.pre(n);
}
UI.ntab = -1;
UI.tablero = function () {
  const S = SV.S, C = S.camp; if (this.ntab < 0) this.ntab = NIV[nivMax()].s; const s = this.ntab, T = TEMP[s], ab = nivOk(s * 10 + 1);
  $('nvWallet').innerHTML = this.wallet(); $('nvPto').innerHTML = C.fin ? '<b>1</b><small>Número Uno de Orbe</small>' : `<b>${Math.min(101, 102 - C.n)}</b><small>Tu puesto en el Tablero</small>`;
  $('nvTabs').innerHTML = TEMP.map((t, i) => `<button class="${i === s ? 'on' : ''}${nivOk(i * 10 + 1) ? '' : ' cer'}" style="--c:${t.col[1]}" data-act="ntab" data-arg="${i}" aria-label="${esc(t.t)}">${i + 1}</button>`).join('');
  const g0 = guiaDe(T.guia); let h = `<div class="tcab" style="--c0:${T.col[0]};--c1:${T.col[1]};--c2:${T.col[2]}"><div class="av">${ab ? avatar(g0) : '<span>?</span>'}</div><div><h2 class="mega">${ab ? esc(T.t) : '? ? ?'}</h2><p>${ab ? esc(g0.name) : 'Gana la temporada anterior'}</p></div>${C.vis['s' + s] ? `<button class="btn" data-act="verComic" data-arg="${s}" aria-label="Historieta">💬</button>` : ''}</div><div class="nmap" style="--c0:${T.col[0]};--c1:${T.col[1]};--c2:${T.col[2]}">`;
  for (let n = s * 10 + 1; n <= s * 10 + 10; n++) { const L = NIV[n], ok = nivOk(n), he = nivHecho(n); h += `<button class="nv${he ? ' he' : ''}${ok ? '' : ' cer'}${n === C.n ? ' hoy' : ''}${L.boss ? ' jefe' : ''}" data-act="nivAbre" data-arg="${n}"><i>${n}</i><b>${ok ? esc(L.t) : '? ? ?'}</b><small>${he ? '✔' : L.p.map(p => ICO.deReto(p.k)).join('')}</small></button>`; }
  $('nvGrid').innerHTML = h + '</div>' + (C.fin ? '<button class="btn red" data-act="verFinal" style="width:100%;margin-top:14px">💬 El final</button>' : '');
};
UI.nivCard = function () {
  const C = SV.S.camp, n = nivMax(), L = NIV[n], T = TEMP[L.s], p = C.pn === n ? L.p.filter((q, i) => C['p' + i] >= q.n).length : 0;
  $('cNiv').innerHTML = `<button class="ncard" data-act="nivAbre" data-arg="${n}" style="--c0:${T.col[0]};--c1:${T.col[1]};--c2:${T.col[2]}"><span class="num">${n}</span><span class="tx"><small>${esc(T.t)}</small><b>${esc(L.t)}</b><em>${[0, 1, 2].map(i => i < p ? '●' : '○').join(' ')}</em></span><span class="go">▶</span></button>`;
};
const TINTA_REV = { x4: 1, x5: 1, x9: 1 };   /* (3.2) sin elegir tinta, los niveles usan la de la revista; solo grabado, rojo y gris cambian con la historia */
/* la tinta que toca: la elegida; o la de la temporada en los niveles; o una distinta por edición en el modo sin fin */
function ponTinta(g) {
  const S = SV.S, id = S.cos.tinta || 'x0', mt = (ponTinta.mq || (ponTinta.mq = matchMedia('(prefers-reduced-motion: reduce)'))).matches; let t = id;
  if (id === 'x0') { if (g && g.niv) t = TINTA_REV[TEMP[g.niv.s].tinta] ? TEMP[g.niv.s].tinta : 'x1'; else if (g && !g.demo) { const L = COS.tinta.filter(c => c.k && (c.id === 'x1' || (TINTA_REV[c.id] && tieneC(c.id)))); t = L[g.edition % L.length].id; } else t = 'x1'; }
  if (UI.tp) t = UI.tp; if (!S.set.comic) t = 'x0'; if (t === ponTinta.u) return; ponTinta.u = t; RN.setTinta(t, mt); const px = !!(COSI[t] && COSI[t].pix); if (px !== PIXEL()) { document.body.classList.toggle('pix', px); for (const e of document.querySelectorAll('#ui .et')) if (e._eo !== undefined) e.innerHTML = ICO.html(tr(e._eo)); if (!g || g.demo) setTimeout(() => { const cu = UI.cur; if ($(cu) && cu !== 'sCover') { const y = UI.lista(cu).scrollTop; UI.show(cu); UI.lista(cu).scrollTop = y; } }, 0); } document.body.dataset.tinta = t; document.body.style.setProperty('--tc', '#d9a52f');
}
