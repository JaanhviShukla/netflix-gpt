// Import the functions you need from the SDKs you need
import { getAuth} from "firebase/auth";

import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAsO-NkmKaQgCsoazm4l8Yb8C8PszGnNos",
  authDomain: "netflixgpt-76f6d.firebaseapp.com",
  projectId: "netflixgpt-76f6d",
  storageBucket: "netflixgpt-76f6d.firebasestorage.app",
  messagingSenderId: "325498237252",
  appId: "1:325498237252:web:12a1f381abf3118c0c2711",
  measurementId: "G-1HW3P3PG95"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth=getAuth()