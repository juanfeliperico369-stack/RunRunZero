/* ===== ARRANQUE, BUCLE Y FLUJO DE PARTIDA ===== */
const Q = [];
let dtR = 0, lastCh = false, lastFree = false, lastRuta = false, lastNiv = 0, G = null, DEMO = null, GAR = null, mode = 'menu', acc = 0, last = 0, now = 0, count = 0, reviveT = 0, overShown = false, autoplay = false, fpsA = [], misT = 0, confirmFn = null;
const ERR = [];
window.addEventListener('error', e => { ERR.push(String(e.message || e)); });
window.addEventListener('unhandledrejection', e => { ERR.push('promesa: ' + String(e.reason && e.reason.message || e.reason)); });

function vib(ms) { if (SV.S.set.vib && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) { /* sin vibración */ } }
function applyQuality() {
  const q = SV.S.set.q, d = window.devicePixelRatio || 1;
  const sc = q === 'alta' ? 1 : q === 'baja' ? Math.min(1, 1 / d) * 0.8 : Math.min(1, CAL.E[CAL.niv()][0] / d);
  RN.quality = CAL.baja() ? 0.6 : 1;
  R.lodZ = CAL.baja() ? -15 : q === 'alta' ? -80 : -46; R.lkMax = R.lodZ > -20 ? 1.2 : R.lodZ > -60 ? 2.2 : 9;
  R.resize(sc);
}
function newDemo() { DEMO = newGame({ seed: (Math.random() * 1e9) | 0, veh: SV.S.veh, ai: true, demo: true, cluesLeft: 0 }); }
function newGarage() { GAR = newGame({ seed: 7, veh: SV.S.veh, demo: true }); GAR.obs = []; GAR.coins = []; GAR.items = []; GAR.scen = GAR.scen.filter(s => Math.abs(s.x) > 9); }
function refreshPlayer(vid) { RN.camId = SV.S.cos.camara; RN.setPlayer(cosCfg(SV.S), vid || SV.S.veh); }

/* (2.7) Fantasma de la carrera del día: tu mejor recorrido de hoy corre a tu lado como una silueta transparente.
   Se guarda comprimido (distancia, carril y altura cada 0,2 s) y se valida al leerlo: un guardado importado no puede romper nada. */
const GH = { dt: 0.2, max: 1500 };
function ghostLoad() {
  const gh = SV.S.ghost; if (!gh || gh.day !== dayKey() || typeof gh.p !== 'string' || gh.p.length > 40000) return null;
  const a = gh.p.split(',').map(Number); if (a.length < 6 || a.length % 3 || a.length > GH.max * 3 || !a.every(Number.isFinite)) return null;
  const p = new Float32Array(a.length); for (let i = 0; i < a.length; i += 3) { p[i] = Math.max(0, a[i] / 10); p[i + 1] = clamp(a[i + 1] / 100, -3, 3); p[i + 2] = clamp(a[i + 2] / 100, 0, 12); }
  return { p, n: a.length / 3, d: Math.max(0, gh.d | 0), ah: 0 };
}
function ghostRec(g) { const R = g.rec; if (!R) return; while (R.n * GH.dt <= g.t && R.n < GH.max) { R.a.push(Math.round(g.p.s * 10), Math.round(g.p.x * 100), Math.round(g.p.y * 100)); R.n++; } }
function ghostAt(gh, t) { const f = t / GH.dt, i = Math.floor(f); if (i < 0 || i >= gh.n - 1) return null; const k = f - i, j = i * 3, P = gh.p; return { s: lerp(P[j], P[j + 3], k), x: lerp(P[j + 1], P[j + 4], k), y: lerp(P[j + 2], P[j + 5], k) }; }
/* (2.8) Código de reto de la carrera del día: 6 letras que llevan el día, la distancia y la edición, con su comprobación.
   Retar a un amigo sin servidor ni datos personales: la carrera del día es la misma ruta para todos, así que basta la meta.
   23 bits (día mod 512 · decenas de metro hasta 81.910 m · edición) + 7 de comprobación = 30 bits = 6 letras sin 0, 1, I ni O. */
