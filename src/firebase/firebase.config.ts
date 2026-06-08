// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore, enableIndexedDbPersistence, connectFirestoreEmulator } from "firebase/firestore";
// import { Auth } from "firebase/auth"; 
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCcsHKSyQ60ZbjVIJ33TOzi5T-4qwyZTLU",
  authDomain: "playstation-29e34.firebaseapp.com",
  projectId: "playstation-29e34",
  storageBucket: "playstation-29e34.firebasestorage.app",
  messagingSenderId: "959914316916",
  appId: "1:959914316916:web:e167e6e85055823a2b2d21"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Enable offline persistence
enableIndexedDbPersistence(db).catch((err) => {
  if (err.code === 'failed-precondition') {
    console.warn('Firestore persistence: Multiple tabs open, persistence can only be enabled in one tab at a time.');
  } else if (err.code === 'unimplemented') {
    console.warn('Firestore persistence: The current browser does not support persistence.');
  } else {
    console.error('Firestore persistence error:', err);
  }
});