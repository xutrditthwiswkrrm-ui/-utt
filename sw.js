self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
// กดที่แจ้งเตือนแล้วกลับมาที่หน้าเว็บ
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const page = list.find(c => c.url.startsWith(self.registration.scope));
    return page ? page.focus() : self.clients.openWindow(self.registration.scope);
  }));
});
