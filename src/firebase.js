import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDLR8Kz5k_G6L7Z-Xfr_QaHKI9v74uqBDU",
  authDomain: "examen-final-2b4d7.firebaseapp.com",
  projectId: "examen-final-2b4d7",
  storageBucket: "examen-final-2b4d7.firebasestorage.app",
  messagingSenderId: "516336920895",
  appId: "1:516336920895:web:c3ca62709288a8df4fcb8a"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);