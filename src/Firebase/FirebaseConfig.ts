// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
export const firebaseConfig = {
  apiKey: "AIzaSyD7EPFkWcoUZLAhS0FKgwQSU8utrCFHXkc",
  authDomain: "ortal-reviews.firebaseapp.com",
  projectId: "ortal-reviews",
  storageBucket: "ortal-reviews.firebasestorage.app",
  messagingSenderId: "998015679236",
  appId: "1:998015679236:web:80df5bc9cd64090d10ae51",
  measurementId: "G-NJVWVMWMJS"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Initialize Analytics (only works in browser environment)
export let analytics: ReturnType<typeof getAnalytics> | undefined;
try {
  if (typeof window !== "undefined") {
    analytics = getAnalytics(app);
  }
} catch (error) {
  console.warn("Analytics initialization failed:", error);
  analytics = undefined;
}

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);