// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBcieSkItWtG9BEPN94I4Fv5jT1Ur1ZUwA",
  authDomain: "tienda-react-examen-d06a2.firebaseapp.com",
  projectId: "tienda-react-examen-d06a2",
  storageBucket: "tienda-react-examen-d06a2.firebasestorage.app",
  messagingSenderId: "30087484875",
  appId: "1:30087484875:web:9229e0961d66806cdc924e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;