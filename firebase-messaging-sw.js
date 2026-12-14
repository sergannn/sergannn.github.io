importScripts("https://www.gstatic.com/firebasejs/13.1.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/13.1.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyBxPdG50W4MM50znuNXeN2GZmKchn6cRn4",
  projectId: "college-6310c",
  messagingSenderId: "25474168630",
  appId: "1:25474168630:web:968c7e83aeee3bb389a597"
});

const messaging = firebase.messaging();
