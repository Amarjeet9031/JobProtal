


// Import Firebase core and auth functions
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, FacebookAuthProvider } from "firebase/auth";

// ==================================================================
// FIREBASE CONFIGURATION
// Replace these with your Firebase project credentials from Firebase Console
// ==================================================================

const firebaseConfig = {
  apiKey: "AIzaSyBuSHtlRbAuF4kIUWNylEhQLZPaN_QXo5k",
  authDomain: "jobprotal-9b4ae.firebaseapp.com",
  projectId: "jobprotal-9b4ae",
  storageBucket: "jobprotal-9b4ae.firebasestorage.app",
  messagingSenderId: "191300119776",
  appId: "1:191300119776:web:51139eac160038f48e3485",
  measurementId: "G-7VRXWTZMBB"
};
// ==================================================================
// INITIALIZE FIREBASE APP
// ==================================================================
export const app = initializeApp(firebaseConfig);

// ==================================================================
// AUTHENTICATION SETUP
// Export auth object to handle Firebase Authentication
// ==================================================================
export const auth = getAuth(app);

// ==================================================================
// PROVIDERS
// Setup third-party authentication providers
// ==================================================================
export const googleProvider = new GoogleAuthProvider(); // Google Sign-In
export const facebookProvider = new FacebookAuthProvider(); // Facebook Sign-In
