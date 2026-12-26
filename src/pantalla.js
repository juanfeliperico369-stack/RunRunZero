/* ===== (3.2) PANTALLA · el juego se porta como app, no como página =====
   Atrás (botón, gesto o Esc), bordes del sistema, pantalla completa, portada que siempre cabe y calidad que se ajusta sola. */
const PANT = {
  gestos: false, abajo: 0, sal: 0,
  nativo() { return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()); },
  abierta() { for (const o of ['oConf', 'oRead', 'oMent', 'oMapa', 'oComic', 'oAviso', 'oPre', 'oNivel', 'oDaily', 'oPause', 'oRevive', 'oOver']) if ($(o).classList.contains('on')) return o; return ''; },
  /* un solo Atrás para todo: cierra lo que esté encima. Devuelve false cuando ya no queda nada que cerrar */
  atras() {
    const o = this.abierta(), btn = { oConf: 'cfNo', oRead: 'closeRead', oMent: 'closeMent', oMapa: 'closeMapa', oComic: 'cmOk', oPre: 'preNo', oDaily: 'daily', oPause: 'resume', oRevive: 'norevive', oOver: 'quit', oNivel: 'quit' }[o];
    if (o === 'oAviso') { const b = $('avOk'); if (b && !b.disabled) b.click(); return true; }
    if (o) { if (o === 'oRead' || o === 'oMent' || o === 'oMapa') { UI.ov(o, 0); if (o === 'oRead') UI.story(); } else act(btn, undefined, $(o)); return true; }
    if (mode === 'play') { pause(true); return true; }
    if (mode !== 'menu') return true;
    if (UI.cur !== 'sCover') { act('go', 'sCover', document.body); return true; }
    if (now - this.sal < 2.2) return false; this.sal = now; UI.toast('Toca Atrás otra vez para salir'); return true;
  },
  /* en el navegador, un escalón propio en el historial recibe el gesto de Atrás */
  escalon() { if (this.nativo() || !/^https?:/.test(location.protocol)) return; try { if (!(history.state && history.state.rs)) history.pushState({ rs: 1 }, ''); } catch (e) { /* sin historial */ } },
  completa() {
    if (this.nativo() || !SV.S.set.full || !matchMedia('(pointer:coarse)').matches || document.fullscreenElement || matchMedia('(display-mode: standalone)').matches) return;
    const e = document.documentElement; if (e.requestFullscreen) try { const p = e.requestFullscreen({ navigationUI: 'hide' }); if (p && p.catch) p.catch(() => {}); } catch (x) { /* el navegador no quiso */ }
  },
  jugando(on) { if (on === this._j) return; this._j = on; const P = plugin('Pantalla'); if (P && P.jugar) P.jugar({ on }).catch(() => {}); },
  async iniciar() {
    window.addEventListener('popstate', () => { if (this.atras()) this.escalon(); else history.back(); });
    document.addEventListener('pointerup', () => this.escalon(), { passive: true });
    const App = plugin('App'); if (App) App.addListener('backButton', () => { if (!this.atras()) (App.minimizeApp || App.exitApp).call(App); });
    const P = plugin('Pantalla'); if (P && P.datos) try { const d = await P.datos(); this.gestos = !!d.gestos; this.abajo = clamp(+d.abajo || 0, 0, 64); document.documentElement.style.setProperty('--gb', this.abajo + 'px'); document.body.classList.toggle('gestos', this.gestos); } catch (e) { /* sin datos: valen los bordes del navegador */ }
    /* nada de rebote, pellizco, doble toque ni menú de imagen: solo se mueve la lista que uno está tocando */
    const no = e => { if (e.cancelable) e.preventDefault(); }, campo = e => e.target.closest && e.target.closest('input');
    document.addEventListener('touchmove', e => { if (e.touches.length > 1 || !(e.target.closest && e.target.closest('.page,.pin,.cbody'))) no(e); }, { passive: false });
    for (const t of ['gesturestart', 'gesturechange', 'dragstart']) document.addEventListener(t, no, { passive: false });
    document.addEventListener('dblclick', e => { if (!campo(e)) no(e); }); document.addEventListener('contextmenu', e => { if (!campo(e)) no(e); }); document.addEventListener('wheel', e => { if (e.ctrlKey) no(e); }, { passive: false });
    let ap = innerWidth > innerHeight, cua = 0;
    window.addEventListener('resize', () => { if (cua) return; cua = requestAnimationFrame(() => { cua = 0; const h = innerWidth > innerHeight; if (h !== ap) { ap = h; sw = null; if (mode === 'play') pause(true); } applyQuality(); tick.pz = 0; if (UI.cur === 'sCover') UI.fit(); }); });
    document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && mode === 'play') pause(true); });
  },
  /* la portada cabe entera: si falta alto se van quitando adornos en orden, nunca botones */
  cabe() {
    const C = $('sCover'), B = C.querySelector('.cbody'), A = C.querySelector('.cacc'), N = 7; let n = 0; const poner = k => { for (let i = 1; i <= N; i++) C.classList.toggle('a' + i, i <= k); };
    const sobra = () => B.scrollHeight > B.clientHeight + 1 || A.scrollHeight > A.clientHeight + 1 || A.getBoundingClientRect().bottom > B.getBoundingClientRect().bottom + 1;
    poner(0); while (n < N && sobra()) poner(++n); C.classList.toggle('mueve', n === N && sobra());
  }
};

