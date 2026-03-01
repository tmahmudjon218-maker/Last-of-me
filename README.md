# 🚀 PROFESSION: NEXT — Frontend

> Bolalarni kasbga yo'naltiruvchi AI platforma (7-16 yosh)
> Next.js 14 · TypeScript · TailwindCSS · Zustand · Framer Motion

---

## ⚡ Lokal ishga tushirish

```bash
npm install
npm run dev
# http://localhost:3000
```

---

## 🚀 Vercelga Deploy (3 qadam)

### 1-usul: GitHub orqali (tavsiya)

```bash
# 1. GitHub repoga push qiling
git init
git add .
git commit -m "init: PROFESSION NEXT frontend"
git remote add origin https://github.com/USERNAME/profession-next.git
git push -u origin main

# 2. vercel.com ga kiring
# 3. "Add New Project" → GitHub repo tanlang → Deploy!
```

### 2-usul: Vercel CLI

```bash
npm install -g vercel
vercel
# Savollarni javoblang → tayyor!
```

---

## 📁 Sahifalar

| Sahifa | URL | Tavsif |
|--------|-----|--------|
| Landing | `/` | Bosh sahifa |
| Kirish | `/auth/login` | Demo: istalgan email/parol |
| Ro'yxat | `/auth/register` | Yangi hisob |
| Dashboard | `/dashboard` | Asosiy panel |
| O'yinlar | `/games` | 6 ta o'yin (3 ta to'liq ishlaydi) |
| Kasblar | `/professions` | 12+ kasb katalogi |
| Profil | `/profile` | Statistika va yutuqlar |

---

## 🎮 Ishlaydigan o'yinlar

- **Labirint** — strelka tugmalari bilan boshqaring
- **Xotira testi** — juft kartochkalarni toping
- **Rassom** — piksel art chizish
- Qolgan 3 ta o'yin: "Boshlash" bosish bilan avtomatik tugatiladi

---

## 🗄️ Ma'lumotlar

Backend yo'q — hamma narsa **localStorage**da saqlanadi (Zustand persist).
Sahifani yangilasangiz ham ma'lumotlar saqlanadi.
