// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBt54rVv4mGQgPwpk_7-CxAosLfSMpuw_Q",
  authDomain: "expense-tracker-71fc9.firebaseapp.com",
  projectId: "expense-tracker-71fc9",
  storageBucket: "expense-tracker-71fc9.appspot.com",
  messagingSenderId: "405385434314",
  appId: "1:405385434314:web:47bd5e3227cf084d9f9033",
  measurementId: "G-WMMZY60W0L"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);

// firebase login
// firebase init
// firebase deploy
