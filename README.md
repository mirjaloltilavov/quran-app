# Qur'on o'quvchi — transliteratsiya va tarjima web ilovasi

Arabcha o'qishni bilmaydiganlar uchun Qur'onni **lotincha transliteratsiya** orqali o'qish imkonini beruvchi web ilova. Har bir oyat uchun:

- Asl **arabcha** matn
- **Transliteratsiya** (lotin harflarida o'qilishi)
- **O'zbekcha** tarjima (Muhammad Sodiq Muhammad Yusuf)
- **Ruscha** tarjima (Elmir Kuliev)
- **Inglizcha** tarjima (Sahih International)
- Har bir oyatni **audio** (qori Mishary Alafasy) tinglash

To'liq 114 sura. Ma'lumotlar bepul [AlQuran Cloud API](https://alquran.cloud/api) orqali olinadi — o'z ma'lumotlar bazangiz shart emas.

Texnologiyalar: **Next.js 14 (App Router) + TypeScript + Tailwind CSS**. Vercelda bepul joylashtiriladi.

---

## 1-qism. Kerakli dasturlar

Kompyuteringizda quyidagilar o'rnatilgan bo'lishi kerak:

1. **Node.js** (18 yoki undan yuqori) — https://nodejs.org (LTS versiyasini yuklab oling).
   Tekshirish: terminalda `node -v` yozing, versiya chiqishi kerak.
2. **Git** — https://git-scm.com
3. **VS Code** (tavsiya etiladi) — https://code.visualstudio.com
4. **GitHub akkaunti** — https://github.com (bepul)
5. **Vercel akkaunti** — https://vercel.com (GitHub bilan kiring, bepul)

---

## 2-qism. Loyihani lokal ishga tushirish

Loyiha papkasini oching (bu papka: `quron-app`). Terminalni shu papkada oching va quyidagilarni bajaring:

```bash
# 1) Kutubxonalarni o'rnatish
npm install

# 2) Ishga tushirish (development rejimi)
npm run dev
```

Terminalda `http://localhost:3000` manzili chiqadi. Brauzerda oching — ilova ishlashi kerak.

> Birinchi ochilishda suralar API'dan yuklanadi, shuning uchun internet kerak.

To'xtatish uchun terminalda `Ctrl + C` bosing.

---

## 3-qism. Loyiha tuzilishi

```
quron-app/
├── app/
│   ├── layout.tsx            # Umumiy karkas (header, footer)
│   ├── page.tsx              # Bosh sahifa — suralar ro'yxati
│   ├── globals.css           # Global uslublar
│   └── surah/[id]/page.tsx   # Bitta sura o'quvchi sahifa
├── components/
│   ├── SurahListClient.tsx   # Suralar ro'yxati + qidiruv
│   ├── Reader.tsx            # Oyatlar + til almashtirgich
│   └── AudioButton.tsx       # Oyat audiosi tugmasi
├── lib/
│   └── quran.ts              # API qatlami (ma'lumot olish)
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

Nima qayerda:

- **Tarjima tillarini o'zgartirish** — `lib/quran.ts` ichidagi `EDITIONS` obyekti. Masalan boshqa o'zbek tarjimasi yoki qori xohlasangiz, shu yerda nashr kodini almashtiring. Barcha mavjud nashrlar: https://api.alquran.cloud/v1/edition
- **Dizayn / ranglar** — `tailwind.config.ts` ichidagi `brand` ranglari.
- **Standart ko'rinadigan tillar** — `components/Reader.tsx` ichidagi `useState` boshlang'ich qiymati (hozir arabcha + transliteratsiya + o'zbekcha yoniq).

---

## 4-qism. GitHub'ga yuklash

Vercelga deploy qilishning eng oson yo'li — loyihani avval GitHub'ga qo'yish.

```bash
# Loyiha papkasida:
git init
git add .
git commit -m "Birinchi versiya: Qur'on o'quvchi"
```

So'ng GitHub'da yangi **bo'sh** repozitoriy yarating (README qo'shmang), masalan `quron-app`. GitHub sizga ko'rsatgan manzilni ishlating:

```bash
git branch -M main
git remote add origin https://github.com/FOYDALANUVCHI/quron-app.git
git push -u origin main
```

`FOYDALANUVCHI` o'rniga o'z GitHub nomingizni yozing.

---

## 5-qism. Vercelga deploy qilish

1. https://vercel.com ga kiring (GitHub bilan **Sign in**).
2. **Add New → Project** tugmasini bosing.
3. Endigina yuklagan `quron-app` repozitoriyingizni tanlab **Import** bosing.
4. Vercel avtomatik Next.js loyihasini aniqlaydi. Hech narsani o'zgartirmasdan **Deploy** bosing.
5. 1–2 daqiqada tayyor bo'ladi. Sizga `https://quron-app-xxxx.vercel.app` ko'rinishidagi manzil beriladi.

Tayyor — ilovangiz endi internetda! 🎉

### Keyingi yangilanishlar

Kodni o'zgartirib GitHub'ga `git push` qilsangiz, Vercel avtomatik qayta deploy qiladi:

```bash
git add .
git commit -m "O'zgarish tavsifi"
git push
```

### O'z domeningizni ulash (ixtiyoriy)

Vercel loyihasida **Settings → Domains** bo'limidan o'zingizning domeningizni (masalan `quran.uz`) qo'shishingiz mumkin.

---

## 6-qism. Tez-tez uchraydigan savollar

**API pul to'lashni talab qiladimi?**
Yo'q. AlQuran Cloud API bepul va ochiq. Kalit (API key) ham kerak emas.

**Ma'lumotlar har safar qayta yuklanadimi?**
Yo'q. Ilova ma'lumotni 1 kunga keshlaydi (`revalidate: 86400`) va suralar build vaqtida statik generatsiya qilinadi — shuning uchun juda tez ochiladi.

**Offline ishlashi kerakmi?**
Hozircha yo'q. Xohlasangiz keyinchalik PWA (offline rejim) qo'shsa bo'ladi.

**Boshqa qori yoki tarjima qo'shsam bo'ladimi?**
Ha. `lib/quran.ts` dagi nashr kodlarini o'zgartiring yoki yangi til qo'shing, so'ng `Reader.tsx` dagi `LABELS` va `Toggle` ro'yxatiga qo'shing.

---

## Litsenziya va e'tibor

Qur'on matni va tarjimalari AlQuran Cloud API orqali olinadi. Iltimos, manba shartlariga (attribution) rioya qiling — footer'da havola qoldirilgan. Bu diniy matn bo'lgani uchun tarjimalar aniqligini ishonchli manba bilan solishtirib chiqishni tavsiya qilamiz.
