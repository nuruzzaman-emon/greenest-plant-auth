// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCAPuSNSZgw64XUhdsPDdmbs9ug5UOYOjY",
  authDomain: "greenest-plant-authentication.firebaseapp.com",
  projectId: "greenest-plant-authentication",
  storageBucket: "greenest-plant-authentication.firebasestorage.app",
  messagingSenderId: "268407058203",
  appId: "1:268407058203:web:960ce2b39c0c65c4de6dbe"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);