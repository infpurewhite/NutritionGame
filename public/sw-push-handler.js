// Service Worker Push & Notification Handler for NutriAndina Bolivia PWA
// Handles background push events, notification click navigation, and client messages

self.addEventListener('push', (event) => {
  let payload = {
    title: 'NutriAndina Bolivia',
    body: '¡Hora de nutrir tu cuerpo con sabiduría andina!',
    tag: 'nutriandina-daily-goal',
    icon: '/pwa-192x192.png',
    badge: '/icon.svg',
    data: { url: '/', timestamp: Date.now() },
    actions: [
      { action: 'open_pantry', title: 'Ver Alacena' },
      { action: 'open_recipes', title: 'Ver Recetas' },
    ],
  };

  if (event.data) {
    try {
      const parsed = event.data.json();
      payload = { ...payload, ...parsed };
    } catch {
      payload.body = event.data.text();
    }
  }

  const notificationOptions = {
    body: payload.body,
    icon: payload.icon || '/pwa-192x192.png',
    badge: payload.badge || '/icon.svg',
    tag: payload.tag || 'nutriandina-daily-reminder',
    renotify: true,
    vibrate: [200, 100, 200],
    data: payload.data || { url: '/' },
    actions: payload.actions || [
      { action: 'open_pantry', title: 'Ver Alacena' },
      { action: 'open_recipes', title: 'Ver Recetas' },
    ],
  };

  event.waitUntil(self.registration.showNotification(payload.title, notificationOptions));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  const action = event.action;
  let targetPath = '/';

  if (action === 'open_pantry') {
    targetPath = '/?tab=pantry';
  } else if (action === 'open_recipes') {
    targetPath = '/?tab=recipes';
  } else if (action === 'open_quiz') {
    targetPath = '/?tab=quiz';
  } else if (event.notification.data && event.notification.data.url) {
    targetPath = event.notification.data.url;
  }

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      // If a window is already open, focus it and notify client
      for (const client of clientList) {
        if (client.url && 'focus' in client) {
          client.postMessage({
            type: 'NOTIFICATION_ACTION_CLICK',
            action,
            targetPath,
            data: event.notification.data,
          });
          return client.focus();
        }
      }
      // Otherwise open a new window with the destination tab
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetPath);
      }
    })
  );
});

// Support direct messages from the active PWA client
self.addEventListener('message', (event) => {
  if (!event.data) return;

  if (event.data.type === 'SHOW_NOTIFICATION_VIA_SW') {
    const { title, options } = event.data.payload || {};
    if (title && self.registration && self.registration.showNotification) {
      event.waitUntil(
        self.registration.showNotification(title, {
          icon: '/pwa-192x192.png',
          badge: '/icon.svg',
          vibrate: [200, 100, 200],
          ...options,
        })
      );
    }
  } else if (event.data.type === 'PING_SW') {
    if (event.ports && event.ports[0]) {
      event.ports[0].postMessage({ status: 'active', timestamp: Date.now() });
    }
  }
});
