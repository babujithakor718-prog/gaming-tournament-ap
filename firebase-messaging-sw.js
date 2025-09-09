// firebase-messaging-sw.js

// Firebase SDK import (compat version for service worker)
importScripts("https://www.gstatic.com/firebasejs/10.12.4/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.4/firebase-messaging-compat.js");

// Firebase config (same as your project)
firebase.initializeApp({
  apiKey: "AIzaSyAKFLBzJZ8HrlR8-lsgpk4pESqNa5EJS74",
  authDomain: "gaming-tournament-424be.firebaseapp.com",
  projectId: "gaming-tournament-424be",
  storageBucket: "gaming-tournament-424be.firebasestorage.app",
  messagingSenderId: "1075914843062",
  appId: "1:1075914843062:web:9e0c9b0474f9056b6f5717"
});

// Initialize messaging
const messaging = firebase.messaging();

// Background notification handler
messaging.onBackgroundMessage((payload) => {
  console.log("📩 Background message received:", payload);

  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: payload.notification.icon || "/icon.png" // आप अपनी app का icon दे सकते हो
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});