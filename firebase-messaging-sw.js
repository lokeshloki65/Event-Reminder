// Firebase (v9) SDK களை import செய்யவும்
importScripts("https://www.gstatic.com/firebasejs/9.15.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.15.0/firebase-messaging-compat.js");

// !!!!!! முக்கியம் !!!!!!!
// உங்கள் common.js-ல் உள்ள அதே `firebaseConfig`-ஐ இங்கேயும் PASTE செய்யவும்
const firebaseConfig = {
   apiKey: "AIzaSyDBlIuSx0xGslCd5JuR1ZI_s5tnOJEwrrg",
  authDomain: "vel-agrii.firebaseapp.com",
  projectId: "vel-agrii",
  storageBucket: "vel-agrii.firebasestorage.app",
  messagingSenderId: "959442417893",
  appId: "1:959442417893:web:0a53d2a846f12dcbdc7c0c",
  measurementId: "G-NPNW6C5EZ4"
};

// Firebase ஐ initialize செய்யவும்
firebase.initializeApp(firebaseConfig);

// Messaging instance-ஐ பெறவும்
const messaging = firebase.messaging();

// ஆப் background-ல் இருக்கும்போது notification வந்தால்...
messaging.onBackgroundMessage((payload) => {
  console.log(
    "[firebase-messaging-sw.js] Received background message ",
    payload
  );

  // Notification-ஐ யூசருக்குக் காட்டு
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: "/favicon.ico", // உங்கள் ஆப் icon-ஐ இங்கே கொடுக்கலாம்
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