const RETO_A = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const dayNum = (k = dayKey()) => { const [y, m, d] = k.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); };
const retoChk = v => { let h = 2166136261; for (let i = 0; i < 3; i++) h = Math.imul(h ^ ((v >>> (i * 8)) & 255), 16777619); return (h ^ (h >>> 13)) & 127; };
function retoCode(dist) {
  const v = ((dayNum() & 511) << 14) | (clamp(Math.floor(dist / 10), 0, 8191) << 1); let n = v * 128 + retoChk(v), s = '';
  for (let i = 0; i < 6; i++) { s = RETO_A[n & 31] + s; n = Math.floor(n / 32); } return s;
}
function retoRead(txt) {   /* devuelve { d } si el código es de hoy, o { err } con el motivo */
  const c = String(txt || '').toUpperCase().replace(/[^0-9A-Z]/g, '').slice(0, 12);
  if (!/^[2-9A-HJ-NP-Z]{6}$/.test(c)) return { err: 'El código tiene 6 letras y números (sin 0, 1, I ni O)' };
  let n = 0; for (const ch of c) n = n * 32 + RETO_A.indexOf(ch);
  const v = Math.floor(n / 128); if (retoChk(v) !== n % 128) return { err: 'Ese código no es válido: revisa las letras' };
  if ((v >>> 14) !== (dayNum() & 511)) return { err: 'Ese reto era de otro día: la carrera del día cambia cada día' };
  const d = ((v >>> 1) & 8191) * 10; if (d < 10) return { err: 'Ese reto no tiene distancia: pide otro código' };
  return { d };
}
function retoAccept(txt) {
  const r = retoRead(txt); if (r.err) { UI.toast(r.err, 'm'); return false; }
  SV.S.reto = { day: dayKey(), d: r.d }; SV.save();
  UI.toast('🎯 Reto aceptado: ' + fmt(r.d) + ' m · juega ★ Carrera del día', 'g'); return true;
}
const daySeed = () => { let h = 2166136261; for (const c of 'RS' + dayKey()) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
function startRun(ch, free, ruta, niv) {
  const S = SV.S; AU.init(); AU.music(true); PANT.completa(); CAL.v = []; CAL.t = 0; CAL.espera = 1.5; if (ch === undefined) { ch = lastCh; free = lastFree; ruta = lastRuta; niv = lastNiv; } lastNiv = niv || 0; lastCh = !!ch; lastFree = !!free && !ch; lastRuta = !!ruta && !ch && !lastFree;
  for (const o of ['oOver', 'oRevive', 'oPause', 'oDaily', 'oPre', 'oNivel', 'oComic', 'oAviso']) UI.ov(o, 0); UI.hideScreens(); UI.preview = null;
  refreshPlayer();
  /* motor 3.0: el tutorial es opcional (un botón, nunca sale solo). La primera vez solo se avisa; se pide en ⚙️ → Tutorial */
  if (S.tut === 1 && !S.tutPedido) { S.tut = 0; if (!S.tutAvisado) { S.tutAvisado = 1; setTimeout(() => UI.toast('¿Primera vez? En ⚙️ Ajustes → Tutorial lo activas (opcional)'), 1200); } SV.save(); }
  const NO = ({ seed: ch ? daySeed() : (Math.random() * 4294967295) >>> 0, veh: S.veh, up: upDe(), mult: 1 + 0.25 * rankOf(S.xp), cluesLeft: S.abierto ? 0 : STORY.length - S.clues, letters: (S.word.day !== dayKey() ? (S.word = { day: dayKey(), got: '', done: S.word.done || 0, doneDay: S.word.doneDay || '' }, 'EMSAY') : S.word.doneDay === dayKey() ? '' : 'EMSAY'.slice(S.word.got.length)), tut: S.tut === 1, pet: S.cos.mascota && S.cos.mascota !== 'm0', fit: S.fit, inj: S.inj, perks: perksOf(S), skill: S.skill, rivLv: rankOf(S.xp), evt: evToday().id, vup: vupDe(S.veh) });
  if (lastFree) { const nx = MENT.find(m => CLASE[m.id] && !S.clases[m.id]), cl = nx ? nx.id : MENT[dayNum() % MENT.length].id; Object.assign(NO, { free: 1, tut: false, letters: '', cluesLeft: 0, clase: cl }); }   /* (2.9) clase del mentor */
  if (lastRuta) NO.ruta = 1;
  NO.hb = 1;   /* cada vehículo choca con su ancho real */
  if (!lastCh && !lastFree) NO.ped = 1;   /* pedidos con destino */   /* C‑R40: la carretera de la nada (costa, desierto, nevado y bosque de lagos) */
  const LV = lastNiv ? nivOpts(lastNiv, NO) : null; nivClima(LV);
  G = newGame(NO); if (LV) { nivArranca(G, LV); if (LV.giro.pr) RN.setPlayer(cosCfg(S), LV.giro.pr); } if (!lastFree) mapVisit(G.zt[0].z); $('pEnd').hidden = !lastFree; $('hDrill').hidden = true; $('hCorner').hidden = true;
  if (!LV || LV.giro.ev) setTimeout(() => { if (mode === 'play') { const E = LV ? EVT.find(e => e.id === LV.giro.ev) : evToday(); UI.toast('📅 ' + (LV ? '' : 'HOY: ') + E.name + ' · ' + E.desc, 'g'); } }, 900);
  if (ch) { G.race = 1; G.nextRiv = 260; G.rec = { a: [], n: 0 }; G.ghost = ghostLoad(); const RT = S.reto; if (RT && RT.day === dayKey() && RT.d > 0) { G.reto = { d: clamp(+RT.d || 0, 0, 81910), ok: 0 }; setTimeout(() => { if (mode === 'play' && G && G.reto) UI.toast('🎯 Reto de un amigo: llega a ' + fmt(G.reto.d) + ' m', 'g'); }, 6200); } if (G.ghost) setTimeout(() => { if (mode === 'play') UI.toast('👻 Tu fantasma de hoy llegó a ' + fmt(G.ghost.d) + ' m · ¡pásalo!', 'g'); }, 4200); }
  $('enL').textContent = ENL[G.veh.kind]; $('bBrake').classList.remove('hit');
  Q.length = 0; acc = 0; overShown = false; reviveT = 0; RN.parts.length = 0; UI.hud = { s: -1, c: -1, d: -1, m: '', pk: '', b: -1, sl: 99, dl: '', en: -1, top: '' };
  $('hud').hidden = false; $('hBanner').innerHTML = ''; UI.tut(-1); $('hCnt').hidden = true;
  if (S.boostTip < 3) { S.boostTip++; setTimeout(() => { if (mode === 'play') UI.toast('⚡ IMPULSO gasta ' + ENL[G.veh.kind].toLowerCase() + ' · ■ FRENO para semáforos, bajadas y animales', 'g'); }, 2600); }
  G.ch = !!ch; UI.banner(0, G.zseq ? G.zseq[0] : 0); AU.zone = 0; mode = 'play'; if (ch) UI.toast('★ CARRERA DEL DÍA · misma ruta para todos y rivales en pista', 'g'); if (lastFree) { $('hBanner').innerHTML = '<div class="banner"><div class="sp">Sin policía, rivales ni entregas</div><div class="mega">ZONA LIBRE</div></div>'; UI.toast('🛹 Cumple los retos para subir tu habilidad · en pausa terminas la sesión', 'g'); } fpsA = [];
}
function toMenu() {
  mode = 'menu'; G = null; nivClima(null); $('hud').hidden = true; for (const o of ['oOver', 'oRevive', 'oPause', 'oPre', 'oNivel', 'oComic', 'oAviso']) UI.ov(o, 0);
  newDemo(); refreshPlayer(); UI.show('sCover'); AU.zone = 0;
}
function pause(on) {
  if (on && mode === 'play') { if (G) G.p.brake = 0; $('bBrake').classList.remove('hit'); mode = 'pause'; UI.ov('oPause', 1); $('pSfx').textContent = 'Sonido: ' + (SV.S.set.sfx ? 'SÍ' : 'NO'); $('pMus').textContent = 'Música: ' + (SV.S.set.music ? 'SÍ' : 'NO'); }
  else if (!on && mode === 'pause') { UI.ov('oPause', 0); mode = 'count'; count = 3; }
}
function checkMissions(g, final) {
  const S = SV.S;
  S.mis.forEach((m, i) => {
    const d = misDef(m.k), tg = d.n[m.lvl], v = misVal(m.k, g), cur = d.run ? v : m.prog + v;
    if (cur >= tg) {
      S.coins += MREW[m.lvl]; S.xp += MXP[m.lvl]; S.misDone++; if (S.misDone % 3 === 0) { S.stars++; UI.toast('✦ +1 estrella por 3 misiones', 'g'); }
      S.misLvl[m.k] = Math.min(4, (S.misLvl[m.k] || 0) + 1);
      UI.toast('✔ MISIÓN: ' + misText(m) + ' · +◉' + MREW[m.lvl], 'c'); AU.sfx('buy');
      const nm = newMis(S, S.mis.map(x => x.k)); const nd = misDef(nm.k); nm.prog = nd.run || final ? 0 : -misVal(nm.k, g); S.mis[i] = nm;
    } else if (final) { if (d.run) m.best = Math.max(m.best || 0, v); else m.prog += v; }
  });
}
function events(g) {
  const S = SV.S, play = g === G;
  for (const e of g.ev) {
    RN.events(g, e);
    if (!play) continue;
    switch (e.k) {
      case 'coin': AU.sfx('coin'); break;
      case 'jump': case 'jump2': case 'land': case 'duck': case 'lane': case 'smash': case 'pEnd': case 'shield': AU.sfx(e.k); break;
      case 'trick': AU.sfx('trick'); UI.pop('🛹 ' + e.a.name + ' +' + fmt(e.a.pts)); break;
      case 'pad': AU.sfx('power'); UI.pop('⚡ ¡IMPULSOR! +energía'); break;
      case 'rest': { AU.sfx('power'); let t = '🌳 Descansaste: energía al máximo'; if (S.inj > 0) { S.inj--; SV.save(); t += ' y te curaste una lesión'; } UI.toast(t, 'c'); break; }
      case 'stumble': AU.sfx('stumble'); vib(40); break;
      case 'crash': AU.sfx('crash'); vib([60, 40, 90]); break;
      case 'power': AU.sfx('power'); UI.toast({ magnet: '∩ IMÁN', turbo: '⚡ TURBO', x2: '×2 PUNTOS', shield: '⛑ CASCO PROTECTOR', glide: '☂ PARAGUAS PLANEADOR: ¡a volar!' }[e.a] || 'PODER', 'g'); break;
      case 'zone': UI.banner(e.a.ed, e.a.z); AU.sfx('zone'); AU.zone = e.a.ed; if (play && !g.free) mapVisit(e.a.z); break;
      case 'dest': if (g.t > 1) UI.toast('📦 Nuevo pedido: llévalo a ' + ZONES[e.a].name, 'g'); else setTimeout(() => { if (mode === 'play') UI.toast('📦 Pedido: llévalo a ' + ZONES[e.a].name + ' · en las esquinas busca 📦', 'g'); }, 1800); break;
      case 'pedido': AU.sfx('rank'); vib(30); S.orbe.ped++; UI.pop('📦 ¡Pedido entregado en ' + zShort(ZONES[e.a.z]) + '! +' + fmt(e.a.pts) + ' · ◉ +30'); break;
      case 'turn': AU.sfx('near'); vib(25); UI.bsub = (e.a.dir < 0 ? '↰ ' : '↱ ') + (e.a.n === 1 ? 'callejón de 1 carril' : 'calle de 2 carriles'); break;
      case 'rivShake': AU.sfx('rank'); UI.toast('🏁 Despistaste a ' + e.a.name + ' en la esquina', 'g'); break;
      case 'drill': AU.sfx('rank'); vib(30); UI.toast((e.a.cl ? '🎓 ' : '🎯 Reto ' + e.a.i + ' cumplido: ') + e.a.t + ' · +◉ 25', 'g'); break;
      case 'clase': { const S = SV.S, m = MENT.find(x => x.id === e.a), first = !S.clases[e.a]; S.clases[e.a] = (S.clases[e.a] || 0) + 1; if (first) { g.coinsRun += 300; g.starsRun += 1; } SV.save(); AU.sfx('combo'); UI.toast('🎓 ¡Clase de ' + (m ? m.name : 'tu mentor') + ' completa!' + (first ? ' +◉ 300 · +✦ 1' : ''), 'g'); break; }
      case 'fall': AU.sfx('stumble'); vib(40); UI.pop('¡Al piso! El estilo vuelve a ×1'); break;
      case 'clue': {
        AU.sfx('clue'); if (S.clues < STORY.length) { S.clues++; UI.toast('📰 PÁGINA ' + S.clues + ' RECUPERADA: ' + STORY[S.clues - 1][0], 'c'); }
        break;
      }
      case 'gift': {
        AU.sfx('gift'); const a = e.a;
        if (a.k === 'coins' || a.k === 'big') UI.toast('🎁 REGALO: ◉ ' + a.a + ' monedas', 'm');
        else if (a.k === 'star') UI.toast('🎁 REGALO: ✦ 1 estrella', 'm');
        else if (a.k === 'power') UI.toast('🎁 REGALO: ' + ({ magnet: 'Imán', turbo: 'Turbo', x2: '×2 puntos', shield: 'Casco protector', glide: 'Paraguas' }[a.a] || 'Poder'), 'm');
        else if (a.k === 'cos') {
          const pool = Object.values(COSI).filter(c => !S.ownedCos[c.id] && !c.st && !c.e && (c.p || 0) <= 3000);
          if (pool.length) { const c = pool[Math.floor(Math.random() * pool.length)]; S.ownedCos[c.id] = 1; UI.toast('🎁 COSMÉTICO NUEVO: ' + c.name, 'm'); }
          else { g.coinsRun += 300; UI.toast('🎁 REGALO: ◉ 300 monedas', 'm'); }
        }
        break;
      }
      case 'tut': UI.tut(e.a); AU.sfx('tut'); break;
            case 'tutOk': UI.tut(-1); if (e.a === 'deliver' && S.tut) { S.tut = 0; S.tutPedido = 0; SV.save(); UI.toast('¡Listo! Reparte las nuevas nuevas por todo Orbe', 'g'); } break;
      case 'revive': AU.sfx('revive'); break;
      case 'boost': AU.pumpLv = e.a; AU.sfx('pump'); break;
      case 'deliver': AU.sfx('deliver'); vib(15); UI.pop(DICO[e.a.k] + (e.a.q === 2 ? ' ¡PERFECTA! +' : ' ' + DEL[e.a.k][2] + ' +') + fmt(e.a.pts) + (g.dStreak > 1 ? ' · racha ×' + g.dStreak : '')); break;
      case 'dnone': if (now - (events.dn || 0) > 1.5) { events.dn = now; UI.pop('Nada que entregar de ese lado', 'miss'); } break;
      case 'dstolen': AU.sfx('dmiss'); UI.pop('🏁 ' + e.a.name + ' te quitó una entrega', 'miss'); break;
      case 'vault': AU.sfx('jump'); break;
      case 'trickGo': AU.sfx('trick'); break;
      case 'near': AU.sfx('near'); UI.pop('¡ROZADA! +' + Math.round(15 * g.mult)); break;
      case 'grindOn': AU.sfx('grind'); UI.pop('¡BARANDA! desliza y suma'); break;
      case 'grind': AU.sfx('grind'); break;
      case 'brake': AU.sfx('brake'); break;
      case 'noen': if (now - (events.ne || 0) > 1.2) { events.ne = now; UI.pop('Sin ' + ENL[g.veh.kind].toLowerCase() + ' · espera a recuperar', 'miss'); AU.sfx('dmiss'); } break;
      case 'combo': AU.sfx('combo'); break;
      case 'rival': AU.sfx('zone'); UI.toast('🏁 ' + e.a.name + ' viene a pasarte: usa ⚡ y no lo dejes', 'm'); break;
      case 'rivPass': AU.sfx('dmiss'); UI.pop('🏁 ' + e.a.name + ' te pasó · −' + Math.round(40 * g.mult), 'miss'); break;
      case 'rivWin': AU.sfx('rank'); UI.pop('🏁 ¡Pasaste a ' + e.a.name + '! +' + Math.round(250 * g.mult)); break;
      case 'rivLost': UI.toast('🏁 ' + e.a.name + ' se escapó' + (e.a.st ? ' con ' + e.a.st + ' entrega(s) tuya(s)' : '')); break;
      case 'chase': if (e.a === 'pol') { AU.sfx('siren'); UI.toast('🚓 ¡Exceso de velocidad! Acelera a fondo o frena y cambia de carril', 'm'); } else { AU.sfx('bark'); UI.toast('🐕 ¡Te persigue un perro! Acelera o frena para calmarlo', 'm'); } break;
      case 'polEsc': AU.sfx('rank'); UI.pop('🚓 ¡Lo perdiste! +' + Math.round(300 * g.mult)); break;
      case 'polDodge': AU.sfx('rank'); UI.pop('🚓 ¡Maniobra evasiva! +' + Math.round(400 * g.mult)); break;
      case 'polFine': AU.sfx('crash'); vib(60); UI.pop('🚓 Multa por exceso: −◉ ' + e.a, 'miss'); break;
      case 'dogCalm': UI.pop('🐕 El perro se calmó'); break;
      case 'dogEsc': UI.pop('🐕 ¡Lo dejaste atrás! +' + Math.round(80 * g.mult)); break;
      case 'dogBite': AU.sfx('bark'); UI.pop('🐕 ¡Te alcanzó el perro!', 'miss'); break;
      case 'redrun': AU.sfx('siren'); UI.pop('🚦 ¡Te pasaste el rojo!', 'miss'); break;
      case 'civic': AU.sfx('buy'); UI.pop('🚦 Buen ciudadano +' + Math.round(60 * g.mult)); break;
      case 'crit': AU.sfx('warn'); break;
      case 'splash': AU.sfx('duck'); break;
      case 'ice': AU.sfx('stumble'); vib(20); UI.pop('❄ ¡Hielo! Un momento sin cambiar de carril', 'miss'); break;
      case 'slip': if (now - (events.sl || 0) > 1) { events.sl = now; UI.pop('❄ Resbalando… espera', 'miss'); } break;
      case 'sand': if (now - (events.sa || 0) > 1.5) { events.sa = now; UI.pop('🏖 La arena te frena'); } break;
      case 'bump': AU.sfx('land'); break;
      case 'trickMiss': AU.sfx('dmiss'); UI.pop('Truco a medias · sin puntos', 'miss'); break;
      case 'letter': {
        const W = S.word; if (W.day !== dayKey()) { W.day = dayKey(); W.got = ''; } W.got += e.a; AU.sfx('clue'); UI.pop('🔤 LETRA ' + e.a + ' · ' + 'EMSAY'.split('').map((c, i) => i < W.got.length ? c : '_').join(' '));
        if (W.got === 'EMSAY') { W.doneDay = dayKey(); W.done = (W.done || 0) + 1; S.stars += 2; g.coinsRun += 500; UI.toast('🔤 ¡EMSAY COMPLETO! +✦ 2 · +◉ 500', 'g'); AU.sfx('rank'); }
        SV.save(); break;
      }
      case 'dmiss': AU.sfx('dmiss'); UI.pop('✉ Entrega perdida', 'miss'); break;
    }
  }
  g.ev.length = 0;
}
function onDeath() {
  if (G.perdio) { overShown = true; endRun(); return; }
  overShown = true; const S = SV.S, cost = G.revives + 1;
  if (G.revives < 2 && (S.stars + G.starsRun >= cost || S.coins + G.coinsRun >= 500 * cost)) {
    const st = S.stars + G.starsRun >= cost; $('rvBtn').textContent = st ? `Revivir · ✦ ${cost}` : `Revivir · ◉ ${fmt(500 * cost)}`; $('rvBtn').dataset.cur = st ? 's' : 'c';
    $('rvWhy').textContent = 'Te tumbó ' + G.cause + '.'; UI.ov('oRevive', 1); mode = 'dead'; reviveT = 5;
  } else endRun();
}
function doRevive() {
  const S = SV.S, cost = G.revives + 1;
  if ($('rvBtn').dataset.cur === 's') { let c = cost; const fromRun = Math.min(G.starsRun, c); G.starsRun -= fromRun; c -= fromRun; S.stars -= c; }
  else { let c = 500 * cost; const fromRun = Math.min(G.coinsRun, c); G.coinsRun -= fromRun; c -= fromRun; S.coins -= c; }
  UI.ov('oRevive', 0); revive(G); overShown = false; mode = 'count'; count = 3;
}
function endRun(gano) {
  const S = SV.S, g = G; if (g.niv && !gano) nivTick(g, true); if (g.win && !gano) return; UI.ov('oRevive', 0); mode = 'over'; $('hud').hidden = true;
  $('oT').innerHTML = 'Fin de la <span>edición</span>'; checkMissions(g, true);
  const rk0 = rankOf(S.xp), xp = Math.floor(g.score / 25 * (g.evt === 'maraton' ? 1.5 : 1)); S.xp += xp; const rk1 = rankOf(S.xp);
  const rec = g.score > S.best, recD = g.p.s > S.bestDist;
  S.coins += g.coinsRun; S.stars += g.starsRun; S.best = Math.max(S.best, Math.floor(g.score)); S.bestDist = Math.max(S.bestDist, Math.floor(g.p.s));
  S.tot.deliv = (S.tot.deliv || 0) + g.deliv;
  // el cuerpo: capacidad física (a pie y con vehículos de fuerza), habilidad (trucos) y lesiones
  const hum = g.veh.kind === 'h', f0 = S.fit, k0 = S.skill, inj0 = S.inj, C = S.cnt;
  if (hum) S.fit = Math.min(100, S.fit + g.p.s / 500 * (g.veh.id === 'foot' ? 1.6 : 1) * (1 - S.fit / 115));
  S.skill = Math.min(100, S.skill + (g.parkTr * 0.6 + g.tricks * 0.12 + g.grindM / 90 + g.near * 0.05 + g.perf * 0.04) * (1 - S.skill / 115));
  if (g.veh.id === 'foot') C.footM += Math.floor(g.p.s); C.near += g.near; C.perf += g.perf; C.boosts += g.boosts; C.civic += g.civic; C.grind += Math.floor(g.grindM); C.duels += g.duels; C.esc += g.escapes + g.dodges;
  S.riv.w += g.duels; S.riv.l += g.rivLost;
  if (g.hard) S.inj = Math.min(3, S.inj + 1); else if (g.p.s > 1500 && S.inj > 0) S.inj--;
  S.tot.runs++; S.tot.dist += Math.floor(g.p.s); S.tot.coins += g.coinsRun; S.tot.time += Math.round(g.t);
  let extra = '';
  if (g.niv && !gano) extra += `<div class="nfin"><b>Nº ${g.niv.n} · ${esc(g.niv.t)}</b><ul class="probs">${g.niv.p.map((p, i) => { const v = S.camp['p' + i], ok = v >= p.n; return `<li class="${ok ? 'ok' : ''}"><i>${ok ? '✔' : MICO[p.k]}</i><span>${esc(probTxt(p))}</span><b>${ok ? '' : fmt(v)}</b></li>`; }).join('')}</ul><p class="mini">Lo que ya resolviste queda guardado.</p></div>`;
  if (g.ch) {
    const d = dayKey(); if (S.ch.day !== d) { S.ch.day = d; S.ch.best = 0; }
    const nb = g.p.s > S.ch.best; S.ch.best = Math.max(S.ch.best, Math.floor(g.p.s));
    if (g.p.s >= 1500 && S.ch.rew !== d) { S.ch.rew = d; S.stars += 2; extra += '<div class="badge">★ CARRERA SUPERADA · +✦ 2</div>'; }
    const code = g.p.s >= 10 ? retoCode(g.p.s) : ''; g.retoCode = code;
    if (g.reto) extra += g.reto.ok ? `<div class="badge">🎯 ¡RETO SUPERADO! ${fmt(g.reto.d)} m</div>` : `<p>🎯 El reto era ${fmt(g.reto.d)} m: te faltaron ${fmt(g.reto.d - g.p.s)} m.</p>`;
    if (code) extra += `<p class="reto">🎯 Tu código de reto de hoy: <b>${code}</b> · compártelo y tus amigos corren contra tus ${fmt(Math.floor(g.p.s / 10) * 10)} m</p>`;
    extra += `<p><b>Carrera del día</b> · Duelos ganados: ${g.duels} · ${nb ? '¡nuevo mejor! · ' : ''}${fmt(S.ch.best)} m · meta: 1.500 m</p>`;
    if (g.rec && g.rec.n > 2 && g.p.s > (S.ghost.day === d ? S.ghost.d : 0)) { ghostRec(g); S.ghost = { day: d, d: Math.floor(g.p.s), p: g.rec.a.join(',') }; extra += '<p>👻 Tu fantasma de hoy ya es este recorrido: vuelve a correr la carrera del día para ganarle.</p>'; }
  }
  if (rk1 > rk0) { S.coins += 250 * rk1; S.stars += 1 + Math.floor(rk1 / 3); extra += `<div class="badge">¡NUEVO RANGO: ${esc(RANKS[rk1])}!</div><p>Premio: ◉ ${250 * rk1} · ✦ ${1 + Math.floor(rk1 / 3)} · puntos ×${(1 + 0.25 * rk1).toFixed(2)}</p>`; AU.sfx('rank'); }
  S.runs.push({ d: new Date().toISOString(), seed: g.seed, veh: g.veh.id, dist: Math.floor(g.p.s), score: Math.floor(g.score), coins: g.coinsRun, stars: g.starsRun, clues: g.clues, gifts: g.gifts, jumps: g.jumps, ducks: g.ducks, tricks: g.tricks, powers: g.powers, trucks: g.trucks, deliv: g.deliv, ch: g.ch ? 1 : 0, ed: g.edition + 1, rev: g.revives, time: Math.round(g.t), cause: g.cause });
  if (S.runs.length > 200) S.runs.splice(0, S.runs.length - 200);
  SV.save();
  $('oDate').textContent = new Date().toLocaleDateString(LOC());
  $('oBadge').innerHTML = rec ? '<span class="badge">★ ¡NUEVO RÉCORD!</span>' : recD ? '<span class="badge">★ ¡RÉCORD DE DISTANCIA!</span>' : '';
  $('oStats').innerHTML = `<div class="kv"><span>Puntos</span><b>${fmt(g.score)}</b><span>Distancia</span><b>${fmt(g.p.s)} m</b><span>Monedas</span><b>◉ ${fmt(g.coinsRun)}</b><span>Edición alcanzada</span><b>Nº ${g.edition + 1}</b><span>Entregas · perfectas</span><b>✉ ${g.deliv} · ${g.perf}</b><span>Semáforos · duelos · rozadas</span><b>${g.civic} · ${g.duels} · ${g.near}</b><span>Trucos · Furgones</span><b>${g.tricks} · ${g.trucks}</b><span>XP ganada</span><b>+${fmt(xp)}</b><span>Mejor</span><b>${fmt(S.best)}</b></div>`;
  const tip = TIPS[Math.floor(Math.random() * TIPS.length)];
  extra += (g.clues ? `<p><b>📰 Páginas nuevas: ${g.clues}.</b> Léelas en Páginas.</p>` : '') + `<p style="font-family:var(--fs);font-style:italic"><span>Te tumbó ${esc(g.cause || 'el destino')}.</span> <span>Consejo: ${esc(tip)}</span></p>`;
  extra += `<p><b>Físico</b> ${f0.toFixed(1)} → ${S.fit.toFixed(1)} · <b>Habilidad</b> ${k0.toFixed(1)} → ${S.skill.toFixed(1)}${hum ? '' : ' <small>El físico solo crece a pie o con vehículos de fuerza.</small>'}</p>`;
  if (S.inj > inj0) extra += '<p class="inj">🩹 Choque fuerte: lesión leve (−12 % de aliento). Cúrala con el botiquín del garaje o rodando 1.500 m sin choques fuertes.</p>'; else if (S.inj < inj0) extra += '<p>💪 Te recuperaste de una lesión.</p>';
  const ach = checkAch(g); if (ach.length) extra += '<p><b>🏆 Logros nuevos:</b> ' + ach.map(a => esc(tr(a[1]))).join(', ') + '</p>';
  $('oExtra').innerHTML = extra; if (!gano) UI.ov('oOver', 1);
}
function endFree() {
  const S = SV.S, g = G; if (!g || !g.free) return; UI.ov('oPause', 0); mode = 'over'; $('hud').hidden = true;
  const k0 = S.skill; S.skill = Math.min(100, S.skill + g.drills * 1.2 + (g.parkTr * 0.35 + g.grindM / 120) * (1 - S.skill / 115));
  S.coins += g.coinsRun; S.stars += g.starsRun; S.cnt.grind += Math.floor(g.grindM); S.tot.coins += g.coinsRun; S.tot.time += Math.round(g.t); S.freeBest = Math.max(S.freeBest || 0, g.drills);
  checkAch(null); SV.save();
  $('oDate').textContent = new Date().toLocaleDateString(LOC()); $('oT').innerHTML = 'Fin de la <span>zona libre</span>';
  $('oBadge').innerHTML = g.drills ? `<span class="badge">🎯 Retos cumplidos: ${g.drills}${g.drills >= (S.freeBest || 0) && g.drills > 0 ? ' · ¡tu mejor sesión!' : ''}</span>` : '';
  $('oStats').innerHTML = `<div class="kv"><span>Recorrido</span><b>${fmt(g.p.s)} m</b><span>Trucos · en el parque</span><b>${g.tricks} · ${g.parkTr}</b><span>Barandas</span><b>${fmt(g.grindM)} m</b><span>Impulsores</span><b>${g.pads}</b><span>Caídas</span><b>${g.falls}</b><span>Monedas</span><b>◉ ${fmt(g.coinsRun)}</b></div>`;
  $('oExtra').innerHTML = `<p><b>Habilidad</b> ${k0.toFixed(1)} → ${S.skill.toFixed(1)} · tu estilo máximo llega a ×${(2 + 0.03 * S.skill).toFixed(2).replace('.', ',')}</p><p style="font-family:var(--fs);font-style:italic">En la zona libre no hay policía, rivales ni entregas: solo tú, las rampas, las barandas y los impulsores.</p>`;
  UI.ov('oOver', 1);
}
function claimDaily() {
  const S = SV.S, today = dayKey(), y = dayKey(new Date(Date.now() - 864e5));
  S.daily.streak = S.daily.last === y ? S.daily.streak + 1 : 1; S.daily.last = today;
  const r = DAILY[(S.daily.streak - 1) % 7];
  if (typeof r === 'string') S.stars += +r.slice(1); else S.coins += r;
  checkAch(null); SV.save(); UI.ov('oDaily', 0); AU.init(); AU.sfx('gift'); UI.toast('🎁 Regalo diario: ' + (typeof r === 'string' ? '✦ ' + r.slice(1) : '◉ ' + r), 'm'); UI.cover();
}
function askDaily() {
  const S = SV.S; if (S.daily.last === dayKey()) return;
  const y = dayKey(new Date(Date.now() - 864e5)), st = S.daily.last === y ? S.daily.streak + 1 : 1;
  $('dlBody').innerHTML = '<div class="row" style="justify-content:center">' + DAILY.map((r, i) => `<span class="chip" style="${i === (st - 1) % 7 ? 'background:var(--amb)' : ''}">Día ${i + 1}<br><b>${typeof r === 'string' ? '✦ ' + r.slice(1) : '◉ ' + r}</b></span>`).join('') + `</div><p class="pag" style="margin-top:8px">Racha: ${st}</p>`;
  UI.ov('oDaily', 1);
}
function confirmBox(txt, fn) { $('cfT').textContent = txt; confirmFn = fn; UI.ov('oConf', 1); }

/* (3.0) celular: si las monedas no alcanzan, ofrece usar o comprar una llave. Nunca se cobra sin la confirmación de la tienda */
function conLlave(it, nombre) {
  if (CANAL !== 'movil') return false; const S = SV.S;
  if (S.llaves > 0) confirmBox(`¿Usar una llave para abrir «${nombre}»? Te quedan ${S.llaves}.`, () => { if (TIENDA.darItem(it)) { S.llaves--; SV.save(); UI.preview = null; refreshPlayer(); UI.garage(); } });
  else if (TIENDA.listo) confirmBox(`«${nombre}» se gana jugando. ¿Abrirlo ya con una llave de ${TIENDA.precios[NEG.productos.llave] || NEG.precioLlave}?`, () => { TIENDA.pend = it; TIENDA.comprar('llave'); });
  else return false; return true;
}

/* ---- acciones de botones ---- */
function act(a, arg, el) {
  const S = SV.S; AU.init(); if (a !== 'play') AU.sfx('click');
  switch (a) {
    case 'play': startRun(arg === 'ch' ? true : arg === 'n' || arg === 'free' || arg === 'ruta' ? false : undefined, arg === 'free', arg === 'ruta'); break;
    case 'endFree': endFree(); break;
    case 'nivAbre': nivAbrir(+arg); break;
    case 'nivGo': startRun(false, false, false, +arg); break;
    case 'nivSig': { const n = +arg; UI.ov('oNivel', 0); AVISO.mostrar(n, () => { toMenu(); UI.show('sNiv'); if (n >= 100) UI.comic(9, true, () => {}); else { UI.ntab = NIV[n + 1].s; UI.tablero(); nivAbrir(n + 1); } }); break; }
    case 'preNo': UI.ov('oPre', 0); if (mode === 'over') act('go', 'sNiv'); break;
    case 'preGar': UI.ov('oPre', 0); act('go', 'sGarage'); break;
    case 'cmOk': { UI.ov('oComic', 0); const f = UI.ccb; UI.ccb = null; if (f) f(); break; }
    case 'ntab': UI.ntab = clamp(arg | 0, 0, 9); UI.tablero(); UI.lista('sNiv').scrollTop = 0; break;
    case 'verComic': UI.comic(clamp(arg | 0, 0, 9), false, null); break;
    case 'verFinal': UI.comic(9, true, null); break;
    case 'avOk': AVISO.cerrar(); break;
    case 'avTienda': UI.ov('oAviso', 0); AVISO.cb = null; toMenu(); UI.show('sTienda'); break;
    case 'comprar': TIENDA.comprar(arg); break;
    case 'restaurar': TIENDA.restaurar(); break;
    case 'abrir': if (!puedeAbrir()) break; S.abierto = S.abierto ? 0 : 1; SV.fix(); SV.save(); refreshPlayer(); UI.show(UI.cur); UI.toast(S.abierto ? '🔓 Todo abierto' : '🎮 Ahora lo ganas todo jugando', 'g'); break;
    case 'donar': enlace(NEG.donar); break;
    case 'grupo': enlace(NEG.comunidad); break;
    case 'bajar': enlace(NEG.descargas); break;
    case 'tiendaExt': enlace((NEG.tiendas[+arg] || {}).u); break;
    case 'lang': idioma(arg); break;
    case 'go':
      for (const o of ['oPre', 'oNivel', 'oComic', 'oAviso']) UI.ov(o, 0);
      if (mode === 'over') { UI.ov('oOver', 0); mode = 'menu'; G = null; nivClima(null); $('hud').hidden = true; newDemo(); }
      UI.show(arg); if (arg === 'sGarage') { newGarage(); refreshPlayer(); } else { UI.preview = null; refreshPlayer(); }
      break;
    case 'pause': pause(true); break;
    case 'resume': pause(false); break;
    case 'restart': UI.ov('oPause', 0); startRun(); break;
    case 'quit': toMenu(); break;
    case 'revive': doRevive(); break;
    case 'norevive': endRun(); break;
    case 'tsfx': S.set.sfx = S.set.sfx ? 0 : 1; AU.set(S.set.sfx, S.set.music); SV.save(); $('pSfx').textContent = 'Sonido: ' + (S.set.sfx ? 'SÍ' : 'NO'); break;
    case 'tmus': S.set.music = S.set.music ? 0 : 1; AU.set(S.set.sfx, S.set.music); SV.save(); $('pMus').textContent = 'Música: ' + (S.set.music ? 'SÍ' : 'NO'); break;
    case 'gtab': UI.gtab = arg; UI.garage(); break;
    case 'rtab': UI.rtab = arg; UI.rank(); break;
    case 'veh': {
      const v = VEHI[arg]; if (!v) break;
      if (tieneV(arg)) { S.veh = arg; UI.preview = null; SV.save(); refreshPlayer(); UI.garage(); }
      else { UI.preview = arg; refreshPlayer(arg); UI.garage(); if (S.coins >= v.price) confirmBox(`¿Comprar ${v.name} por ◉ ${fmt(v.price)}?`, () => { S.coins -= v.price; S.owned[arg] = 1; S.veh = arg; UI.preview = null; checkAch(null); SV.save(); AU.sfx('buy'); refreshPlayer(); UI.garage(); }); else if (!conLlave('v:' + arg, v.name)) UI.toast(`Te faltan ◉ ${fmt(v.price - S.coins)} para ${v.name}`); }
      break;
    }
    case 'cos': {
      const c = COSI[arg]; if (!c) break;
      const equip = () => { S.cos[c.cat] = c.id; SV.save(); refreshPlayer(UI.preview); UI.garage(); };
      if (!tieneC(arg)) { if (c.cat === 'tinta') { UI.tp = arg; setTimeout(() => { if (UI.tp === arg) UI.tp = ''; }, 6000); } } else UI.tp = '';
      if (tieneC(arg)) equip();
      else if (c.ach) UI.toast('Se desbloquea con el logro: ' + priceTxt(c).replace('🏆 Logro: ', ''));
      else if (c.st ? S.stars >= c.st : S.coins >= (c.p || 0)) confirmBox(`¿Comprar «${c.name}» por ${priceTxt(c)}?`, () => { if (c.st) S.stars -= c.st; else S.coins -= c.p || 0; S.ownedCos[c.id] = 1; AU.sfx('buy'); checkAch(null); equip(); });
      else if (!conLlave('c:' + arg, c.name)) UI.toast('No te alcanza: ' + priceTxt(c));
      break;
    }
    case 'upg': {
      const lv = upDe()[arg] || 0; if (lv >= 5) break; const pr = UPC[lv];
      if (S.coins >= pr) { S.coins -= pr; S.up[arg] = lv + 1; SV.save(); AU.sfx('buy'); UI.garage(); } else UI.toast(`Te faltan ◉ ${fmt(pr - S.coins)}`);
      break;
    }
    case 'read': UI.read(+arg); break;
    case 'closeRead': if (el && el.id === 'oRead' || el.tagName === 'BUTTON') { UI.ov('oRead', 0); UI.story(); } break;
    case 'set': S.set[arg] = S.set[arg] ? 0 : 1; SV.save(); if (arg === 'hora') RN.hr = null; if (arg === 'comic') { ponTinta.u = null; S.set.comicAuto = 0; } document.body.classList.toggle('lh', !!S.set.lh); AU.set(S.set.sfx, S.set.music); $('hFps').hidden = !S.set.fps; UI.settings(); break;
    case 'qual': S.set.q = arg; S.set.qn = 0; CAL.alto = CAL.techo = CAL.antes = 0; SV.save(); applyQuality(); UI.settings(); break;
    case 'tut': S.tut = 1; S.tutPedido = 1; SV.save(); UI.toast('El tutorial saldrá en tu próxima partida'); break;
    case 'exp': saveFile('runscooter-partidas-' + dayKey() + '.json', exportJSON(), 'application/json').then(ok => ok && UI.toast('Partidas exportadas ✔')); break;
    case 'csv': saveFile('runscooter-partidas-' + dayKey() + '.csv', '﻿' + exportCSV(), 'text/csv').then(ok => ok && UI.toast('CSV exportado ✔')); break;
    case 'imp': $('fImp').click(); break;
    case 'reset': confirmBox('¿Borrar TODO tu progreso? No se puede deshacer (exporta antes).', () => { SV.S = SV.def(); SV.fix(); SV.save(); refreshPlayer(); UI.settings(); UI.toast('Progreso borrado'); }); break;
    case 'cfYes': UI.ov('oConf', 0); if (confirmFn) { const f = confirmFn; confirmFn = null; f(); } break;
    case 'cfNo': UI.ov('oConf', 0); confirmFn = null; if (UI.preview) { UI.preview = null; refreshPlayer(); UI.garage(); } break;
    case 'daily': claimDaily(); break;
    case 'stab': UI.stab = arg; UI.story(); break;
    case 'mprof': UI.mprof(arg); break;
    case 'mapa': UI.mapa(); break;
    case 'closeMapa': if (el && (el.id === 'oMapa' || el.closest('button'))) UI.ov('oMapa', 0); break;
    case 'closeMent': if (el && (el.id === 'oMent' || el.closest('button'))) UI.ov('oMent', 0); break;
    case 'vup': { const V = VEHI[S.veh], VU = S.vup[S.veh] || (S.vup[S.veh] = {}), lv = S.abierto ? 5 : VU[arg] || 0; if (lv >= 5) break; const pr = vupCost(V, lv); if (S.coins >= pr) { S.coins -= pr; VU[arg] = lv + 1; SV.save(); AU.sfx('buy'); UI.garage(); } else UI.toast('Te faltan ◉ ' + fmt(pr - S.coins)); break; }
    case 'mus': S.set.mus = arg; SV.save(); AU.style = arg; UI.settings(); break;
    case 'tema': AU.forz = AU.forz === +arg ? -1 : clamp(arg | 0, 0, 11); UI.settings(); break;
    case 'heal': if (S.inj > 0 && S.coins >= 250) { S.coins -= 250; S.inj--; SV.save(); AU.sfx('buy'); UI.garage(); } else UI.toast(S.inj ? 'Te faltan ◉ ' + (250 - S.coins) + ' para el botiquín' : 'No tienes lesiones'); break;
    case 'ment': {
      const [id, how] = String(arg).split(':'), m = MENT.find(x => x.id === id); if (!m || S.ment[id]) break;
      const learn = () => { if ($('oMent').classList.contains('on')) setTimeout(() => UI.mprof(id), 0); S.ment[id] = 1; if (m.veh) { S.owned[m.veh] = 1; } checkAch(null); SV.save(); AU.sfx('rank'); UI.ment(); UI.toast('🎓 ' + m.name + ': ' + m.hab + (m.veh ? ' · ¡' + VEHI[m.veh].name + ' en tu garaje!' : ' aprendida'), 'g'); };
      if (how === 'f') { if (mentProg(S, m) >= m.n) learn(); }
      else if (S.coins >= m.price) confirmBox(`¿Pagar ◉ ${fmt(m.price)} a ${m.name} por «${m.hab}»?`, () => { S.coins -= m.price; learn(); }); else UI.toast('Te faltan ◉ ' + fmt(m.price - S.coins));
      break;
    }
    case 'reto': { const i = $('retoIn'); if (i && retoAccept(i.value)) { i.value = ''; UI.settings(); } break; }
    case 'postal': if (G) postal(G).then(ok => { if (ok) UI.toast('🖼️ Postal lista para compartir', 'g'); }).catch(() => UI.toast('No se pudo crear la postal')); break;
    case 'share': {
      const g = G, base = (document.querySelector('meta[property="og:url"]') || {}).content || location.href.split('#')[0], url = g && g.retoCode ? base + '#reto=' + g.retoCode : base;
      const txt = g && g.retoCode ? tr(`¡Llegué a ${fmt(g.p.s)} m en la carrera del día de Run Scooter! ¿Me ganas hoy? Mi código de reto:`) + ' ' + g.retoCode + ' 🛴' : g ? tr(`¡Hice ${fmt(g.score)} puntos, ${fmt(g.p.s)} m y ${g.deliv} entregas en Run Scooter! ¿Me ganas?`) + ' 🛴' : tr('¡Juega Run Scooter, la ciclovía sin fin!') + ' 🛴';
      const P = window.Capacitor && window.Capacitor.Plugins;
      const wa = () => { window.open('https://wa.me/?text=' + encodeURIComponent(txt + ' ' + url), '_blank'); };
      if (P && P.Share) P.Share.share({ title: 'Run Scooter', text: txt, url }).catch(wa);
      else if (navigator.share) navigator.share({ title: 'Run Scooter', text: txt, url }).catch(e => { if (!e || e.name !== 'AbortError') wa(); });
      else wa();
      break;
    }
  }
}

/* (2.7) Postal de la partida: una imagen de 1080 × 1350 para compartir en redes (sin datos personales, sin internet) */
function postalCanvas(g) {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const x = c.getContext('2d');
  const bg = '#0e6378', ac = '#d9a52f', paper = '#f3efe0', ink = '#151515', T = '"Titulos", "Arial Black", sans-serif', B = '"Cuerpo", Georgia, serif';
  const dib = x.fillText.bind(x); x.fillText = (s, a, b) => dib(tr(s), a, b, x.textAlign === 'center' ? 960 : x.textAlign === 'left' ? 440 : 230);   /* en el idioma elegido y sin salirse del papel */
  x.fillStyle = bg; x.fillRect(0, 0, 1080, 1350);
  for (let i = 0; i < 26; i++) { x.fillStyle = i % 2 ? 'rgba(255,255,255,.04)' : 'rgba(0,0,0,.05)'; x.fillRect(0, i * 52, 1080, 26); }
  x.fillStyle = '#2b2d33'; x.beginPath(); x.moveTo(110, 1350); x.lineTo(470, 610); x.lineTo(610, 610); x.lineTo(970, 1350); x.fill();
  x.strokeStyle = '#f3efe0'; x.lineWidth = 8; x.setLineDash([46, 38]);
  for (const k of [-1, 0, 1]) { x.beginPath(); x.moveTo(540 + k * 35, 620); x.lineTo(540 + k * 215, 1350); x.stroke(); }
  x.setLineDash([]); x.fillStyle = ac; x.fillRect(0, 0, 1080, 18); x.fillRect(0, 1332, 1080, 18);
  x.textAlign = 'center'; x.fillStyle = paper; x.font = '700 120px ' + T; x.fillText('RUN SCOOTER', 540, 170);
  x.fillStyle = ac; x.font = '700 44px ' + T; x.fillText('LA CICLOVÍA SIN FIN', 540, 236);
  x.fillStyle = paper; x.fillRect(150, 290, 780, 470); x.strokeStyle = ink; x.lineWidth = 6; x.strokeRect(150, 290, 780, 470);
  x.fillStyle = ink; x.font = '700 40px ' + T; x.fillText(g.ch ? '★ CARRERA DEL DÍA' : 'FIN DE LA EDICIÓN Nº ' + (g.edition + 1), 540, 360);
  x.font = '700 132px ' + T; x.fillText(fmt(g.score), 540, 500); x.font = '400 38px ' + B; x.fillText('puntos', 540, 548);
  const row = (k, v, y) => { x.textAlign = 'left'; x.font = '400 36px ' + B; x.fillText(k, 200, y); x.textAlign = 'right'; x.font = '700 40px ' + T; x.fillText(v, 880, y); };
  row('Distancia', fmt(g.p.s) + ' m', 620); row('Entregas · perfectas', g.deliv + ' · ' + g.perf, 672); row(g.ped ? 'Pedidos a barrios' : 'Trucos', String(g.ped ? g.pedN : g.tricks), 724);
  x.fillStyle = bg; x.fillRect(0, 1080, 1080, 252); x.fillStyle = ac; x.fillRect(0, 1080, 1080, 6);
  x.textAlign = 'center'; x.fillStyle = paper; x.font = '700 46px ' + T; x.fillText((VEHI[g.veh.id] || g.veh).name.toUpperCase(), 540, 1150);
  x.font = '400 34px ' + B; x.fillText(tr('¿Me ganas?') + ' ' + new Date().toLocaleDateString(LOC()), 540, 1210);
  x.fillStyle = ac; x.font = '700 30px ' + T; x.fillText(((document.querySelector('meta[property="og:url"]') || {}).content || '').replace(/^https?:\/\//, ''), 540, 1290);
  return c;
}
async function postal(g) {
  const c = postalCanvas(g), blob = await new Promise(r => c.toBlob(r, 'image/png')); if (!blob) return false;
  const name = 'run-scooter-' + dayKey() + '.png', P = window.Capacitor && window.Capacitor.Plugins;
  if (P && P.Filesystem && P.Share) {
    try {
      const data = await new Promise((ok, no) => { const fr = new FileReader(); fr.onload = () => ok(String(fr.result).split(',')[1]); fr.onerror = no; fr.readAsDataURL(blob); });
      await P.Filesystem.writeFile({ path: name, data, directory: 'CACHE' }); const u = await P.Filesystem.getUri({ path: name, directory: 'CACHE' });
      await P.Share.share({ title: 'Run Scooter', url: u.uri, dialogTitle: tr('Compartir postal') }); return true;
    } catch (e) { /* cae al método web */ }
  }
  try { const f = new File([blob], name, { type: 'image/png' }); if (navigator.canShare && navigator.canShare({ files: [f] }) && matchMedia('(pointer:coarse)').matches) { await navigator.share({ files: [f], title: 'Run Scooter' }); return true; } } catch (e) { if (e && e.name === 'AbortError') return false; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000); return true;
}

/* ---- entrada: deslizar / teclado ---- */
/* cada barrio nuevo queda en el mapa y da monedas */
function mapVisit(z) { const M = SV.S.orbe.zv; if (!ZONES[z]) return; const nuevo = !M[z]; M[z] = (M[z] | 0) + 1; if (nuevo) { SV.S.coins += 50; UI.toast('🗺 Barrio nuevo en tu mapa: ' + ZONES[z].name + ' · ◉ +50', 'g'); } }
let sw = null;
function key(k) { if (mode === 'play' && G && G.p.alive && (Q.length < 4 || k === 'k')) Q.push(k); }
window.addEventListener('pointerdown', e => { if (mode !== 'play') return; if (e.target.closest && e.target.closest('button')) return; if (sw && !sw.used && sw.id !== e.pointerId) return; if (e.pointerType === 'touch' && e.clientY > innerHeight - 10) return;   /* ahí empieza el gesto de ir al inicio */ sw = { x: e.clientX, y: e.clientY, id: e.pointerId, used: false }; }, { passive: true });
window.addEventListener('pointermove', e => {
  if (!sw || sw.used || e.pointerId !== sw.id) return; const dx = e.clientX - sw.x, dy = e.clientY - sw.y, th = clamp(Math.min(innerWidth, innerHeight) * 0.06, 16, 32);
  if (Math.max(Math.abs(dx), Math.abs(dy)) < th) return; sw.used = true;
  key(Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'L' : 'R') : (dy < 0 ? 'U' : 'D'));
}, { passive: true });
window.addEventListener('pointerup', e => { if (sw && sw.id === e.pointerId) sw = null; }, { passive: true });   /* (2.6) multitáctil: un segundo dedo no borra el deslizamiento */
window.addEventListener('pointercancel', e => { if (sw && sw.id === e.pointerId) sw = null; }, { passive: true });
window.addEventListener('keyup', e => { if ((e.key === 'x' || e.key === 'X' || e.key === 'Control') && G) Q.push('k'); });
window.addEventListener('keydown', e => {
  const k = e.key, m = { ArrowLeft: 'L', a: 'L', A: 'L', ArrowRight: 'R', d: 'R', D: 'R', ArrowUp: 'U', w: 'U', W: 'U', ' ': 'U', ArrowDown: 'D', s: 'D', S: 'D', f: 'B', F: 'B', Shift: 'B', q: 'Q', Q: 'Q', e: 'E', E: 'E', x: 'K', X: 'K', Control: 'K' }[k];
  if (m && (mode === 'play')) { e.preventDefault(); if (!e.repeat) key(m); return; }
  if ((k === 'p' || k === 'P') && (mode === 'play' || mode === 'pause')) { e.preventDefault(); pause(mode === 'play'); }
  if (k === 'Escape' && !(mode === 'menu' && UI.cur === 'sCover' && !PANT.abierta())) { e.preventDefault(); PANT.atras(); }
  if (k === 'Enter' && mode === 'menu' && UI.cur === 'sCover' && !document.querySelector('.ov.on')) nivAbrir(nivMax());
});
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b) return; act(b.dataset.act, b.dataset.arg, e.target); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (mode === 'play') pause(true); if (AU.ctx) AU.ctx.suspend().catch(() => {}); } else if (AU.ctx) AU.ctx.resume().catch(() => {}); });

