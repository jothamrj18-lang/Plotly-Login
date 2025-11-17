import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// Use ONLY this config (delete the duplicate):
const firebaseConfig = {
  apiKey: "AIzaSyCildESl2vaFVgb-C7BrP-DwOKYTmgH19o",
  authDomain: "login-plotly-d65c8.firebaseapp.com",
  projectId: "login-plotly-d65c8",
  storageBucket: "login-plotly-d65c8.firebasestorage.app",
  messagingSenderId: "1005286211528",
  appId: "1:1005286211528:web:573a1d93c8faf77e438afd",
  measurementId: "G-1Y75FP7NZZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);