// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries



// Tienes que sacar estos datos de: Project Settings -> General -> "Your apps" en la consola de Firebase
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCicFM_TdM7Pf4RypinACTSe1wrv6aAIZ8",
  authDomain: "ulix-study-db.firebaseapp.com",
  projectId: "ulix-study-db",
  storageBucket: "ulix-study-db.firebasestorage.app",
  messagingSenderId: "744055196658",
  appId: "1:744055196658:web:ed8baa3f297e674015396b"
};

// Initialize Firebase

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);