/* ---- bucle principal ---- */
function loop(ts) {
  requestAnimationFrame(loop);
  now = ts / 1000; let dt = Math.min(0.1, Math.max(0, now - (last || now))); last = now; dtR = dt;
  try { tick(dt); } catch (e) { ERR.push('tick: ' + (e && e.stack || e)); }
}
function tick(dt) {
  let g = DEMO, view = 'menu';
  if (mode === 'menu' && UI.cur === 'sGarage') { g = GAR; view = 'garage'; }
  else if (mode !== 'menu') { g = G; view = 'play'; }
  if (!g) return; PANT.jugando(mode === 'play' || mode === 'count');
  if (mode !== 'play') R.calienta(mode === 'menu' ? 6 : 3);
  if (mode === 'menu' && (UI.cur === 'sRank' || UI.cur === 'sStory' || UI.cur === 'sMis' || UI.cur === 'sAch' || UI.cur === 'sMent' || UI.cur === 'sSet' || UI.cur === 'sNiv' || UI.cur === 'sTienda')) return;
  if (mode === 'pause') { if (tick.pz > 2 && now - tick.pt < 0.5) return; tick.pz = (tick.pz | 0) + 1; tick.pt = now; dt = 0; } else tick.pz = 0;   /* en pausa la imagen no cambia: no se gasta batería redibujándola */
  if (mode === 'play' || (mode === 'menu' && view === 'menu')) {
    acc += dt; let n = 0;
    while (acc >= DT && n < 14) {
      let inp = mode === 'play' ? (Q.shift() || null) : null;
      if ((autoplay || mode === 'menu') && n % 3 === 0) inp = aiThink(g, mode === 'menu' ? 0.85 : 1) || inp;
      if (!inp && (autoplay || mode === 'menu') && (g._bt = (g._bt || 0) + 1) % 40 === 0 && g.p.en > g.enMax * 0.5 && !g.p.brake) inp = 'B';
      step(g, DT, inp); if (g.guia && mode === 'play') guiaStep(g, DT); acc -= DT; n++;
    }
    if (n >= 14) acc = 0;
    events(g);
    if (mode === 'menu' && !g.p.alive && g.p.deadT > 1.5) { newDemo(); }
    if (mode === 'play') {
      if (g.rec) ghostRec(g);
      if (g.reto && !g.reto.ok && g.p.s > g.reto.d) { g.reto.ok = 1; UI.toast('🎯 ¡Superaste el reto de tu amigo!', 'g'); AU.sfx('rank'); }
      if (g.ghost) { const q = g.ghostQ = ghostAt(g.ghost, g.t); if (q && !g.ghost.ah && g.t > 3 && g.p.s > q.s + 2) { g.ghost.ah = 1; UI.toast('👻 ¡Pasaste a tu fantasma de hoy!', 'g'); AU.sfx('combo'); } }
      UI.updHud(g);
      if ((misT += dt) > 0.3) { misT = 0; checkMissions(g, false); if (g.niv) nivTick(g, false); }
      if (!g.p.alive && g.p.deadT > 1.1 && !overShown) onDeath();
      fpsA.push(dt); if (fpsA.length > 240) fpsA.shift();
      CAL.mide(dtR);
    }
  } else if (mode === 'dead' || mode === 'over') {
    if (mode === 'dead') { reviveT -= dt; $('rvRing').textContent = Math.max(0, Math.ceil(reviveT)); if (reviveT <= 0) endRun(); }
    if (g.win) { g.p.inv = 99; g._wt = (g._wt || 0) + 1; } step(g, Math.min(dt, 0.05), g.win && g._wt % 3 === 0 ? aiThink(g, 1) : null); g.ev.length = 0;
  } else if (mode === 'count') {
    count -= dt; const el = $('hCnt'); el.hidden = count <= 0; el.textContent = Math.ceil(count);
    if (count <= 0) { mode = 'play'; acc = 0; }
  }
  if (view !== 'garage') RN.trail(g, dt, g.evt === 'carnaval' && SV.S.cos.estela === 't0' ? 't2' : SV.S.cos.estela);
  const rn = view === 'play' && RN.rk > 0.35; if (rn !== tick.rain) { tick.rain = rn; $('rain').classList.toggle('on', rn); AU.rainOn(rn); }
  if (rn && mode === 'play' && Math.random() < dt * 0.06) { const f = $('flash'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); setTimeout(() => AU.sfx('thunder'), 300 + Math.random() * 600); }
  if (SV.S.set.fps && mode === 'play') { const f = fpsA.length ? fpsA.length / fpsA.reduce((a, b) => a + b, 0) : 0; $('hFps').textContent = Math.round(f) + ' FPS · ' + R.draws + ' dibujos'; }
  AU.tempo = 112 + (g.p.v > 14 ? Math.min(26, (g.p.v - 14) * 1.2) : 0); AU.inPlay = mode === 'play' || mode === 'count'; AU.estado(g, mode);
  const sir = mode === 'play' && !!(g.pol && g.pol.k === 'pol'); if (sir !== tick.sir) { tick.sir = sir; AU.sirenOn(sir); }
  ponTinta(view === 'play' ? g : null); RN.frame(g, view, now, dt);
}

