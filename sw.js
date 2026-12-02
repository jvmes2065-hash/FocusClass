// Minimal service worker so the site can be installed to the home screen. It does not cache anything.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(cs => (cs.length ? cs[0].focus() : self.clients.openWindow("./"))));
});
