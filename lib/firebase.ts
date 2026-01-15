import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCnzY2D3sv-_dkNdxQ4nSctcomL0fEnDG0",
  authDomain: "wedding-rsvp-d4f2f.firebaseapp.com",
  projectId: "wedding-rsvp-d4f2f",
  storageBucket: "wedding-rsvp-d4f2f.firebasestorage.app",
  messagingSenderId: "872287594183",
  appId: "1:872287594183:web:bf600bbab66b9e84ca00e2",
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const db = getFirestore(app);