/* ---- inicio ---- */
function boot() {
  SV.load(); if (SV._imp) setTimeout(() => UI.toast('🌐 Tus dos partidas ya son una sola', 'g'), 900);
  if (SV.S.set.qn > 0 && SV.S.set.qd !== dayKey()) SV.S.set.qn--; SV.S.set.qd = dayKey();   /* cada día prueba un escalón mejor */
  idiomaIni(); const cv = $('cv'); let ok = false;
  try { ok = R.init(cv); } catch (e) { ERR.push('webgl: ' + e.message); }
  if (!ok) { document.body.insertAdjacentHTML('beforeend', '<div class="nogl"><div><h1 class="mega" style="font-size:60px;color:#1d4e79">RUN SCOOTER</h1><p>Tu navegador no tiene WebGL activado. Prueba con Chrome, Safari o Firefox actualizados.</p><p lang="en">Your browser has no WebGL. Try an up-to-date Chrome, Safari or Firefox.</p></div></div>'); return; }
  applyQuality();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => UI.fit()); document.body.classList.toggle('lh', !!SV.S.set.lh);
  RN.init(); AU.set(SV.S.set.sfx, SV.S.set.music);
  const atlas = boot.atlas = () => { try { R.texture(makeAtlas()); } catch (e) { ERR.push('atlas: ' + e.message); } };
  const fl = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('40px "Titulos"'), document.fonts.load('800 40px "Cuerpo"')]) : Promise.resolve();
  Promise.race([fl, new Promise(r => setTimeout(r, 1500))]).then(atlas, atlas);
  newDemo(); refreshPlayer(); UI.show('sCover'); $('hFps').hidden = !SV.S.set.fps;
  $('fImp').addEventListener('change', e => { const f = e.target.files && e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { if (importJSON(String(r.result))) { refreshPlayer(); UI.show('sSet'); UI.toast('Partidas importadas ✔'); } else UI.toast('Archivo no válido'); }; r.readAsText(f); e.target.value = ''; });
  const bk = $('bBrake'), rel = () => { if (bk.classList.contains('hit')) { bk.classList.remove('hit'); if (G) Q.push('k'); } };
  bk.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (mode !== 'play') return; try { bk.setPointerCapture(e.pointerId); } catch (x) { /* sin captura */ } key('K'); bk.classList.add('hit'); });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) bk.addEventListener(t, rel);
  for (const [id, k] of [['bDelL', 'Q'], ['bDelR', 'E']]) $(id).addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (mode === 'play') key(k); });
  AU.style = SV.S.set.mus || 'mix';
  const bb = $('bBoost'); bb.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (mode !== 'play') return; key('B'); bb.classList.add('hit'); clearTimeout(bb._t); bb._t = setTimeout(() => bb.classList.remove('hit'), 70); });
  /* mundo abierto primero (regla del autor): el regalo diario ya no abre una ventana que tapa el juego; se entrega solo y se avisa */
  setTimeout(() => { const S = SV.S; if (S.daily.last !== dayKey()) claimDaily(); }, 600);
  /* (2.8) un enlace con #reto=XXXXXX acepta el reto de un amigo; el código se valida y se borra de la barra */
  const hm = /[#&]reto=([0-9A-Za-z-]{6,12})/.exec(location.hash || ''); if (hm) { setTimeout(() => retoAccept(hm[1]), 1400); try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* sin historial */ } }
  TIENDA.iniciar(); AVISO.iniciar(); PANT.iniciar();
  requestAnimationFrame(loop);
  if ('serviceWorker' in navigator && /^https?:/.test(location.protocol) && !window.Capacitor && !/[?&]nosw/.test(location.search)) navigator.serviceWorker.register('sw.js').catch(e => ERR.push('sw: ' + e.message));
}
window.__RS = { AU, simulate, aiThink, ERR, get G() { return G; }, get mode() { return mode; }, get S() { return SV.S; }, start: startRun, menu: toMenu, act, key, set autoplay(v) { autoplay = !!v; }, R, RN, UI, SV, exportJSON, exportCSV, importJSON, VERSION, NIV, REW, CANAL, PANT, CAL, startNivel: n => startRun(false, false, false, n), nivTick, TIENDA, AVISO, dib: { vin: () => TEMP.flatMap(T => T.comic.slice(0, 2).map((v, i) => COMIC.vin(v, T.col, i))), guias: () => Object.keys(CARA2).filter(k => k === 'loca' || k === 'sombra').map(k => avatar(guiaDe(k))), ico: () => Object.values(ICO.V).map((d, i) => ICO.svg(Object.keys(ICO.V)[i])) } };
boot();
