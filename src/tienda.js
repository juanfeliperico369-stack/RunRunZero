/* ===== (3.0) QUIOSCO · compras, avisos y donación =====
   Reglas del autor: todo se gana jugando; comprar solo adelanta. Un aviso por nivel subido, nunca más (100 niveles = 100 avisos).
   La partida es del jugador: vive en su aparato, sin cuentas ni servidores. Las compras las cobra y las recuerda la tienda (Play o App Store). */
const NEG = /*NEGOCIO*/{ precioTodo: 'US$3', precioLlave: 'US$0.49', productos: {}, admob: {}, donar: '', tiendas: [], descargas: '', pagina: '' }/*FIN*/;
const plugin = n => { const P = window.Capacitor && window.Capacitor.Plugins; return P && P[n] || null; };
const plataforma = () => window.Capacitor && window.Capacitor.getPlatform ? window.Capacitor.getPlatform() : 'web';
const enlace = u => { if (String(u || '').indexOf('https:') !== 0) { UI.toast('Pronto', 'g'); return; } window.open(u, '_blank', 'noopener'); };

/* Todo abierto es un interruptor (S.abierto): no toca lo que el jugador ya ganó. En la página oficial y en las tiendas de PC viene puesto;
   en el celular lo enciende la compra. Si lo apagas, juegas la historia ganándolo todo y puedes volver a encenderlo. */
const puedeAbrir = () => CANAL !== 'movil' || !!SV.S.sinAvisos;
function darTodo() {   /* terminar el nivel 100 entrega el catálogo entero, de verdad y para siempre */
  const S = SV.S; for (const v of VEH) { S.owned[v.id] = 1; S.vup[v.id] = { v: 5, b: 5, h: 5 }; } for (const id in COSI) S.ownedCos[id] = 1; for (const u of UPG) S.up[u.id] = 5; for (const m of MENT) S.ment[m.id] = 1; S.clues = STORY.length;
}
const TIENDA = {
  precios: {}, listo: false, pend: null,
  st() { return window.CdvPurchase && window.CdvPurchase.store; },
  iniciar() {   /* solo existe en la versión de celular compilada con el complemento de compras (cordova-plugin-purchase 13) */
    const s = this.st(), C = window.CdvPurchase, P = NEG.productos; if (CANAL !== 'movil' || !s || !P.todo) return;
    try {
      const pl = plataforma() === 'ios' ? C.Platform.APPLE_APPSTORE : C.Platform.GOOGLE_PLAY, T = C.ProductType;
      s.register([{ id: P.todo, type: T.NON_CONSUMABLE, platform: pl }].concat([P.llave, P.propina1, P.propina2, P.propina3].map(id => ({ id, type: T.CONSUMABLE, platform: pl }))));
      s.when().productUpdated(p => { const o = p.getOffer(); if (o && o.pricingPhases[0]) this.precios[p.id] = o.pricingPhases[0].price; if (UI.cur === 'sTienda') UI.tienda(); })
        .approved(t => { t.products.forEach(p => this.entregar(p.id, t.transactionId)); t.finish(); })
        .receiptsReady(() => { if (s.owned(P.todo)) this.entregar(P.todo, 'recibo'); });
      s.initialize([pl]).then(() => { this.listo = true; });
    } catch (e) { ERR.push('tienda: ' + (e && e.message || e)); }
  },
  entregar(id, tx) {
    const S = SV.S, P = NEG.productos; if (tx !== 'recibo') { if ((S.txs || '').includes('|' + tx + '|')) return; S.txs = ((S.txs || '|') + tx + '|').slice(-4000); }
    if (id === P.todo) { const nuevo = !S.sinAvisos; S.sinAvisos = 1; if (nuevo) S.abierto = 1; if (nuevo) { AU.sfx('rank'); UI.toast('👑 ¡Todo abierto para siempre y sin avisos! Gracias', 'g'); } }
    else if (id === P.llave) { const it = this.pend; if (it && this.darItem(it)) this.pend = null; else { S.llaves = (S.llaves || 0) + 1; UI.toast('🔑 Tienes una llave: abre cualquier objeto del garaje', 'g'); } }
    else { S.propinas = (S.propinas || 0) + 1; AU.sfx('rank'); UI.toast('❤ ¡Gracias por apoyar a Run Scooter!', 'g'); }
    SV.save(); refreshPlayer(); if (UI.cur === 'sTienda') UI.tienda(); if (UI.cur === 'sGarage') UI.garage();
  },
  darItem(it) { const S = SV.S, [k, id] = it.split(':'); if (k === 'v' && VEHI[id]) { if (tieneV(id)) return false; S.owned[id] = 1; } else if (k === 'c' && COSI[id]) { if (tieneC(id)) return false; S.ownedCos[id] = 1; } else return false; checkAch(null); UI.toast('🔑 ' + (k === 'v' ? VEHI[id].name : COSI[id].name), 'g'); AU.sfx('buy'); return true; },
  comprar(k) { const s = this.st(), id = NEG.productos[k], p = this.listo && s && s.get(id), o = p && p.getOffer(); if (!o) { UI.toast('La tienda no está disponible ahora. Todo se gana jugando', 'm'); return; } o.order().then(e => { if (e && e.isError && e.code !== window.CdvPurchase.ErrorCode.PAYMENT_CANCELLED) UI.toast('La compra no se completó', 'm'); }); },
  restaurar() { const s = this.st(); if (!this.listo || !s) { UI.toast('La tienda no está disponible ahora. Todo se gana jugando', 'm'); return; } s.restorePurchases().then(() => { if (s.owned(NEG.productos.todo)) this.entregar(NEG.productos.todo, 'recibo'); UI.toast('Compras restauradas ✔'); }); }
};

