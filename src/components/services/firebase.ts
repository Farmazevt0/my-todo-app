import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth"; // Добавили GoogleAuthProvider
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
 apiKey: "AIzaSyCxyh4Umgqlwxn86JW_R37Hn00Cpmaqe5s",
  authDomain: "my-toda-app.firebaseapp.com",
  projectId: "my-toda-app",
  storageBucket: "my-toda-app.firebasestorage.app",
  messagingSenderId: "42381677752",
  appId: "1:42381677752:web:6b13dcbaedaf7c2230904d",
  measurementId: "G-NRSXDMFG8W"
};

// Инициализация приложения
const app = initializeApp(firebaseConfig);

// Экспортируем инструменты для использования в других файлах
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider(); // Создаем "ключ" для входа через Google