// Run Scooter para Windows, Mac y Linux (Electron). El juego es el mismo HTML de la web, servido desde el propio programa: no necesita internet.
// Seguridad: la página corre aislada (sandbox, sin Node), no puede navegar fuera ni abrir ventanas; los enlaces https se abren en el navegador del jugador;
// se niega todo permiso (cámara, ubicación…) y solo se sirven archivos de la carpeta juego/.
'use strict';
const { app, BrowserWindow, Menu, protocol, session, shell } = require('electron');
const fs = require('node:fs'), path = require('node:path');
const RAIZ = path.join(__dirname, 'juego'), BASE = 'juego://run/';
const TIPO = { '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
protocol.registerSchemesAsPrivileged([{ scheme: 'juego', privileges: { standard: true, secure: true, supportFetchAPI: true } }]);
let win = null;

function servir(req) {
  let p; try { p = decodeURIComponent(new URL(req.url).pathname); } catch { return new Response('', { status: 400 }); }
  if (p.endsWith('/')) p += 'index.html';
  const f = path.normalize(path.join(RAIZ, p)), t = TIPO[path.extname(f)];
  if (!f.startsWith(RAIZ + path.sep) || !t) return new Response('', { status: 404 });
  try { return new Response(fs.readFileSync(f), { headers: { 'content-type': t, 'x-content-type-options': 'nosniff' } }); } catch { return new Response('', { status: 404 }); }
}
const fuera = u => { try { if (new URL(u).protocol === 'https:') shell.openExternal(u); } catch { /* dirección mal escrita: no se abre */ } };

function menu() {
  const es = app.getLocale().startsWith('es'), t = (a, b) => es ? a : b;
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    ...(process.platform === 'darwin' ? [{ role: 'appMenu' }] : []),
    { label: t('Juego', 'Game'), submenu: [
      { label: t('Edición Orbe', 'Orbe Edition'), click: () => win && win.loadURL(BASE + 'orbe/index.html') },
      { label: t('Edición Original', 'Original Edition'), click: () => win && win.loadURL(BASE + 'index.html') },
      { type: 'separator' }, { label: t('Pantalla completa', 'Full screen'), role: 'togglefullscreen' }, { label: t('Salir', 'Quit'), role: 'quit' }] }]));
}
function abrir() {
  win = new BrowserWindow({ width: 1280, height: 800, minWidth: 380, minHeight: 600, backgroundColor: '#111111', autoHideMenuBar: true, title: 'Run Scooter',
    webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false, webviewTag: false, devTools: !app.isPackaged, spellcheck: false } });
  win.webContents.setWindowOpenHandler(({ url }) => { fuera(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith(BASE)) { e.preventDefault(); fuera(url); } });
  win.webContents.on('will-attach-webview', e => e.preventDefault());
  win.on('closed', () => { win = null; }); win.loadURL(BASE + 'orbe/index.html');
  // comprobación de la publicación: abre, mira que el juego arrancó y se cierra
  if (process.argv.includes('--comprobar')) win.webContents.once('did-finish-load', () => setTimeout(() => win.webContents.executeJavaScript('window.__RS ? __RS.mode + " " + __RS.ERR.join("|") : "no arrancó"').then(r => { console.log('comprobar:', r); app.exit(/^menu/.test(r) ? 0 : 1); }), 4000));
}
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  app.whenReady().then(() => {
    protocol.handle('juego', servir); session.defaultSession.setPermissionRequestHandler((w, p, cb) => cb(p === 'fullscreen')); session.defaultSession.setPermissionCheckHandler((w, p) => p === 'fullscreen');
    menu(); abrir(); app.on('activate', () => { if (!win) abrir(); });
  });
  app.on('window-all-closed', () => app.quit());
}
