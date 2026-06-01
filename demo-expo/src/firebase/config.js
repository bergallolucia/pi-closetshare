import firebase from "firebase/app";
import "firebase/auth";
import { initializeApp } from "firebase/app";


const firebaseConfig = {
  apiKey: "AIzaSyBZ8OMCESC04hTnnAb5ILm327XMPWYfQOM",
  authDomain: "pi-closetshare.firebaseapp.com",
  projectId: "pi-closetshare",
  storageBucket: "pi-closetshare.firebasestorage.app",
  messagingSenderId: "40522154575",
  appId: "1:40522154575:web:40c80f8b79eaa4e2de203a"
};

firebase.initializeApp(firebaseConfig);

export const auth = firebase.auth();
const app = initializeApp(firebaseConfig);
