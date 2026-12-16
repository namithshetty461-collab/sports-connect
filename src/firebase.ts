import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBld71noAhgJUfPyiJttVTsOoVp4LRJfEg",
  authDomain: "sports-connect-platform.firebaseapp.com",
  projectId: "sports-connect-platform",
  storageBucket: "sports-connect-platform.firebasestorage.app",
  messagingSenderId: "232298673758",
  appId: "1:232298673758:web:e765920bd1ee0ae8cb26cf"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
