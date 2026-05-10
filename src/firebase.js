import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBeuco1hByoTzpaFIpYR5azSppTc0YebjE",
  authDomain: "eduspare-demo-project.firebaseapp.com",
  projectId: "eduspare-demo-project",
  storageBucket: "eduspare-demo-project.firebasestorage.app",
  messagingSenderId: "1020920724374",
  appId: "1:1020920724374:web:b1a7a2a2a421cc53d3bbb7",
  measurementId: "G-9C23MZ2FGP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