/* Calidad «auto»: mira el ritmo real cada segundo y medio y sube o baja un escalón. Guarda el que sirvió para la próxima vez.
   0 nítida · 1 y 2 menos puntos · 3 menos detalle lejano · 4 lo mínimo · 5 sin pasada de cómic */
const CAL = {
  E: [[1.5, 0], [1.25, 0], [1, 0], [1, 1], [0.8, 1], [0.8, 1]], t: 0, n: 0, v: [], bien: 0, espera: 0, antes: 0, techo: 0, alto: 0,
  niv() { return SV.S.set.q === 'auto' ? clamp(SV.S.set.qn | 0, 0, 5) : SV.S.set.q === 'baja' ? 4 : 0; },
  baja() { return this.E[this.niv()][1] === 1; },
  mide(dt) {
    if (SV.S.set.q !== 'auto' || dt <= 0) return; if (this.espera > 0) { this.espera -= dt; return; } this.v.push(dt); this.t += dt; if (this.t < 1.5) return;
    const v = this.v.sort((a, b) => a - b), n = v.length, med = v[n >> 1], p85 = v[Math.floor(n * 0.85)], S = SV.S.set, k = this.niv(); this.v = []; this.t = 0; if (n < 8) return;
    /* si bajar dos escalones no sirvió de nada, el celular tiene el ritmo limitado (ahorro de batería): se devuelve lo quitado */
    if (this.antes && k - this.desde >= 2) { if (med > this.antes * 0.93) { this.pon(this.desde); this.alto = 1; this.antes = 0; return; } this.antes = 0; }
    if (this.alto) return;
    if (med > 1 / 45 || p85 > 1 / 30) { this.bien = 0; if (++this.n >= 2) { this.n = 0; const max = S.comic ? 5 : 4; if (k < max) { if (!this.antes) { this.antes = med; this.desde = k; } this.techo = Math.max(this.techo, k + 1); this.pon(k + 1); } } }
    else { this.n = 0; if (med < 1 / 56 && p85 < 1 / 48) { if (++this.bien >= 14 && k > 0 && k > this.techo) { this.bien = 0; this.pon(k - 1); } } else this.bien = 0; }
  },
  pon(k) {
    const S = SV.S.set; S.qn = k; if (k === 5 && S.comic) { S.comic = 0; S.comicAuto = 1; ponTinta.u = null; UI.toast('Apagué la estética de cómic para que ruede fluido. Vuelve a encenderla en Ajustes'); } else if (k < 5 && S.comicAuto && !S.comic) { S.comic = 1; S.comicAuto = 0; ponTinta.u = null; }
    SV.save(); this.espera = 0.6; applyQuality();
  }
};
