/* GestCard 3.2.25 — Service Worker
   Cache version aligned with index.html and version.json.
   Only files included in this distribution are precached. */
'use strict';
const VERSAO = 'gestcard-v3.2.25-ciclo-fatura-referencia-soberana';
const CACHE_APP = VERSAO + '-app';
const CACHE_EXT = VERSAO + '-ext';
const ARQUIVOS = ['./', './index.html', './manifest.json'];
const SEM_CACHE = ['script.google.com', 'script.googleusercontent.com'];
const EXTERNOS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdnjs.cloudflare.com'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_APP).then(cache => cache.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => !key.startsWith(VERSAO)).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('message', event => { if (event.data === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (SEM_CACHE.includes(url.hostname)) return;
  if (url.origin === self.location.origin) {
    if (url.pathname.endsWith('/version.json') || url.pathname.endsWith('/config.json')) {
      event.respondWith(fetch(request.url, { cache: 'no-store' }).catch(() => new Response('{}', { headers: { 'Content-Type': 'application/json' } })));
      return;
    }
    if (request.mode === 'navigate') {
      event.respondWith(fetch(request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(response => {
        if (response.ok) { const copy = response.clone(); caches.open(CACHE_APP).then(cache => cache.put('./index.html', copy)); }
        return response;
      }).catch(() => caches.match('./index.html')));
      return;
    }
    event.respondWith(caches.match(request).then(cached => {
      const network = fetch(request).then(response => { if (response.ok) { const copy = response.clone(); caches.open(CACHE_APP).then(cache => cache.put(request, copy)); } return response; }).catch(() => cached);
      return cached || network;
    }));
    return;
  }
  if (EXTERNOS.includes(url.hostname)) event.respondWith(caches.open(CACHE_EXT).then(cache => cache.match(request).then(cached => {
    const network = fetch(request).then(response => { if (response.ok) cache.put(request, response.clone()); return response; }).catch(() => cached);
    return cached || network;
  })));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(windows => {
    for (const client of windows) if ('focus' in client) return client.focus();
    return self.clients.openWindow('./');
  }));
});
