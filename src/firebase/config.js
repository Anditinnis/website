// src/firebase/config.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

// Ваша конфигурация из Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyCNT7n1k-5rc2eSrWQUruw3GP56ZwiuT2k",
  authDomain: "website-clothes-687ca.firebaseapp.com",
  projectId: "website-clothes-687ca",
  storageBucket: "website-clothes-687ca.firebasestorage.app",
  messagingSenderId: "620021630077",
  appId: "1:620021630077:web:cd45a279024b2241cd1d14",
  measurementId: "G-72FE6ZZFB5"
};


// Инициализация Firebase
const app = initializeApp(firebaseConfig);

// Экспорт сервисов
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export default app;