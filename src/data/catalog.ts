/**
 * קטלוג המצברים — טיפוסים, קבוצות, מותגים ובניית שם + הסבר לכל מצבר.
 * הנתונים הגולמיים (מק״ט, קיבולת, מידות, תמונה) נמצאים ב-catalogItems.ts.
 * מניע את /products ואת עמודי /battery/[slug]. ללא מחירים וללא סל קניות.
 */

import { catalogItems } from './catalogItems';

export type CatalogGroup =
  | 'standard'
  | 'efb'
  | 'agm'
  | 'heavy'
  | 'motorcycle'
  | 'deep-cycle'
  | 'generator'
  | 'auxiliary';

export type CatalogBrand = 'bosch' | 'fvp' | 'schnapp' | 'hamizrach' | 'semicom' | 'rosetek';

export interface CatalogItem {
  slug: string;
  sku: string;
  brand: CatalogBrand;
  group: CatalogGroup;
  tech: 'standard' | 'efb' | 'agm' | 'gel';
  ah: number;
  warrantyMonths: number;
  /** גרסת L — מיקום קטבים הפוך */
  reversed: boolean;
  /** גובה×אורך×רוחב במ״מ */
  dimensions: string | null;
  image: string;
  popularCars: string[];
}

interface GroupInfo {
  label: string;
  /** slug של עמוד סוג המצבר הקיים (/battery-type/...) אם יש */
  typeSlug?: string;
  what: string;
  highlights: string[];
}

