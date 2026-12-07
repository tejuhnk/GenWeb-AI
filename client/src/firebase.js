// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth, GoogleAuthProvider } from "firebase/auth"
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: "website-922d7.firebaseapp.com",
    projectId: "website-922d7",
    storageBucket: "website-922d7.firebasestorage.app",
    messagingSenderId: "807771228290",
    appId: "1:807771228290:web:78c92ed47310053c6b4c9b",
    measurementId: "G-6B9VSVFVY3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Telling that sign in is doing by Google
const auth = getAuth(app)
const provider = new GoogleAuthProvider()
export { auth, provider }