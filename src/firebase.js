// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBcwgnl7UR3gYqtgGRVrqoGGrnI_zBHY3c",
    authDomain: "react-firebase-crud-b8d38.firebaseapp.com",
    projectId: "react-firebase-crud-b8d38",
    storageBucket: "react-firebase-crud-b8d38.firebasestorage.app",
    messagingSenderId: "423749600552",
    appId: "1:423749600552:web:728a73092b56487aa03c1d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
export {db, auth};