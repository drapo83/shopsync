// firebase-messaging-sw.js
// Service Worker dla powiadomień push Firebase Cloud Messaging

importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging-compat.js');

// ⚠️  WKLEJ TE SAME DANE CO W index.html ⚠️
firebase.initializeApp({
  apiKey:            "AIzaSyDzzqUn6W8RqeA_1BsMpB79B_hTyt5MckU",
  authDomain:        "shopsync-89898.firebaseapp.com",
  projectId:         "shopsync-89898",
  storageBucket:     "shopsync-89898.firebasestorage.app",
  messagingSenderId: "240244432152",
  appId:             "1:240244432152:web:66f8fd5b67f51d3236126d",
});

const messaging = firebase.messaging();

// Handle background push notifications
messaging.onBackgroundMessage(payload => {
  const { title, body } = payload.notification;
  self.registration.showNotification(title || 'ShopSync 🛒', {
    body: body || 'Aktualizacja listy zakupów',
    icon:  '/icon-192.png',
    badge: '/icon-72.png',
    tag:   'shopsync-update',
    renotify: true,
    vibrate: [200, 100, 200],
    data: payload.data,
    actions: [
      { action: 'open',    title: '📱 Otwórz' },
      { action: 'dismiss', title: 'Zamknij'   },
    ],
  });
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  if (e.action === 'dismiss') return;
  e.waitUntil(clients.openWindow('/'));
});
