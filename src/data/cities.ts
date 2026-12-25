/** ערים לאזורי שירות — מניע את עמודי /areas/[city] (SEO מקומי) */

export interface City {
  slug: string;
  name: string;
  region: string;
  /** שכונות/אזורים סמוכים להזכרה בטקסט */
  nearby: string[];
}

export const cities: City[] = [
  { slug: 'tel-aviv', name: 'תל אביב', region: 'גוש דן', nearby: ['רמת אביב', 'יפו', 'פלורנטין', 'הצפון הישן'] },
  { slug: 'ramat-gan', name: 'רמת גן', region: 'גוש דן', nearby: ['בורסה', 'שיכון ותיקים', 'נווה יהושע'] },
  { slug: 'givatayim', name: 'גבעתיים', region: 'גוש דן', nearby: ['בורוכוב', 'גבעת רמב״ם'] },
  { slug: 'petah-tikva', name: 'פתח תקווה', region: 'גוש דן', nearby: ['כפר גנים', 'הדר גנים', 'אם המושבות'] },
  { slug: 'bnei-brak', name: 'בני ברק', region: 'גוש דן', nearby: ['פרדס כץ', 'רמת אהרון'] },
  { slug: 'holon', name: 'חולון', region: 'גוש דן', nearby: ['קריית שרת', 'נאות רחל', 'ח-300'] },
  { slug: 'bat-yam', name: 'בת ים', region: 'גוש דן', nearby: ['רמת הנשיא', 'עמידר'] },
  { slug: 'rishon-lezion', name: 'ראשון לציון', region: 'מרכז', nearby: ['נווה ים', 'רמת אליהו', 'קריית גנים'] },
  { slug: 'rehovot', name: 'רחובות', region: 'מרכז', nearby: ['קריית משה', 'רחובות ההולנדית'] },
  { slug: 'ness-ziona', name: 'נס ציונה', region: 'מרכז', nearby: ['רמת אילן', 'הגבעה'] },
  { slug: 'herzliya', name: 'הרצליה', region: 'השרון', nearby: ['הרצליה פיתוח', 'נוף ים'] },
  { slug: 'raanana', name: 'רעננה', region: 'השרון', nearby: ['לב הפארק', 'קריית שרת'] },
  { slug: 'kfar-saba', name: 'כפר סבא', region: 'השרון', nearby: ['גני שרה', 'הדרים'] },
  { slug: 'hod-hasharon', name: 'הוד השרון', region: 'השרון', nearby: ['מגדיאל', 'רמתיים'] },
  { slug: 'netanya', name: 'נתניה', region: 'השרון', nearby: ['עיר ימים', 'קריית נורדאו', 'רמת פולג'] },
  { slug: 'jerusalem', name: 'ירושלים', region: 'ירושלים', nearby: ['תלפיות', 'גבעת שאול', 'רמות', 'פסגת זאב'] },
  { slug: 'haifa', name: 'חיפה', region: 'צפון', nearby: ['הדר', 'הכרמל', 'נווה שאנן', 'קריות'] },
  { slug: 'beer-sheva', name: 'באר שבע', region: 'דרום', nearby: ['רמות', 'נווה זאב', 'העיר העתיקה'] },
  { slug: 'ashdod', name: 'אשדוד', region: 'דרום', nearby: ['רובע ט', 'סיטי', 'רובע יא'] },
  { slug: 'ashkelon', name: 'אשקלון', region: 'דרום', nearby: ['אפרידר', 'ברנע', 'נווה ים'] },
  { slug: 'modiin', name: 'מודיעין', region: 'מרכז', nearby: ['מכבים-רעות', 'בוכמן', 'ישפרו'] },
];

export const getCity = (slug: string) => cities.find((c) => c.slug === slug);
