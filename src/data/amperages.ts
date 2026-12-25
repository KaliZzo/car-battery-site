/** אמפראז׳ — מניע את עמודי /amperage/[amp] */

export interface Amperage {
  amp: number;
  /** דוגמאות לרכבים בקיבולת זו */
  typicalCars: string;
  /** קטגוריית גודל */
  category: 'קטן' | 'בינוני' | 'גדול';
}

export const amperages: Amperage[] = [
  { amp: 40, typicalCars: 'רכבים קטנים וסופר-מיני (יאריס, פיקנטו, איגו)', category: 'קטן' },
  { amp: 45, typicalCars: 'רכבים קטנים (פולו, קליאו, מיקרה)', category: 'קטן' },
  { amp: 46, typicalCars: 'רכבים קטנים-בינוניים', category: 'קטן' },
  { amp: 50, typicalCars: 'רכבים משפחתיים קומפקטיים (קורולה, גולף)', category: 'בינוני' },
  { amp: 55, typicalCars: 'רכבים משפחתיים (אוקטביה, מאזדה 3)', category: 'בינוני' },
  { amp: 60, typicalCars: 'רכבים משפחתיים ו-SUV קומפקטי', category: 'בינוני' },
  { amp: 62, typicalCars: 'רכבים משפחתיים עם אביזרים', category: 'בינוני' },
  { amp: 65, typicalCars: 'רכבים בינוניים-גדולים ו-SUV', category: 'בינוני' },
  { amp: 70, typicalCars: 'רכבי פנאי, SUV ורכבי יוקרה', category: 'גדול' },
  { amp: 72, typicalCars: 'רכבים גדולים עתירי חשמל', category: 'גדול' },
  { amp: 80, typicalCars: 'רכבי יוקרה, מנועי דיזל גדולים', category: 'גדול' },
  { amp: 95, typicalCars: 'רכבי יוקרה גדולים ורכבי שטח', category: 'גדול' },
  { amp: 100, typicalCars: 'רכבי שטח, מסחריות ורכבים עתירי אנרגיה', category: 'גדול' },
];

export const getAmperage = (amp: number) => amperages.find((a) => a.amp === amp);
