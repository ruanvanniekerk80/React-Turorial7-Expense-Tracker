// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA__Trgr0rdqlUPEv2xFetVrNzqlChXXzM",
  authDomain: "expense-tracker-3bf9c.firebaseapp.com",
  projectId: "expense-tracker-3bf9c",
  storageBucket: "expense-tracker-3bf9c.firebasestorage.app",
  messagingSenderId: "332633428225",
  appId: "1:332633428225:web:ff374207ff365162448b00"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);

// firebase login
// firebase init
// firebase deploy