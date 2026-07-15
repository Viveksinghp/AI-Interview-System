
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"

const firebaseConfig = {
  apiKey:import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewiq-46370.firebaseapp.com",
  projectId: "interviewiq-46370",
  storageBucket: "interviewiq-46370.firebasestorage.app",
  messagingSenderId: "1899289046",
  appId: "1:1899289046:web:aee4c78243137ee938ec77"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth=getAuth(app);

const provider=new GoogleAuthProvider()

export {auth, provider}