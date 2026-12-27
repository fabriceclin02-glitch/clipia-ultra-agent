// Service worker de nettoyage (2026-12-27) : l'ancien panneau Ultra Agent (v28)
// mettait l'ancienne page en cache et la reservait indéfiniment aux visiteurs.
// Celui-ci supprime tous les caches, se désinscrit lui-même et recharge les
// pages ouvertes pour afficher le nouveau site.
self.addEventListener('install', e => {
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(k => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach(c => c.navigate(c.url));
  })());
});
