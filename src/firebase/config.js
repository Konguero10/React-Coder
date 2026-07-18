import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC7uMIFMe0EwfnNOyD44OCOX6yfbZ6_jPI",
  authDomain: "tienda-react-sebastian.firebaseapp.com",
  projectId: "tienda-react-sebastian",
  storageBucket: "tienda-react-sebastian.firebasestorage.app",
  messagingSenderId: "176809292298",
  appId: "1:176809292298:web:d84716d5fdbc6d098fa5f3",
  measurementId: "G-V5FHLKQBQM"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
