const cacheName = "v1";
async function impl(e) {
let cache = await caches.open(cacheName); // Cache megnyitása, async
let cacheResponse = await cache.match(e.request); // Lookup
if (cacheResponse) // Ha megvan
return cacheResponse // Visszadjuk
else {
let networkResponse = await fetch(e.request); // Ha nincs meg, akkor elindítjuk a tényleges hálózati lekérdezést
cache.put(e.request, networkResponse.clone()) // Eltároljuk
return networkResponse; // Visszadjuk
}
}
self.addEventListener("fetch", e => e.respondWith(impl(e))); // Eseményre feliratkozás
self.addEventListener('push', e => {
  console.log('Push event received:', e);

  const data = e.data?.text() || 'Üres üzenet';
  
  const promise = self.registration.showNotification('Chat Notification', {
    body: data,
  });

  e.waitUntil(promise);
});