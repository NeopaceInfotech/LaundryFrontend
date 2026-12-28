
const fs = require("fs");
const path = require("path");
require("dotenv").config({
    path: path.resolve(__dirname, "../.env")
});

const config = {
    apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
    authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
    storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
    messagingSenderId:
        process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.REACT_APP_FIREBASE_APP_ID,
    measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID
};

const missing = Object.entries(config)
    .filter(([, value]) => !value)
    .map(([key]) => key);

if (missing.length) {
    console.error("Missing Firebase variables:", missing);
    process.exit(1);
}

const content = `
importScripts(
  "https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js"
);

firebase.initializeApp(${JSON.stringify(config, null, 2)});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log("Background Message:", payload);

  const notificationTitle =
    payload.notification?.title || "Laundry Update";

  const notificationOptions = {
    body: payload.notification?.body || "",
    icon: "/logo192.png"
  };

  self.registration.showNotification(
    notificationTitle,
    notificationOptions
  );
});
`;

fs.writeFileSync(
    path.resolve(__dirname, "../public/firebase-messaging-sw.js"),
    content.trim() + "\n"
);

console.log("Firebase service worker generated successfully.");