export const groups: Record<CatalogGroup, GroupInfo> = {
  standard: {
    label: 'מצבר רגיל',
    typeSlug: 'standard',
    what:
      'מצבר עופרת-חומצה רגיל — המצבר הנפוץ ביותר בכבישים. הוא מספק פרץ זרם חזק להתנעת המנוע, ואז האלטרנטור טוען אותו מחדש בזמן הנסיעה. מיועד לרכבים ללא מערכת סטארט-סטופ.',
    highlights: ['מתאים לרכבים ללא סטארט-סטופ', 'התנעה אמינה בשימוש יומיומי', 'פתרון משתלם ואמין', 'זמין לרוב דגמי הרכב'],
  },
  efb: {
    label: 'מצבר EFB',
    typeSlug: 'efb',
    what:
      'מצבר EFB (Enhanced Flooded Battery) — מצבר עופרת-חומצה משופר, שנבנה לעמוד בהתנעות התכופות של מערכת סטארט-סטופ. הלוחות שלו מחוזקים, ולכן הוא מחזיק פי כמה יותר מחזורי פריקה וטעינה ממצבר רגיל. מתאים לרכבים שיצאו מהמפעל עם מצבר EFB, וגם כשדרוג לרכב רגיל עם צריכת חשמל גבוהה.',
    highlights: ['מותאם לרכבי סטארט-סטופ', 'עמיד בהתנעות תכופות בנסיעה עירונית', 'אורך חיים ארוך ממצבר רגיל', 'שדרוג טוב לרכב עתיר אביזרים'],
  },
  agm: {
    label: 'מצבר AGM',
    typeSlug: 'agm',
    what:
      'מצבר AGM (Absorbent Glass Mat) — הנוזל במצבר ספוג במחצלות סיבי זכוכית, כך שהמצבר אטום לגמרי, לא נוזל ועמיד במיוחד לרעידות. הוא מספק זרם גבוה שוב ושוב ונטען מהר, ולכן מיועד לרכבים עם סטארט-סטופ מתקדם, בלימה רגנרטיבית וצריכת חשמל גבוהה. רכב שיצא מהמפעל עם מצבר AGM צריך לקבל שוב AGM.',
    highlights: ['לרכבי סטארט-סטופ מתקדמים ורכבי יוקרה', 'אטום לחלוטין ונטול תחזוקה', 'עמיד לרעידות ולעומסי חשמל', 'טעינה מהירה ואורך חיים ארוך'],
  },
  heavy: {
    label: 'רכב כבד ומשאיות',
    typeSlug: 'truck',
    what:
      'מצבר בקיבולת גבוהה לרכב כבד — משאיות, אוטובוסים, טרקטורים, כלי צמ״ה ורכבים מסחריים גדולים. מנועי דיזל גדולים דורשים זרם התנעה גבוה במיוחד, ומערכות החשמל ברכב כבד פועלות שעות ארוכות. ברכבים רבים מסוג זה מותקנים שני מצברים בטור (24V).',
    highlights: ['זרם התנעה גבוה למנועי דיזל גדולים', 'קיבולת גבוהה לעבודה ממושכת', 'מבנה חזק לעומסים ולרעידות', 'מתאים לחיבור זוגי במערכת 24V'],
  },
  motorcycle: {
    label: 'אופנועים וקטנועים',
    typeSlug: 'motorcycle',
    what:
      'מצבר לאופנוע, קטנוע, טרקטורון או אופנוע ים. קוד הדגם של המצבר הוא תקן בינלאומי שקובע את המידות, הקיבולת ומיקום הקטבים — לכן מחליפים את המצבר לפי אותו קוד שמודפס על המצבר הישן, או לפי ספר הרכב.',
    highlights: ['מבנה קומפקטי לכלי רכב דו-גלגליים', 'התאמה לפי קוד דגם בינלאומי', 'עמיד לרעידות', 'נטול תחזוקה'],
  },
  'deep-cycle': {
    label: 'פריקה עמוקה (ג׳ל)',
    typeSlug: 'deep-cycle',
    what:
      'מצבר ג׳ל לפריקה עמוקה. בניגוד למצבר התנעה, שנותן פרץ זרם קצר, מצבר פריקה עמוקה בנוי לספק זרם קבוע במשך שעות, להתרוקן כמעט עד הסוף ולהיטען שוב מאות פעמים. מתאים למערכות סולאריות, אל-פסק (UPS), קרוואנים, סירות, כיסאות גלגלים חשמליים ורכבי גולף.',
    highlights: ['זרם קבוע לאורך שעות', 'מאות מחזורי פריקה וטעינה', 'ג׳ל אטום — ללא נזילות וללא תחזוקה', 'לסולארי, UPS, קרוואנים וכלי שיט'],
  },
  generator: {
    label: 'גנרטורים',
    what:
      'מצבר להתנעת גנרטור. הוא מניע את מנוע הגנרטור בלחיצת כפתור או בהתנעה אוטומטית בזמן הפסקת חשמל, ולכן חשוב שיהיה תמיד טעון ומוכן. מתאים גם לכלים ממונעים קטנים כמו טרקטורונים ומכסחות רכובות.',
    highlights: ['התנעה חשמלית אמינה לגנרטור', 'מבנה קומפקטי', 'מתאים להתנעה אוטומטית בהפסקת חשמל'],
  },
  auxiliary: {
    label: 'מצבר עזר (גיבוי)',
    what:
      'מצבר עזר קטן לרכבים מודרניים. ברכבים רבים — בעיקר רכבי יוקרה עם סטארט-סטופ — מותקן לצד המצבר הראשי מצבר עזר שמזין את מערכות החשמל כשהמנוע כבוי, ושומר על מתח יציב בזמן ההתנעה. כשמצבר העזר נחלש מופיעה בדרך כלל הודעת תקלה בלוח המחוונים.',
    highlights: ['מגבה את מערכות החשמל ברכב', 'שומר על מתח יציב בזמן התנעה', 'מבנה קומפקטי'],
  },
};

interface BrandInfo {
  nameHe: string;
  name: string;
  /** slug של עמוד המותג הקיים (/brand/...) אם יש */
  brandSlug?: string;
  about: string;
}

