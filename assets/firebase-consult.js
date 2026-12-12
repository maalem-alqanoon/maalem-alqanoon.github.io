// إعدادات مشروع Firebase (the-smart-lawyer-fc557)
// مفتاح الويب (apiKey) عام بطبيعته ويُستخدم في كل تطبيقات الويب؛ الحماية الفعلية في قواعد Firestore.
export const firebaseConfig = {
  apiKey: "AIzaSyBkdUyxxGTgOUD-Ea3DQEYWKRuxPq3Ehp0",
  authDomain: "the-smart-lawyer-fc557.firebaseapp.com",
  projectId: "the-smart-lawyer-fc557",
  storageBucket: "the-smart-lawyer-fc557.firebasestorage.app",
  messagingSenderId: "193705159553",
  appId: "1:193705159553:web:f4c555c279bb2100831680"
};

export const COLLECTION = 'consultations';
export const COUNTERS = 'counters';
export const STATUS_LABELS = {
  ar: { new: 'جديد', reviewing: 'قيد المراجعة', replied: 'تم الرد', closed: 'مغلق' },
  en: { new: 'New', reviewing: 'Under review', replied: 'Replied', closed: 'Closed' }
};
