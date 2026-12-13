import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyAn3c2DYol161y7WOsYk8UQhW1m2n7ZLTU",
  authDomain: "tests-1bc97.firebaseapp.com",
  projectId: "tests-1bc97",
  storageBucket: "tests-1bc97.firebasestorage.app",
  messagingSenderId: "642324967560",
  appId: "1:642324967560:web:dc0458f46b0c7859902f3d",
  measurementId: "G-3DFSLTGJ7B"
};

const FireBase  = ()=>{
    initializeApp(firebaseConfig);
}

export default FireBase;