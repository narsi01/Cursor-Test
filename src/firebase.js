// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
    apiKey: "AIzaSyDj9oHRebDGtXnqPWDKDyyWzmHCKcXviE0",
    authDomain: "cursor-test-109e1.firebaseapp.com",
    projectId: "cursor-test-109e1",
    storageBucket: "cursor-test-109e1.firebasestorage.app",
    messagingSenderId: "754216718766",
    appId: "1:754216718766:web:53f4043f5a4283b494f83f",
    measurementId: "G-VMMKJ7BVEC"
  };

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const analytics = getAnalytics(app);

export { db, auth };