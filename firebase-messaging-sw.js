importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyBfuL53uuUcBP3OS3woanmZyiU68cVON44",
  authDomain: "gemeinschaft-der-jesiden.firebaseapp.com",
  projectId: "gemeinschaft-der-jesiden",
  storageBucket: "gemeinschaft-der-jesiden.firebasestorage.app",
  messagingSenderId: "454016126248",
  appId: "1:454016126248:web:3878a522774956d508941d",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "Neue Nachricht";
  const body = payload.notification?.body || "";
  self.registration.showNotification(title, {
    body: body,
    icon: "Bilder/bilderroja.jpg"
  });
});
