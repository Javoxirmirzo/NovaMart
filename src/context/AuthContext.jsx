import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  // Foydalanuvchi ro'yxatdan o'tkazish
  const register = async (email, password, displayName) => {
    try {
      // Firebase Authentication orqali foydalanuvchi yaratish
      const { user } = await createUserWithEmailAndPassword(auth, email, password);
      
      // Foydalanuvchi profilini yangilash
      await updateProfile(user, { displayName });
      
      // Firestore'da foydalanuvchi ma'lumotlarini saqlash
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        email: user.email,
        displayName: displayName,
        role: 'user', // Standart rol
        createdAt: new Date(),
        updatedAt: new Date()
      });

      toast.success('Hisob muvaffaqiyatli yaratildi!');
      return user;
    } catch (error) {
      console.error('Ro\'yxatdan o\'tish xatosi:', error);
      toast.error(getErrorMessage(error.code));
      throw error;
    }
  };

  // Foydalanuvchi tizimga kirishi
  const login = async (email, password) => {
    try {
      const { user } = await signInWithEmailAndPassword(auth, email, password);
      toast.success('Muvaffaqiyatli tizimga kirdingiz!');
      return user;
    } catch (error) {
      console.error('Tizimga kirish xatosi:', error);
      toast.error(getErrorMessage(error.code));
      throw error;
    }
  };

  // Foydalanuvchi tizimdan chiqishi
  const logout = async () => {
    try {
      await signOut(auth);
      toast.success('Tizimdan muvaffaqiyatli chiqdingiz!');
    } catch (error) {
      console.error('Tizimdan chiqish xatosi:', error);
      toast.error(error.message);
    }
  };

  // Foydalanuvchi rolini tekshirish
  const checkUserRole = async (uid) => {
    try {
      const userDoc = await getDoc(doc(db, 'users', uid));
      if (userDoc.exists()) {
        const userData = userDoc.data();
        setIsAdmin(userData.role === 'admin');
        return userData.role;
      }
      return 'user';
    } catch (error) {
      console.error('Rol tekshirish xatosi:', error);
      return 'user';
    }
  };

  // Xato xabarlarini tarjima qilish
  const getErrorMessage = (errorCode) => {
    switch (errorCode) {
      case 'auth/user-not-found':
        return 'Foydalanuvchi topilmadi';
      case 'auth/wrong-password':
        return 'Noto\'g\'ri parol';
      case 'auth/email-already-in-use':
        return 'Bu email allaqachon ishlatilmoqda';
      case 'auth/weak-password':
        return 'Parol juda zaif (kamida 6 ta belgi)';
      case 'auth/invalid-email':
        return 'Noto\'g\'ri email format';
      case 'auth/too-many-requests':
        return 'Juda ko\'p urinish. Keyinroq qayta urinib ko\'ring';
      default:
        return 'Xatolik yuz berdi. Qayta urinib ko\'ring';
    }
  };

  // Auth holatini kuzatish
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setUser(user);
        await checkUserRole(user.uid);
      } else {
        setUser(null);
        setIsAdmin(false);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    user,
    isAdmin,
    loading,
    register,
    login,
    logout,
    checkUserRole
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};