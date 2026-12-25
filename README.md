# אתר מצברים — Astro (עברית, RTL, SEO)

אתר שיווקי מהיר וממוקד-SEO לשירות החלפת מצברים לרכב, בעברית מלאה (RTL).
נבנה ב-[Astro](https://astro.build) + Tailwind CSS. כל העמודים סטטיים (HTML) — טעינה מהירה ודירוג מעולה.

## הרצה מקומית

```bash
npm install      # התקנת תלויות (פעם אחת)
npm run dev      # שרת פיתוח בכתובת http://localhost:4321
npm run build    # בניית האתר לתיקיית dist/
npm run preview  # תצוגה מקדימה של הבנייה
```

## ⭐ מה למלא לפני העלייה לאוויר

### 1. פרטי העסק — `src/config/site.ts`
**כל** פרטי העסק נמצאים בקובץ אחד. עדכנו שם: שם העסק, טלפונים, וואטסאפ, אימייל,
כתובת/סניפים, שעות פעילות, רשתות חברתיות ונתוני אמון (שנים, לקוחות, דירוג).

### 2. כתובת הדומיין — שני מקומות
- `astro.config.mjs` → המשתנה `SITE_URL`
- `public/robots.txt` → שורת ה-`Sitemap:`
(משמש ל-canonical, Open Graph ו-sitemap.)

### 3. תמונות — תיקיית `public/images/`
- `og-default.jpg` — תמונת שיתוף לרשתות (מומלץ 1200×630)
- `logo.png` — לוגו לסכמת SEO
- ניתן להוסיף תמונות hero/מותגים לפי הצורך
(הקובץ `public/favicon.svg` כבר קיים — ניתן להחליף.)

## עריכת תוכן

| מה | איפה |
|---|---|
| סוגי מצברים | `src/data/batteryTypes.ts` |
| מותגים | `src/data/brands.ts` |
| אמפראז׳ (קיבולת) | `src/data/amperages.ts` |
| דגמי רכב | `src/data/vehicles.ts` |
| ערים / אזורי שירות | `src/data/cities.ts` |
| שירותים | `src/data/services.ts` |
| שאלות נפוצות | `src/data/faq.ts` |
| המלצות | `src/data/testimonials.ts` |

כל שינוי בקבצים האלה יוצר/מעדכן אוטומטית את עמודי הנחיתה והתפריטים.

### הוספת מאמר לבלוג
צרו קובץ `.mdx` חדש בתיקייה `src/content/blog/` לפי המבנה של המאמרים הקיימים
(כותרת, description, pubDate, category, tags, keywords). העמוד ומפת האתר יתעדכנו אוטומטית.

## SEO מובנה
- כל עמוד: `<title>`, meta description, canonical, Open Graph + Twitter ייעודיים
- סכמת JSON-LD: `AutoPartsStore`/`LocalBusiness`, `Product`, `FAQPage`, `BreadcrumbList`, `Article`
- `sitemap-index.xml` נוצר אוטומטית בכל בנייה + `robots.txt`
- `lang="he" dir="rtl"`, גופנים עבריים (Heebo/Rubik), קישוריות פנימית עמוקה

## פריסה (Deploy) — חינם
התיקייה `dist/` היא אתר סטטי. אפשרויות:
- **Netlify / Vercel** — גררו את תיקיית הפרויקט או חברו ל-Git. הטופס שולח דרך וואטסאפ (ללא צורך בשרת).
- **GitHub Pages / Cloudflare Pages** — העלו את תוכן `dist/`.

> טופס יצירת הקשר שולח את הפרטים כהודעת וואטסאפ מוכנה — עובד בכל אחסון, ללא באקאנד.

## מבנה הפרויקט
```
src/
├─ config/site.ts      ← מקור האמת לפרטי העסק
├─ data/               ← כל התוכן המבני (מניע עמודים)
├─ components/         ← רכיבי UI
├─ layouts/            ← פריסות (Base/Page/Blog)
├─ lib/schema.ts       ← עוזרי JSON-LD
├─ pages/              ← עמודים + נתיבים דינמיים
└─ content/blog/       ← מאמרים (MDX)
```
