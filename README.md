# Migdal Keshet - Angular 17

מיגרציה מפרויקט Next.js/React ל-Angular 17.

## הרצה

```bash
npm install
npm start
```

האפליקציה תיפתח ב-http://localhost:4200

## בנייה

```bash
npm run build
```

## מבנה הפרויקט

- `src/app/pages/` - דפי האפליקציה (Home, Keshet Redemption, Loan Simulator)
- `src/components/` - רכיבי UI (Button, FormField, ChatMessage, וכו')
- `src/app/shared/pipes/` - Pipes משותפים (formatCurrency)
- `src/assets/` - קבצי סטטיים (תמונות, פונטים)

## נתיבים

- `/` - דף הבית עם בחירת תרחישים
- `/keshet-redemption` - פדיון קשת (עם query params: `fundScenario`, `scenario`)
- `/loan-simulator` - סימולטור הלוואות (עם query params: `scenario`)
- `/chat` - הפניה ל-`/keshet-redemption`

## Storybook

Storybook 10 דורש Angular 18+. לפרויקט זה (Angular 17) ניתן להוסיף Storybook בעתיד עם שדרוג ל-Angular 18.

## הערות מיגרציה

- RTL ועברית: `dir="rtl" lang="he"` ב-index.html
- פונט Migdal: מוגדר ב-`src/styles.scss`
- עיצוב: Tailwind CSS 3 + משתני עיצוב מ-globals
