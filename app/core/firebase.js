// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAUFLyCn7B4Nevtb6j2tTuISW5FKyDgJW8",
  authDomain: "skill-lab60.firebaseapp.com",
  projectId: "skill-lab60",
  storageBucket: "skill-lab60.firebasestorage.app",
  messagingSenderId: "511134832201",
  appId: "1:511134832201:web:6e1e91591c2e9b972ed198"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const database = getFirestore(app);
