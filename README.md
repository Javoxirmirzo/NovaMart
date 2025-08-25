# NovaMart - Firebase E-commerce Website

Modern va to'liq funksional e-commerce veb-sayt React va Firebase bilan qurilgan.

## 🚀 Xususiyatlar

### 🛍️ E-commerce Funksiyalari
- Mahsulotlarni ko'rish va qidirish
- Kategoriya va narx bo'yicha filtrlash
- Savatga qo'shish va boshqarish
- Buyurtma berish jarayoni
- Foydalanuvchi autentifikatsiyasi

### 🔧 Admin Panel
- Mahsulotlarni CRUD operatsiyalari
- Buyurtmalarni boshqarish
- Foydalanuvchilarni ko'rish
- Analitika va statistika

### 🎨 UI/UX
- Responsive dizayn
- Dark mode qo'llab-quvvatlash
- Smooth animatsiyalar (Framer Motion)
- Modern va professional dizayn

## 🛠️ Texnologiyalar

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **State Management**: Context API
- **Animations**: Framer Motion
- **Backend**: Firebase
  - Authentication
  - Firestore Database
  - Storage
- **Notifications**: React Hot Toast

## 📦 O'rnatish

1. **Loyihani klonlash**
```bash
git clone <repository-url>
cd novamart
```

2. **Dependencies o'rnatish**
```bash
npm install
```

3. **Firebase konfiguratsiyasi**
   - Firebase Console'da yangi loyiha yarating
   - Authentication, Firestore, Storage xizmatlarini yoqing
   - `src/config/firebase.js` faylida konfiguratsiyani yangilang

4. **Loyihani ishga tushirish**
```bash
npm run dev
```

## 🔥 Firebase Sozlash

### 1. Firebase Console
1. [Firebase Console](https://console.firebase.google.com) ga kiring
2. Yangi loyiha yarating
3. Quyidagi xizmatlarni yoqing:
   - Authentication (Email/Password)
   - Firestore Database

### 2. Konfiguratsiya
`src/config/firebase.js` faylida Firebase konfiguratsiyasini yangilang:

```javascript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};
```

### 3. Xavfsizlik qoidalari
Firestore uchun xavfsizlik qoidalarini o'rnating:
- `firestore.rules` - Firestore xavfsizlik qoidalari

## 📱 Sahifalar

- `/` - Bosh sahifa
- `/products` - Mahsulotlar ro'yxati
- `/products/:id` - Mahsulot tafsilotlari
- `/cart` - Savatcha
- `/checkout` - Buyurtma berish
- `/about` - Biz haqimizda
- `/contact` - Aloqa
- `/login` - Tizimga kirish
- `/register` - Ro'yxatdan o'tish
- `/admin` - Admin panel

## 👤 Foydalanuvchi rollari

### Oddiy foydalanuvchi
- Mahsulotlarni ko'rish va qidirish
- Savatga qo'shish va buyurtma berish
- Profil boshqarish

### Admin
- Barcha foydalanuvchi funksiyalari
- Mahsulotlarni CRUD operatsiyalari
- Buyurtmalarni boshqarish
- Analitika ko'rish

## 🔒 Xavfsizlik

- Firebase Authentication orqali xavfsiz autentifikatsiya
- Firestore Security Rules orqali ma'lumotlar himoyasi
- Role-based access control (RBAC)
- XSS va CSRF himoyasi
- URL orqali rasm boshqaruvi (Storage kerak emas)

## 📊 Ma'lumotlar bazasi tuzilishi

### Users Collection
```javascript
{
  uid: string,
  email: string,
  displayName: string,
  role: 'user' | 'admin',
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### Products Collection
```javascript
{
  name: string,
  description: string,
  price: number,
  originalPrice: number,
  category: string,
  brand: string,
  image: string,
  images: string[],
  rating: number,
  reviews: number,
  inStock: boolean,
  stock: number,
  features: string[],
  tags: string[],
  createdAt: timestamp,
  updatedAt: timestamp
}
```

**Eslatma:** Barcha rasmlar URL orqali saqlanadi (Pexels, Unsplash, yoki boshqa rasm xizmatlari orqali).

### Orders Collection
```javascript
{
  userId: string,
  userEmail: string,
  items: array,
  total: number,
  subtotal: number,
  tax: number,
  shipping: number,
  status: 'pending' | 'processing' | 'shipped' | 'delivered',
  shippingAddress: object,
  contactInfo: object,
  paymentMethod: string,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

## 🚀 Deploy qilish

### Firebase Hosting
```bash
npm run build
firebase deploy
```

### Vercel
```bash
npm run build
vercel --prod
```

## 🤝 Hissa qo'shish

1. Fork qiling
2. Feature branch yarating (`git checkout -b feature/AmazingFeature`)
3. Commit qiling (`git commit -m 'Add some AmazingFeature'`)
4. Push qiling (`git push origin feature/AmazingFeature`)
5. Pull Request oching

## 📄 Litsenziya

Bu loyiha MIT litsenziyasi ostida tarqatiladi.

## 📞 Aloqa

Savollar yoki takliflar uchun: [email@example.com](mailto:email@example.com)