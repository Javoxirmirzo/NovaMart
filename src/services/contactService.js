import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../config/firebase';

// Aloqa xabarlari kolleksiyasi
const CONTACTS_COLLECTION = 'contacts';

// Aloqa xabarini saqlash
export const saveContactMessage = async (contactData) => {
  try {
    const docRef = await addDoc(collection(db, CONTACTS_COLLECTION), {
      ...contactData,
      status: 'unread', // o'qilmagan
      createdAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error('Aloqa xabarini saqlashda xatolik:', error);
    throw error;
  }
};