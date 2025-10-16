// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCh0bt4RGQr-jwt9211zn8jqLV8DY9M6QU",
  authDomain: "soul-tracker-efa01.firebaseapp.com",
  projectId: "soul-tracker-efa01",
  storageBucket: "soul-tracker-efa01.firebasestorage.app",
  messagingSenderId: "585184290395",
  appId: "1:585184290395:web:51b2b6e541538e354f417e",
  measurementId: "G-M1KXD440SP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics (only in production)
if (typeof window !== 'undefined') {
  getAnalytics(app);
}

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

