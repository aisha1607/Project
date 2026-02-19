import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use

const firebaseConfig = {
  apiKey: "AIzaSyADxEvKRDhaeVIgBeaWhrRmrW-xUKolDHQ",
  authDomain: "proect-24a1b.firebaseapp.com",
  projectId: "proect-24a1b",
  storageBucket: "proect-24a1b.firebasestorage.app",
  messagingSenderId: "845125510163",
  appId: "1:845125510163:web:8eff98ee8e60781634cbe6",
  measurementId: "G-Q7QG1TQ616",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
