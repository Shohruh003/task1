# Infinite Scroll News Feed

Ushbu loyiha **React** yordamida ishlab chiqilgan **Infinite Scroll News Feed** komponentidir.  
Ma’lumotlar backend’dan bosqichma-bosqich yuklanadi va foydalanuvchi sahifaning oxiriga yetganda avtomatik tarzda keyingi ma’lumotlar olinadi.

---

## 📌 Asosiy imkoniyatlar

- Ma’lumotlar **20 tadan bo‘lib** yuklanadi
- Sahifaning oxiriga yetilganda **avtomatik yuklash**
- **Takroriy so‘rovlarning oldini olish**
- Quyidagi holatlar to‘liq boshqariladi:
  - Yuklanish (loading)
  - Xatolik (error)
  - Ma’lumotlar tugashi (end of list)
- Katta ro‘yxatlar uchun **optimallashtirilgan**
- Toza va kengaytiriladigan arxitektura

---

## 🧠 Arxitektura qarorlari

- Ma’lumotlarni yuklash logikasi `useInfinitePosts` custom hook’ga ajratildi  
  → Bu UI va business logic’ni ajratish uchun qilindi

- API bilan ishlash `services/postsApi.js` fayliga chiqarildi  
  → Keyinchalik API almashsa yoki kengaysa oson bo‘lishi uchun

- `IntersectionObserver` ishlatildi  
  → `scroll` event’ga qaraganda samaraliroq va performance yaxshiroq

- `loading` va `hasMore` flaglari orqali duplicate requestlar oldi olindi

---

## ⚡ Performance optimizatsiyasi

- Faqat oxirgi element kuzatiladi
- Keraksiz re-renderlar yo‘q
- Scroll event ishlatilmagan
- Katta ro‘yxatlar uchun tayyor arxitektura


