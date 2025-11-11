import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyA8V6VUkAvopSF-vOjCHUB_73RLehNSsVU",
  authDomain: "tryyel-cb4aa.firebaseapp.com",
  projectId: "tryyel-cb4aa",
  storageBucket: "tryyel-cb4aa.firebasestorage.app",
  messagingSenderId: "1014038444045",
  appId: "1:1014038444045:web:98ea8346c48c6a4b353d44",
  measurementId: "G-ETK5T4ZLZN"
};


const app = !getApps().length > 0 ? initializeApp(firebaseConfig) : getApp();

const auth = getAuth(app);

export { auth };