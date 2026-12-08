import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAfZ2g1DiGIkyMWvvyS_1-sAA7OBCMIS9A",
  authDomain: "maki-portfolio.firebaseapp.com",
  projectId: "maki-portfolio",
  storageBucket: "maki-portfolio.firebasestorage.app",
  messagingSenderId: "10836661652889",
  appId: "1:10836661652889:web:84ecf837f08309bc23b908",
};

const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApps()[0];

export const auth = getAuth(app);