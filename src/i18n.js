/* ===== (3.0) IDIOMAS =====
   El juego se escribe en español y se traduce al pintarse: un observador cambia los nodos de texto de la interfaz con el diccionario IDI.
   Los números se vuelven {0}, {1}… y {s} captura un nombre, que también se traduce. Lo que no esté en el diccionario queda en español (o en inglés, si existe).
   tools/idiomas.mjs comprueba que a ningún idioma le falte una frase de la interfaz ni de la historia principal. */
const IDI = /*IDIOMAS*/{ k: [], t: {} }/*FIN*/;
const LENG = { es: ['Español', 'es-CO'], en: ['English', 'en-US'], pt: ['Português', 'pt-BR'], fr: ['Français', 'fr-FR'], de: ['Deutsch', 'de-DE'], it: ['Italiano', 'it-IT'], ru: ['Русский', 'ru-RU'], ja: ['日本語', 'ja-JP'], zh: ['简体中文', 'zh-CN'], ko: ['한국어', 'ko-KR'] };
let LG = 'es'; const LOC = () => LENG[LG][1];
const TRD = { d: null, pats: [], c: new Map() }, NUM = /\d[\d.,\u00a0\u202f]*\d|\d/g;
function trCarga(l) {
  TRD.d = null; TRD.pats = []; TRD.c.clear(); if (l === 'es') return; const d = new Map(), t = IDI.t[l] || [], en = IDI.t.en || [];
  IDI.k.forEach((k, i) => { const v = t[i] || en[i]; if (!v) return; if (k.includes('{s}')) { const re = new RegExp('^' + k.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{s\}/g, '(.+?)').replace(/\{(\d)\}/g, '\\{$1\\}') + '$', 'i'); TRD.pats.push([re, v, k.length]); } else d.set(k.toLowerCase(), v); });
  TRD.pats.sort((a, b) => b[2] - a[2]); TRD.d = d;
}
function trCore(s, prof) {
  const n = [], k = s.replace(NUM, m => '{' + (n.push(m) - 1) + '}'), pon = v => v.replace(/\{(\d)\}/g, (_, i) => n[i] == null ? '' : n[i]); let v = TRD.d.get(k.toLowerCase());
  if (v) { v = pon(v); return s.length > 3 && s === s.toUpperCase() && s !== s.toLowerCase() ? v.toUpperCase() : v; }
  for (const p of TRD.pats) { const m = p[0].exec(k); if (!m) continue; let i = 1; return pon(p[1].replace(/\{s\}/g, () => { const g = pon(m[i++] || ''); return prof < 3 ? tr(g, prof + 1) : g; })); }
  return null;
}
/* traduce una frase; si no la encuentra entera, prueba por partes separadas por « · » */
function tr(s, prof = 0) {
  if (!TRD.d || !s) return s; const c = TRD.c.get(s); if (c !== undefined) return c; const m = /^(\s*(?:[^\p{L}\p{N}{¡¿«"+−(]+)?)([\s\S]*?)(\s*)$/u.exec(s); let r = null, q = s.trim();
  if (/\p{L}/u.test(q)) { r = trCore(q, prof); if (r != null) r = s.slice(0, s.length - s.trimStart().length) + r + s.slice(s.trimEnd().length); else if (m && m[1].trim() && m[2]) { r = trCore(m[2], prof); if (r != null) r = m[1] + r + m[3]; }
    const r0 = r; // «cita», progreso «(3 / 10)», premio final «+250» y «título: valor» se traducen por dentro
    let w; if (r == null && prof < 4) {
      if ((w = /^«([^«»]+)»$/.exec(q))) { const v = tr(w[1], prof + 1); if (v !== w[1]) r = '“' + v + '”'; }
      else if ((w = /^(.+?)(\s*\([\d\s.,/]+\)|\s[+−×]\s?[◉✦]?\s?[\d.,]+)$/u.exec(q))) { const v = tr(w[1], prof + 1); if (v !== w[1]) r = v + w[2]; }
      else if ((w = /^([^:]+?)(\s◉?\s?[\d.,]+)$/u.exec(q))) { const v = tr(w[1], prof + 1); if (v !== w[1]) r = v + w[2]; }
      else if ((w = /^¡([^¡!]+)!$/u.exec(q))) { const v = tr(w[1], prof + 1); if (v !== w[1]) r = v + '!'; }
      else if (!q.includes(' · ') && (w = /^([^:]{2,40}): (.+)$/u.exec(q))) { const x = tr(w[1], prof + 1), v = tr(w[2], prof + 1); if (x !== w[1] || v !== w[2]) r = x + ': ' + v; }
    }
    if (r == null && prof < 3 && q.includes('  ✦  ')) r = s.split('  ✦  ').map(x => tr(x, prof + 1)).join('  ✦  ');
    if (r == null && prof < 3 && (w = /^(.+?)( ·)$/u.exec(q))) { const v = tr(w[1], prof + 1); if (v !== w[1]) r = v + w[2]; }
    if (r == null && (w = /^(✦ \d+ \+ )(.+)$/u.exec(q))) r = w[1] + tr(w[2], prof + 1);
    if (r != null && r0 == null) r = s.slice(0, s.length - s.trimStart().length) + r + s.slice(s.trimEnd().length);
    if (r == null && prof < 3 && q.includes(' · ')) r = s.split(' · ').map(x => tr(x, prof + 1)).join(' · '); }
  if (r == null) { r = s; if (TRD.log && !prof && /\p{L}{2}/u.test(q)) TRD.log.add(q); } if (TRD.c.size > 4000) TRD.c.clear(); TRD.c.set(s, r); return r;
}
const T = s => tr(s);
/* observador: guarda el original en cada nodo para poder cambiar de idioma sin recargar */
const TRATR = ['aria-label', 'placeholder', 'title'];
function trNodo(n) {
  if (n.nodeType === 3) { if (n._t !== n.data) n._o = n.data; const v = tr(n._o); if (v !== n.data) { n._t = v; n.data = v; } else n._t = v; if (ICO.tiene(n.data)) ICO.parte(n, n._o); return; }
  if (n._eo !== undefined) { const h = ICO.html(tr(n._eo)); if (n.innerHTML !== h) n.innerHTML = h; return; }
  if (n.nodeType !== 1 || n.dataset.nt != null) return; for (const a of TRATR) if (n.hasAttribute(a)) { const o = n._a || (n._a = {}); if (o[a] === undefined || (o['$' + a] !== n.getAttribute(a))) o[a] = n.getAttribute(a); const v = tr(o[a]); o['$' + a] = v; if (v !== n.getAttribute(a)) n.setAttribute(a, v); }
  for (let c = n.firstChild, q; c; c = q) { q = c.nextSibling; trNodo(c); }
}
const OBS = typeof MutationObserver === 'function' ? new MutationObserver(l => { for (const m of l) { if (m.type === 'characterData') trNodo(m.target); else for (const n of m.addedNodes) if (n.isConnected) { trNodo(n); if (n.nodeType === 1 && n.dataset && !n.ownerSVGElement) MINI.llena(n.parentNode); } } }) : null;
function idioma(l, sinGuardar) {
  if (!LENG[l]) l = 'es'; LG = l; trCarga(l); document.documentElement.lang = LENG[l][1]; const u = $('ui'); if (OBS) OBS.disconnect();
  trNodo(u); if (OBS) OBS.observe(u, { subtree: true, childList: true, characterData: true });
  if (!sinGuardar) { SV.S.set.lang = l; SV.save(); UI.show(UI.cur); if (boot.atlas) boot.atlas(); }
}
function idiomaIni() { const S = SV.S; let l = S.set.lang; if (!LENG[l]) { l = 'es'; for (const x of navigator.languages || [navigator.language || 'es']) { const q = String(x).slice(0, 2).toLowerCase(); if (LENG[q]) { l = q; break; } } } idioma(l, true); }
const idiomaSel = () => `<div class="opt" style="display:block"><span>Idioma</span><div class="langs" data-nt>${Object.keys(LENG).map(l => `<button class="tg${l === LG ? ' on' : ''}" data-act="lang" data-arg="${l}" lang="${l}">${LENG[l][0]}</button>`).join('')}</div></div>`;
