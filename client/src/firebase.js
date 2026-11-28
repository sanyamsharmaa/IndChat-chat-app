// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage, isSupported  } from 'firebase/messaging';

// console.log("firebase env vars", import.meta.env.VITE_FIREBASE_API_KEY)
// console.log("projectId", import.meta.env.VITE_FIREBASE_PROJECT_ID)

const firebaseConfig = {
  apiKey: "AIzaSyBTBz5zQZpKqb4OreC-xy6FQ0Eyjm-hlcw",
  authDomain: "indchat-88-5cc60.firebaseapp.com",
  projectId: "indchat-88-5cc60",
  storageBucket: "indchat-88-5cc60.firebasestorage.app",
  messagingSenderId: "708828451473",
  appId: "1:708828451473:web:a498602b999a9436bf2530",
  measurementId: "G-DG08LMKDCJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// console.log("Initialized firebase app", app)
const messaging = getMessaging(app);
// let messaging = null;

// (async () => {
//   if (await isSupported()) {
//     messaging = getMessaging(app);
//     // set up onMessage, getToken, etc.
//   } else {
//     console.warn("Firebase messaging is not supported in this browser/context");
//   }
// })();

// async function printToken() {
//   await navigator.serviceWorker.register('/firebase-messaging-sw.js');
//   const vapidKey = "BC61oyGYhXWWONN_F09O2Vlsh5bK4YJc4cTkEjDDgB6fhVYyaVLbCzGGms2W6JadeGcGi_eXhpWUT-zSxz19GBs";
//   const token = await getToken(messaging, { vapidKey });
//   console.log('FCM token (paste into DB):', token);
// }
// printToken();

export { messaging, getToken, onMessage };
