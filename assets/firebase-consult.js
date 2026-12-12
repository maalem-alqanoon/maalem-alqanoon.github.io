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

export const FEEDBACK = 'feedback';
export const RATINGS = 'ratings';
export const FEEDBACK_STATUS = {
  ar: { new: 'جديد', inprogress: 'قيد التنفيذ', done: 'تم' },
  en: { new: 'New', inprogress: 'In progress', done: 'Done' }
};
export const FEEDBACK_KINDS = {
  ar: { missing: 'كنت بدور عليه ومش لاقيه', suggestion: 'اقتراح تطوير', problem: 'مشكلة في صفحة' },
  en: { missing: 'Looked for, not found', suggestion: 'Improvement', problem: 'Page problem' }
};
