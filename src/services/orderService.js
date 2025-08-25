import { 
  collection, 
  doc, 
  addDoc, 
  getDocs, 
  getDoc,
  updateDoc,
  query, 
  where, 
  orderBy,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../config/firebase';

// Buyurtmalar kolleksiyasi
const ORDERS_COLLECTION = 'orders';

// Buyurtma berish
export const createOrder = async (orderData) => {
  try {
    const docRef = await addDoc(collection(db, ORDERS_COLLECTION), {
      ...orderData,
      status: 'pending', // kutilmoqda
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error('Buyurtma berishda xatolik:', error);
    throw error;
  }
};

// Foydalanuvchi buyurtmalarini olish
export const getUserOrders = async (userId) => {
  try {
    const q = query(
      collection(db, ORDERS_COLLECTION),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const orders = [];
    querySnapshot.forEach((doc) => {
      orders.push({ id: doc.id, ...doc.data() });
    });
    return orders;
  } catch (error) {
    console.error('Foydalanuvchi buyurtmalarini olishda xatolik:', error);
    throw error;
  }
};

// Barcha buyurtmalarni olish (admin uchun)
export const getAllOrders = async () => {
  try {
    const q = query(
      collection(db, ORDERS_COLLECTION),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const orders = [];
    querySnapshot.forEach((doc) => {
      orders.push({ id: doc.id, ...doc.data() });
    });
    return orders;
  } catch (error) {
    console.error('Barcha buyurtmalarni olishda xatolik:', error);
    throw error;
  }
};

// Buyurtma holatini yangilash
export const updateOrderStatus = async (orderId, status) => {
  try {
    const docRef = doc(db, ORDERS_COLLECTION, orderId);
    await updateDoc(docRef, {
      status: status,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error('Buyurtma holatini yangilashda xatolik:', error);
    throw error;
  }
};

// Bitta buyurtmani olish
export const getOrderById = async (orderId) => {
  try {
    const docRef = doc(db, ORDERS_COLLECTION, orderId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    } else {
      throw new Error('Buyurtma topilmadi');
    }
  } catch (error) {
    console.error('Buyurtmani olishda xatolik:', error);
    throw error;
  }
};