export const catalogBrands: Record<CatalogBrand, BrandInfo> = {
  bosch: {
    nameHe: 'בוש',
    name: 'Bosch',
    brandSlug: 'bosch',
    about: 'Bosch (בוש) הוא יצרן גרמני מוביל של ציוד לרכב, ומצבריו מותקנים כציוד מקורי ברכבים רבים בעולם.',
  },
  fvp: {
    nameHe: 'FVP',
    name: 'FVP',
    about: 'FVP הוא מותג מצברים שמציע התאמה לרוב דגמי הרכב בתמורה טובה למחיר.',
  },
  schnapp: {
    nameHe: 'שנפ',
    name: 'Schnapp',
    brandSlug: 'schnapp',
    about: 'שנפ (Schnapp) מציע מגוון רחב של מצברים — לרכב פרטי, לרכב כבד, לאופנועים ולגנרטורים.',
  },
  hamizrach: { nameHe: 'המזרח', name: 'HaMizrach', about: '' },
  semicom: { nameHe: 'סמיקום', name: 'Semicom', about: '' },
  rosetek: { nameHe: 'רוזטק', name: 'Rosetek', about: '' },
};

/** שם המצבר לתצוגה */
export function batteryName(b: CatalogItem): string {
  const brand = catalogBrands[b.brand].nameHe;
  const l = b.reversed ? ' L' : '';
  switch (b.group) {
    case 'motorcycle':
      return `מצבר לאופנוע ${brand} ${b.sku}`;
    case 'generator':
      return `מצבר לגנרטור ${brand} ${b.sku}`;
    case 'deep-cycle':
      return `מצבר פריקה עמוקה ${brand} ${b.sku}`;
    case 'auxiliary':
      return `מצבר עזר ${brand} ${b.sku}`;
    case 'heavy':
      return `מצבר ${brand} ${b.ah}Ah${b.tech === 'efb' ? ' EFB' : ''} לרכב כבד`;
    case 'efb':
      return `מצבר ${brand} ${b.ah}Ah${l} EFB`;
    case 'agm':
      return `מצבר ${brand} ${b.ah}Ah${l} AGM`;
    default:
      return `מצבר ${brand} ${b.ah}Ah${l}`;
  }
}

/** תיאור קצר לכרטיס */
export function batteryShortText(b: CatalogItem): string {
  const g = groups[b.group];
  const tail = b.group === 'motorcycle' || b.group === 'generator' || b.group === 'deep-cycle' || b.group === 'auxiliary'
    ? `${b.ah} אמפר`
    : `${b.ah} אמפר · ${carSizeText(b.ah).short}`;
  return `${g.label} · ${tail}`;
}

function carSizeText(ah: number): { short: string; long: string } {
  if (ah <= 45) return { short: 'רכבים קטנים', long: 'רכבים קטנים וסופר-מיני עם מנוע קטן' };
  if (ah <= 60) return { short: 'רכבים משפחתיים', long: 'רכבים משפחתיים וקומפקטיים, וחלק מרכבי הפנאי הקטנים' };
  if (ah <= 74) return { short: 'משפחתיים ו-SUV', long: 'רכבים משפחתיים גדולים, רכבי פנאי (SUV) ורכבים עם צריכת חשמל גבוהה' };
  if (ah <= 95) return { short: 'רכבים גדולים ויוקרה', long: 'רכבים גדולים, רכבי יוקרה, רכבי שטח ומנועי דיזל' };
  return { short: 'שטח ומסחריות', long: 'רכבי שטח גדולים, טנדרים ורכבים מסחריים' };
}

