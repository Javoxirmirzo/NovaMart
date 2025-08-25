import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  limit, 
  startAfter,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../config/firebase';

// Mahsulotlar kolleksiyasi
const PRODUCTS_COLLECTION = 'products';

// Barcha mahsulotlarni olish
export const getAllProducts = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, PRODUCTS_COLLECTION));
    const products = [];
    querySnapshot.forEach((doc) => {
      products.push({ id: doc.id, ...doc.data() });
    });
    return products;
  } catch (error) {
    console.error('Mahsulotlarni olishda xatolik:', error);
    throw error;
  }
};

// Bitta mahsulotni olish
export const getProductById = async (productId) => {
  try {
    const docRef = doc(db, PRODUCTS_COLLECTION, productId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    } else {
      throw new Error('Mahsulot topilmadi');
    }
  } catch (error) {
    console.error('Mahsulotni olishda xatolik:', error);
    throw error;
  }
};

// Mahsulot qo'shish
export const addProduct = async (productData) => {
  try {
    const docRef = await addDoc(collection(db, PRODUCTS_COLLECTION), {
      ...productData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error('Mahsulot qo\'shishda xatolik:', error);
    throw error;
  }
};

// Mahsulotni yangilash
export const updateProduct = async (productId, productData) => {
  try {
    const docRef = doc(db, PRODUCTS_COLLECTION, productId);
    await updateDoc(docRef, {
      ...productData,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error('Mahsulotni yangilashda xatolik:', error);
    throw error;
  }
};

// Mahsulotni o'chirish
export const deleteProduct = async (productId) => {
  try {
    await deleteDoc(doc(db, PRODUCTS_COLLECTION, productId));
  } catch (error) {
    console.error('Mahsulotni o\'chirishda xatolik:', error);
    throw error;
  }
};

// Kategoriya bo'yicha mahsulotlarni olish
export const getProductsByCategory = async (category) => {
  try {
    const q = query(
      collection(db, PRODUCTS_COLLECTION),
      where('category', '==', category),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const products = [];
    querySnapshot.forEach((doc) => {
      products.push({ id: doc.id, ...doc.data() });
    });
    return products;
  } catch (error) {
    console.error('Kategoriya bo\'yicha mahsulotlarni olishda xatolik:', error);
    throw error;
  }
};

// Mahsulotlarni qidirish
export const searchProducts = async (searchTerm) => {
  try {
    // Firestore'da to'liq matn qidiruvi uchun
    const q = query(
      collection(db, PRODUCTS_COLLECTION),
      orderBy('name')
    );
    const querySnapshot = await getDocs(q);
    const products = [];
    
    querySnapshot.forEach((doc) => {
      const product = { id: doc.id, ...doc.data() };
      // Klient tomonida filtrlash
      if (product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))) {
        products.push(product);
      }
    });
    
    return products;
  } catch (error) {
    console.error('Mahsulotlarni qidirishda xatolik:', error);
    throw error;
  }
};

// Pagination bilan mahsulotlarni olish
export const getProductsPaginated = async (pageSize = 10, lastDoc = null) => {
  try {
    let q = query(
      collection(db, PRODUCTS_COLLECTION),
      orderBy('createdAt', 'desc'),
      limit(pageSize)
    );

    if (lastDoc) {
      q = query(
        collection(db, PRODUCTS_COLLECTION),
        orderBy('createdAt', 'desc'),
        startAfter(lastDoc),
        limit(pageSize)
      );
    }

    const querySnapshot = await getDocs(q);
    const products = [];
    let lastVisible = null;

    querySnapshot.forEach((doc) => {
      products.push({ id: doc.id, ...doc.data() });
      lastVisible = doc;
    });

    return { products, lastVisible };
  } catch (error) {
    console.error('Pagination bilan mahsulotlarni olishda xatolik:', error);
    throw error;
  }
};