/* (3.3) la antigua Edición Orbe se juntó con Run Scooter: esto borra su copia sin conexión y se retira. La partida no se toca. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('run-scooter-orbe-v')).map(k => caches.delete(k)))).then(() => self.registration.unregister()).then(() => self.clients.matchAll({ type: 'window' })).then(cs => cs.forEach(c => c.navigate(c.url).catch(() => {})))));
