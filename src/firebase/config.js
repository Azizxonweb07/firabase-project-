import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD-XcpgQ1JA6bHHPxOSg4ikED3KKy6_-Hw",
  authDomain: "test-app-1778f.firebaseapp.com",
  projectId: "test-app-1778f",
  storageBucket: "test-app-1778f.firebasestorage.app",
  messagingSenderId: "1023725241558",
  appId: "1:1023725241558:web:6b0ce83edf7e2ac5bdf577",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);
