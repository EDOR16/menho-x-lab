import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY?.trim(),
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN?.trim(),
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim(),
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET?.trim(),
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID?.trim(),
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID?.trim()
};

// VÉRIFICATION CRITIQUE POUR LE DÉBOGAGE
if (typeof window !== 'undefined') {
    const key = firebaseConfig.apiKey || "";
    if (!key) {
        console.error("🚨 CRITICAL: NEXT_PUBLIC_FIREBASE_API_KEY IS MISSING IN BROWSER CONTEXT!");
    } else {
        console.log(`🚀 Firebase Init: Key detected [${key.substring(0, 6)}...${key.substring(key.length - 4)}]`);
        console.log(`🚀 Project ID: ${firebaseConfig.projectId}`);
    }
}

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
const googleProvider = new GoogleAuthProvider();

export { app, auth, db, storage, googleProvider };
