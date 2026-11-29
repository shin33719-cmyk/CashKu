const CACHE_NAME = 'cashku-v5';
const FILES = [
  'index.html',
  'manifest.json',
  'icon.png',
  'badge.png',
  'beranda.png',
  'riwayat.png',
  'pengingat.png',
  'profil.png',
  'pemasukan.png',
  'pengeluaran.png',
  'kantong.png'
];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(FILES).catch(()=>{}))
  );
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.map(k => {
      if (k !== CACHE_NAME) return caches.delete(k);
    })))
  );
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request).catch(()=> caches.match('index.html')))
  );
});
self.addEventListener('message', e => {
  if (e.data && e.data.type === 'NOTIF') {
    self.registration.showNotification('CashKu', {
      body: e.data.msg,
      icon: 'icon.png',
      badge: 'badge.png',
      vibrate: [200, 100, 200],
      tag: 'cashku-notif',
      renotify: true,
      data: { url: './' }
    });
  }
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clientList => {
      if (clientList.length > 0) return clientList[0].focus();
      if (clients.openWindow) return clients.openWindow('./');
    })
  );
});