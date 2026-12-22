/*
 * Service worker : rend le jeu jouable hors ligne une fois ouvert une première fois.
 * Stratégie : on répond depuis le cache tout de suite, et on rafraîchit le cache en
 * arrière-plan (la nouvelle version s'affiche au lancement suivant).
 * À chaque publication d'une nouvelle version : incrémenter VERSION.
 */
const VERSION = 'agent-8484ce2d61';
const FICHIERS = ['./', 'index.html', 'style.css', 'missions.js', 'jeu.js', 'manifest.webmanifest', 'icones/icone-192.png', 'icones/icone-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const cle = req.mode === 'navigate' ? 'index.html' : req;
    const enCache = await cache.match(cle, { ignoreSearch: true });
    const reseau = fetch(req).then(rep => {
      if (rep && rep.ok) cache.put(cle, rep.clone());
      return rep;
    }).catch(() => null);
    if (enCache) { e.waitUntil(reseau); return enCache; }
    return (await reseau) || new Response('Hors ligne : ouvre le jeu une première fois avec Internet.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }));
});
