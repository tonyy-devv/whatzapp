/* 1on1 service worker.
   Deliberately does NOT cache pages/assets — it must never serve a stale build.
   It only exists for installability (PWA) and notifications. On activation it
   deletes any caches a previous version may have created. */

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
      await self.clients.claim();
    })()
  );
});

/* No fetch handler on purpose: all navigations/assets go straight to the network
   so a redeploy is always picked up. */

// Web Push (requires a push backend sending to the stored subscription)
self.addEventListener("push", (e) => {
  let data = { title: "1on1", body: "New message" };
  try { if (e.data) data = e.data.json(); } catch (_) {}
  e.waitUntil(
    self.registration.showNotification(data.title || "1on1", {
      body: data.body || "",
      icon: "/icons/icon-192.png",
      badge: "/icons/badge-72.png",
      tag: data.tag,
      data: { url: data.url || "/" },
      vibrate: [60, 40, 60],
    })
  );
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "/";
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const c of list) { if ("focus" in c) return c.focus(); }
      if (self.clients.openWindow) return self.clients.openWindow(url);
    })
  );
});