/** הסבר מלא על המצבר — פסקאות לעמוד המוצר */
export function batteryExplanation(b: CatalogItem): string[] {
  const g = groups[b.group];
  const brand = catalogBrands[b.brand];
  const name = batteryName(b);
  const paras: string[] = [];

  paras.push(
    `${name} (מק״ט ${b.sku}) הוא מצבר 12 וולט בקיבולת ${b.ah} אמפר-שעה מתוצרת ${brand.nameHe}. ${g.what}`,
  );

  const isCar = b.group === 'standard' || b.group === 'efb' || b.group === 'agm';
  if (isCar) {
    let fit = `בזכות הקיבולת של ${b.ah} אמפר, המצבר מתאים בדרך כלל ל${carSizeText(b.ah).long}.`;
    if (b.popularCars.length) fit += ` בין הרכבים שהוא מתאים להם: ${b.popularCars.join(', ')}.`;
    fit += ' ההתאמה הסופית תלויה בדגם, בשנתון ובמנוע — אנחנו בודקים אותה לפני ההתקנה.';
    paras.push(fit);
  } else if (b.popularCars.length) {
    paras.push(`בין הרכבים שהוא מתאים להם: ${b.popularCars.join(', ')}.`);
  }

  if (b.reversed) {
    paras.push(
      'האות L בשם הדגם מציינת גרסה עם מיקום קטבים הפוך לעומת הדגם הרגיל באותה קיבולת. חשוב לבחור את הכיוון הנכון לרכב, כדי שכבלי המצבר יגיעו לקטבים בלי מתיחה.',
    );
  }

  const tail = [brand.about, `המצבר מגיע עם אחריות ל-${b.warrantyMonths} חודשים.`].filter(Boolean).join(' ');
  paras.push(tail);
  return paras;
}

/** טבלת מפרט לעמוד המוצר */
export function batterySpecs(b: CatalogItem): { label: string; value: string }[] {
  const techLabel = { standard: 'עופרת-חומצה', efb: 'EFB', agm: 'AGM', gel: 'ג׳ל / פריקה עמוקה' }[b.tech];
  const rows = [
    { label: 'מק״ט', value: b.sku },
    { label: 'יצרן', value: `${catalogBrands[b.brand].nameHe} (${catalogBrands[b.brand].name})` },
    { label: 'סוג', value: groups[b.group].label },
    { label: 'טכנולוגיה', value: techLabel },
    { label: 'קיבולת', value: `${b.ah}Ah` },
    { label: 'מתח', value: '12V' },
  ];
  if (b.dimensions) rows.push({ label: 'מידות (גובה×אורך×רוחב)', value: `${b.dimensions} מ״מ` });
  if (b.reversed) rows.push({ label: 'קטבים', value: 'הפוכים (L)' });
  rows.push({ label: 'אחריות', value: `${b.warrantyMonths} חודשים` });
  return rows;
}

/** סדר הקבוצות בתצוגה */
export const groupOrder: CatalogGroup[] = ['standard', 'efb', 'agm', 'heavy', 'motorcycle', 'deep-cycle', 'generator', 'auxiliary'];

const brandOrder: CatalogBrand[] = ['bosch', 'fvp', 'schnapp', 'hamizrach', 'semicom', 'rosetek'];

/** כל המצברים, ממוינים לפי קבוצה → קיבולת → מותג */
export const catalog: CatalogItem[] = [...catalogItems].sort(
  (a, b) =>
    groupOrder.indexOf(a.group) - groupOrder.indexOf(b.group) ||
    a.ah - b.ah ||
    brandOrder.indexOf(a.brand) - brandOrder.indexOf(b.brand) ||
    a.sku.localeCompare(b.sku),
);

export const getBattery = (slug: string) => catalog.find((b) => b.slug === slug);

/** מצברים לפי עמוד סוג קיים (/battery-type/[slug]) */
export const batteriesForType = (typeSlug: string) => {
  if (typeSlug === 'start-stop') return catalog.filter((b) => b.group === 'efb' || b.group === 'agm');
  return catalog.filter((b) => groups[b.group].typeSlug === typeSlug);
};

/** מצברים לפי עמוד מותג קיים (/brand/[slug]) */
export const batteriesForBrand = (brandSlug: string) =>
  catalog.filter((b) => catalogBrands[b.brand].brandSlug === brandSlug);

/** מצברים דומים — אותה קבוצה וקיבולת קרובה */
export function relatedBatteries(b: CatalogItem, limit = 4): CatalogItem[] {
  return catalog
    .filter((x) => x.slug !== b.slug && x.group === b.group)
    .sort((x, y) => Math.abs(x.ah - b.ah) - Math.abs(y.ah - b.ah))
    .slice(0, limit);
}
