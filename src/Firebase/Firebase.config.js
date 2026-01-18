// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBNDEYaPKiR_LWbmt0Hf6WnjRGrzFjuVxk",
  authDomain: "mobile-market-4495f.firebaseapp.com",
  projectId: "mobile-market-4495f",
  storageBucket: "mobile-market-4495f.firebasestorage.app",
  messagingSenderId: "660392172440",
  appId: "1:660392172440:web:32074fd1c0cbc56b6aa9ed"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
 export const auth = getAuth(app);