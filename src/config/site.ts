/**
 * ⭐ מקור האמת היחיד לפרטי העסק ⭐
 * כל הפרטים כאן הם מצייני מקום (placeholders) — יש למלא בפרטים האמיתיים לפני העלייה לאוויר.
 * כל האתר (כותרות, קישורי חיוג/וואטסאפ, סכמת SEO, פוטר) מושך מכאן בלבד.
 */

export interface BusinessHours {
  label: string;
  value: string;
}

export const site = {
  /** שם העסק / מותג */
  name: 'יאר מצברים',
  legalName: 'יאר מצברים',
  /** סלוגן קצר */
  tagline: 'מצבר לרכב עד הבית — שירות מהיר, אמין ומקצועי',
  /** תיאור כללי לשימוש ב-meta ברירת מחדל */
  description:
    'החלפת מצבר לרכב עד הבית ובמקום, 24 שעות. שירות מהיר תוך דקות, התקנה מקצועית, אחריות יצרן והתקנה, ומחירים הוגנים. כל סוגי המצברים וכל סוגי הרכבים.',

  /** דומיין סופי — לעדכן גם ב-astro.config.mjs */
  url: 'https://car-battery-site.vercel.app',

  /** טלפונים — פורמט תצוגה ופורמט חיוג (ללא רווחים/מקפים) */
  phone: {
    primaryDisplay: '054-975-5775',
    primaryDial: '0549755775',
    secondaryDisplay: '054-975-5775',
    secondaryDial: '0549755775',
  },

  /** וואטסאפ — מספר בפורמט בינלאומי ללא + (לדוגמה 9725XXXXXXXX) */
  whatsapp: {
    number: '972549755775',
    defaultMessage: 'היי, הגעתי דרך האתר — אשמח לקבל הצעת מחיר להחלפת מצבר',
  },

  email: 'info@yarbatteries.co.il',

  /** סניפים / כתובות */
  branches: [
    {
      name: 'הסניף הראשי',
      street: 'רחוב המסגר 10',
      city: 'לוד',
      mapsQuery: 'רחוב המסגר 10 לוד',
      geo: { lat: 31.951, lng: 34.895 },
    },
  ] as Array<{
    name: string;
    street: string;
    city: string;
    mapsQuery: string;
    geo: { lat: number; lng: number };
  }>,

  /** שעות פעילות (לתצוגה) */
  hours: [
    { label: 'ראשון–שבת', value: '24 שעות' },
  ] as BusinessHours[],

  /** שעות פעילות בפורמט schema.org (openingHoursSpecification) */
  schemaHours: [
    {
      days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '00:00',
      closes: '23:59',
    },
  ],

  /** רשתות חברתיות (להשאיר ריק אם אין) */
  social: {
    facebook: '',
    instagram: '',
    tiktok: '',
    youtube: '',
  },

  /** נתוני אמון — מסונכרן עם Google Maps (5.0 · 223 ביקורות) */
  trust: {
    yearsInBusiness: 5,
    customers: 10000,
    rating: 5,
    reviewsCount: 223,
    responseMinutes: 30,
  },

  /** מחיר שירות התחלתי (₪) — לתצוגה בלבד, ניתן לעדכן */
  startingServicePrice: 349,

  /** שפה / אזור */
  locale: 'he-IL',
  lang: 'he',
  dir: 'rtl',

  /** מטבע */
  currency: 'ILS',
  currencySymbol: '₪',
} as const;

/** קישור חיוג מוכן */
export const telHref = (dial: string = site.phone.primaryDial) => `tel:+972${dial.replace(/^0/, '')}`;

/** קישור וואטסאפ מוכן */
export const whatsappHref = (message: string = site.whatsapp.defaultMessage) =>
  `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;

export type Site = typeof site;