/* Avisos: uno al subir de nivel. Con AdMob configurado sale el de verdad; sin red o sin cuenta, un aviso de la casa (EMSAY) */
const AVISO = {
  ini: false, cb: null,
  async iniciar() {
    const A = plugin('AdMob'), id = NEG.admob[plataforma()]; if (CANAL !== 'movil' || !A || !id || SV.S.sinAvisos) return; this.id = id;
    try { await A.initialize({ initializeForTesting: false }); const c = await A.requestConsentInfo().catch(() => null); if (c && c.isConsentFormAvailable && c.status === 'REQUIRED') await A.showConsentForm(); this.ini = true; this.preparar(); } catch (e) { ERR.push('avisos: ' + (e && e.message || e)); }
  },
  preparar() { const A = plugin('AdMob'); this.carg = false; if (this.ini && A) A.prepareInterstitial({ adId: this.id, npa: true }).then(() => { this.carg = true; }).catch(() => { this.carg = false; }); },
  toca(n) { return CANAL !== 'pago' && !SV.S.sinAvisos && n > (SV.S.camp.adv | 0); },
  async mostrar(n, cb) {
    if (!this.toca(n)) { cb(); return; } SV.S.camp.adv = n; SV.save(); AU.duck(1); const cb0 = cb; cb = () => { AU.duck(0); cb0(); };
    const A = plugin('AdMob'); if (this.ini && this.carg && A) { let fin = false; const h = [], ok = () => { if (fin) return; fin = true; h.forEach(x => x && x.remove && x.remove()); this.preparar(); cb(); }; try { for (const ev of ['interstitialAdDismissed', 'interstitialAdFailedToShow']) h.push(await A.addListener(ev, ok)); await A.showInterstitial(); return; } catch (e) { h.forEach(x => x && x.remove && x.remove()); if (fin) return; fin = true; } }
    this.casa(n, cb);
  },
  casa(n, cb) {
    const a = AVISOS[(n * 5 + 3) % AVISOS.length]; this.cb = cb; let t = 3; const S = SV.S;
    $('avBody').innerHTML = `<div class="aviso" style="--a:${a[3]};--b:${a[4]}"><small>Aviso</small><div class="em">${ICO.svg(ICO.E[a[5]] || 'freno')}</div><h3>${esc(a[0])}</h3><p class="g">${esc(a[1])}</p><p>${esc(a[2])}</p></div><p class="avp">${CANAL === 'movil' ? 'Sin avisos y todo abierto:' : 'Run Scooter es gratis. Si te gusta, apóyalo:'} <button class="lk" data-act="avTienda">${CANAL === 'movil' ? esc(TIENDA.precios[NEG.productos.todo] || NEG.precioTodo) : 'Quiosco'}</button></p><button class="btn pri big" id="avOk" data-act="avOk" disabled style="width:100%">3</button>`;
    UI.ov('oAviso', 1); const b = $('avOk'); clearInterval(this.iv); this.iv = setInterval(() => { t--; if (t > 0) b.textContent = t; else { clearInterval(this.iv); b.disabled = false; b.textContent = 'Seguir ▶'; } }, 1000); void S;
  },
  cerrar() { clearInterval(this.iv); UI.ov('oAviso', 0); const f = this.cb; this.cb = null; if (f) f(); }
};

