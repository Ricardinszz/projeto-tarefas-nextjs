import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCQgWjrYSapAQKG2R85hs3hwfKH03Crn8s",
  authDomain: "tarefasplus-2c178.firebaseapp.com",
  projectId: "tarefasplus-2c178",
  storageBucket: "tarefasplus-2c178.firebasestorage.app",
  messagingSenderId: "878559293369",
  appId: "1:878559293369:web:4e4ed29ee831a8704c5068"
};


const firebaseApp = initializeApp(firebaseConfig);

const db = getFirestore(firebaseApp)

export { db };