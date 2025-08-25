// Firebase konfiguratsiyasi - haqiqiy Firebase loyihasi uchun
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase konfiguratsiya obyekti
// Bu ma'lumotlarni Firebase Console'dan oling
const firebaseConfig = {
  apiKey: "AIzaSyDM0wfCr1TbD1rojSO6sFVtYyHYGeo9Tb4",
  authDomain: "novamart-da718.firebaseapp.com",
  projectId: "novamart-da718",
  storageBucket: "novamart-da718.firebasestorage.app",
  messagingSenderId: "235972855002",
  appId: "1:235972855002:web:20ee85c521b5a6be4211e3",
};

// Firebase ilovasini ishga tushirish
const app = initializeApp(firebaseConfig);
export async function getAllProducts() {
  try {
    const snapshot = await getDocs(collection(db, "products"));
    const products = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return products;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

// Firebase xizmatlarini eksport qilish
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;