UI.tienda = function () {
  const S = SV.S, P = NEG.productos, pr = (k, d) => esc(TIENDA.precios[P[k]] || d), ab = S.abierto; $('tdWallet').innerHTML = this.wallet(); let h = '';
  const caja = (cl, t, d, b) => `<div class="qz ${cl}"><h3>${t}</h3><p>${d}</p>${b}</div>`;
  if (CANAL === 'pago') h += caja('oro', '👑 Edición completa', 'Todo abierto y sin avisos, para siempre. Tu historia sigue donde la dejaste y puedes saltar a cualquier nivel. Gracias por comprar Run Scooter.', '');
  else if (CANAL === 'movil') {
    h += S.sinAvisos ? caja('oro', '👑 Todo abierto', 'Es tuyo para siempre, sin avisos y con todas las temporadas. Gracias por apoyar el juego.', '')
      : caja('oro', '👑 Todo abierto', 'Todos los vehículos, estilos, tintas, cámaras, niveles y temporadas, para siempre. Sin avisos. Un solo pago.', `<button class="btn red big" data-act="comprar" data-arg="todo">${pr('todo', NEG.precioTodo)}</button>`);
    if (!S.sinAvisos) h += caja('', '🔑 Una llave', `Abre un solo objeto, el que tú escojas en el garaje.${S.llaves ? ' Tienes: ' + S.llaves : ''}`, `<button class="btn" data-act="comprar" data-arg="llave">${pr('llave', NEG.precioLlave)}</button>`);
    h += caja('', '❤ Propina', 'No da nada a cambio, salvo nuestra gratitud y más Run Scooter.', `<div class="row">${['propina1', 'propina2', 'propina3'].map((k, i) => `<button class="btn" data-act="comprar" data-arg="${k}">${pr(k, ['US$1', 'US$3', 'US$5'][i])}</button>`).join('')}</div>`);
    h += '<button class="btn gh" data-act="restaurar" style="width:100%">Restaurar compras</button>';
  } else {
    h += caja('oro', '🔓 Aquí el juego es gratis y completo', 'Vehículos, estilos, tintas, cámaras y los cien niveles, abiertos desde el primer día. La historia sigue donde va.', '');
    h += caja('', '❤ Donar', 'Run Scooter lo hace una sola persona. Cualquier monto ayuda a que siga rodando.', `<button class="btn pri" data-act="donar">${NEG.donar ? 'Donar' : 'Pronto'}</button>`);
    h += caja('', '💾 Descargar gratis', 'Para Windows, Mac y Linux. Sin internet, sin cuentas y con tu partida en tu computador.', '<button class="btn" data-act="bajar">Descargar</button>');
    if (NEG.tiendas.length) h += caja('', '🛒 También en tiendas', 'Comprarlo ahí es otra forma de apoyarnos.', `<div class="tds">${NEG.tiendas.map((t, i) => `<button class="btn gh" data-act="tiendaExt" data-arg="${i}"${t.u ? '' : ' disabled'}><b>${esc(t.n)}</b><small>${t.u ? esc(t.p) : 'Pronto'}</small></button>`).join('')}</div>`);
  }
  if (/^https:/.test(NEG.comunidad || '')) h += caja('', '✉ Los lectores de EMSAY', 'Ahí salen los retos del domingo y las páginas que escribe la gente. Cuéntanos también qué te falló.', '<button class="btn pri" data-act="grupo">Entrar al grupo</button>');   /* (3.2) aparece sola cuando el autor pone el enlace en negocio.json */
  if (puedeAbrir()) h += `<div class="opt"><span>Todo abierto<small>Apágalo para ganarlo todo jugando, desde cero. No pierdes nada: puedes volver a encenderlo</small></span><button class="tg${ab ? ' on' : ''}" data-act="abrir">${ab ? 'SÍ' : 'NO'}</button></div>`;
  h += '<div class="qz fino"><p><b>Nada es exclusivo de compra.</b> Los cien niveles entregan todo el catálogo. Tu partida vive en tu aparato: expórtala en Ajustes cuando quieras.</p></div>';
  $('tdBody').innerHTML = h;
};
