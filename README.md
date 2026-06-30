# TMA Market Selection Wizard

> A premium, multi-step questionnaire that guides The Multi Academy students through evaluating a U.S. real-estate market — and exports a beautifully styled report as a PDF.
>
> אשף רב-שלבי בעיצוב יוקרתי שמלווה את תלמידי The Multi Academy בתהליך בחירת שוק נדל״ן בארה״ב — ומפיק דוח מעוצב כקובץ PDF.

---

## English

### Overview
The wizard breaks market research into small, frictionless steps (1–2 questions per screen), using dropdowns, radio groups, multi-select checkboxes and guided item rows instead of free text wherever possible. Embedded educational notes and source links (BLS, FRED, Google Maps, etc.) help students fill it out confidently. At the end, all answers are aggregated into a clean summary and exported as a PDF via the browser's native print engine — preserving the premium dark TMA branding.

### Features
- **Granular multi-step flow** with a progress bar and per-step validation.
- **Structured inputs** — state/city dropdowns, ranges, radios, checklists, and repeatable rows.
- **Embedded guidance** — inline explanations and external source links.
- **Auto-save** to `localStorage` with a "resume where you left off" banner.
- **Edit-from-summary** — jump back to any section to fix an answer.
- **Print-to-PDF export** that keeps the dark/gold TMA design (`window.print()` → *Save as PDF*).
- **Premium dark theme** matching the TMA student portal (RTL, Hebrew).

### Tech stack
React 18 · TypeScript · Vite · lucide-react

### Local development
```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build into dist/
npm run preview  # preview the production build locally
```

### Project structure
```
src/
  components/   UI components (Wizard, Header, SummaryScreen, fields, …)
  utils/        export (print-to-PDF), recap, formatting, storage
  types/        market data model & label maps
  steps.tsx     the wizard step definitions
```

### Deployment
Hosted on **Vercel** (Vite preset). Build command `npm run build`, output directory `dist`. Every push to `main` deploys automatically.

---

## עברית

### סקירה
האשף מפרק את מחקר השוק לשלבים קצרים ופשוטים (1–2 שאלות למסך), עם תפריטים נפתחים, כפתורי בחירה, צ׳קבוקסים ושורות מובנות במקום טקסט חופשי. הסברים והפניות למקורות (BLS, FRED, Google Maps ועוד) מוטמעים ישירות בממשק. בסיום, כל התשובות מתאחדות לסיכום נקי ומיוצאות כקובץ PDF דרך מנוע ההדפסה של הדפדפן — תוך שמירה על המיתוג הכהה והיוקרתי של TMA.

### יכולות עיקריות
- **זרימה רב-שלבית** עם פס התקדמות ואימות לכל שלב.
- **קלטים מובנים** — תפריטי מדינה/עיר, טווחים, כפתורי בחירה, רשימות סימון ושורות חוזרות.
- **הנחיה מוטמעת** — הסברים והפניות למקורות חיצוניים.
- **שמירה אוטומטית** ב-`localStorage` עם באנר "המשך מאיפה שעצרת".
- **עריכה מהסיכום** — קפיצה חזרה לכל סעיף לתיקון.
- **ייצוא ל-PDF** ששומר על העיצוב הכהה (`window.print()` → *שמירה כ-PDF*).
- **עיצוב כהה יוקרתי** בהתאמה לפורטל התלמידים (RTL, עברית).

### הרצה מקומית
```bash
npm install      # התקנת התלויות
npm run dev      # הפעלת שרת הפיתוח (http://localhost:5173)
npm run build    # בדיקת טיפוסים + בילד לתיקיית dist/
npm run preview  # תצוגה מקדימה של גרסת הפרודקשן
```

> שימו לב: כדי לראות את האפליקציה, הריצו `npm run dev` ופתחו את הכתובת **http://localhost:5173** בדפדפן.

---

© The Multi Academy
