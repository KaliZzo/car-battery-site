/** יצרני רכב — מניע את עמודי /vehicle/[slug] */

export interface Vehicle {
  slug: string;
  name: string;     // שם לטיני
  nameHe: string;   // שם עברי
  typicalAmp: string;
  popularModels: string[];
}

export const vehicles: Vehicle[] = [
  { slug: 'toyota', name: 'Toyota', nameHe: 'טויוטה', typicalAmp: '45–70 אמפר', popularModels: ['קורולה', 'יאריס', 'RAV4', 'C-HR', 'אוריס'] },
  { slug: 'hyundai', name: 'Hyundai', nameHe: 'יונדאי', typicalAmp: '45–70 אמפר', popularModels: ['i10', 'i20', 'i25', 'טוסון', 'איוניק'] },
  { slug: 'kia', name: 'Kia', nameHe: 'קיה', typicalAmp: '45–70 אמפר', popularModels: ['פיקנטו', 'ריו', 'ספורטז׳', 'נירו', 'סיד'] },
  { slug: 'mazda', name: 'Mazda', nameHe: 'מאזדה', typicalAmp: '45–70 אמפר', popularModels: ['מאזדה 2', 'מאזדה 3', 'מאזדה 6', 'CX-5', 'CX-30'] },
  { slug: 'skoda', name: 'Skoda', nameHe: 'סקודה', typicalAmp: '55–80 אמפר', popularModels: ['אוקטביה', 'פאביה', 'קודיאק', 'סקאלה', 'קארוק'] },
  { slug: 'volkswagen', name: 'Volkswagen', nameHe: 'פולקסווגן', typicalAmp: '55–80 אמפר', popularModels: ['גולף', 'פולו', 'טיגואן', 'פאסאט', 'T-Roc'] },
  { slug: 'seat', name: 'Seat', nameHe: 'סיאט', typicalAmp: '55–72 אמפר', popularModels: ['איביזה', 'לאון', 'אטקה', 'ארונה'] },
  { slug: 'hyundai-genesis', name: 'Genesis', nameHe: 'ג׳נסיס', typicalAmp: '70–95 אמפר', popularModels: ['G70', 'G80', 'GV70', 'GV80'] },
  { slug: 'honda', name: 'Honda', nameHe: 'הונדה', typicalAmp: '45–70 אמפר', popularModels: ['סיוויק', 'ג׳אז', 'CR-V', 'HR-V'] },
  { slug: 'nissan', name: 'Nissan', nameHe: 'ניסאן', typicalAmp: '45–70 אמפר', popularModels: ['מיקרה', 'קשקאי', 'ג׳וק', 'X-Trail'] },
  { slug: 'mitsubishi', name: 'Mitsubishi', nameHe: 'מיצובישי', typicalAmp: '45–70 אמפר', popularModels: ['ספייס סטאר', 'אאוטלנדר', 'ASX', 'אקליפס'] },
  { slug: 'suzuki', name: 'Suzuki', nameHe: 'סוזוקי', typicalAmp: '40–60 אמפר', popularModels: ['סוויפט', 'ויטרה', 'בלנו', 'ג׳ימני'] },
  { slug: 'mercedes', name: 'Mercedes-Benz', nameHe: 'מרצדס', typicalAmp: '70–95 אמפר', popularModels: ['C-Class', 'E-Class', 'GLC', 'A-Class'] },
  { slug: 'bmw', name: 'BMW', nameHe: 'ב.מ.וו', typicalAmp: '70–95 אמפר', popularModels: ['סדרה 1', 'סדרה 3', 'X1', 'X3'] },
  { slug: 'audi', name: 'Audi', nameHe: 'אאודי', typicalAmp: '70–95 אמפר', popularModels: ['A3', 'A4', 'Q3', 'Q5'] },
  { slug: 'ford', name: 'Ford', nameHe: 'פורד', typicalAmp: '50–80 אמפר', popularModels: ['פוקוס', 'פיאסטה', 'קוגה', 'פומה'] },
  { slug: 'chevrolet', name: 'Chevrolet', nameHe: 'שברולט', typicalAmp: '50–70 אמפר', popularModels: ['ספארק', 'אבאו', 'קרוז', 'טראקס'] },
  { slug: 'peugeot', name: 'Peugeot', nameHe: 'פיג׳ו', typicalAmp: '50–72 אמפר', popularModels: ['208', '308', '2008', '3008'] },
  { slug: 'renault', name: 'Renault', nameHe: 'רנו', typicalAmp: '50–70 אמפר', popularModels: ['קליאו', 'מגאן', 'קפצ׳ור', 'קדג׳אר'] },
  { slug: 'citroen', name: 'Citroën', nameHe: 'סיטרואן', typicalAmp: '50–72 אמפר', popularModels: ['C3', 'C4', 'C5', 'ברלינגו'] },
  { slug: 'opel', name: 'Opel', nameHe: 'אופל', typicalAmp: '50–72 אמפר', popularModels: ['קורסה', 'אסטרה', 'קרוסלנד', 'מוקה'] },
  { slug: 'fiat', name: 'Fiat', nameHe: 'פיאט', typicalAmp: '45–60 אמפר', popularModels: ['500', 'פונטו', 'טיפו', 'פנדה'] },
  { slug: 'subaru', name: 'Subaru', nameHe: 'סובארו', typicalAmp: '55–80 אמפר', popularModels: ['XV', 'פורסטר', 'אאוטבק', 'אימפרזה'] },
  { slug: 'mini', name: 'Mini', nameHe: 'מיני קופר', typicalAmp: '60–80 אמפר', popularModels: ['קופר', 'קאנטרימן', 'קלאבמן'] },
  { slug: 'daihatsu', name: 'Daihatsu', nameHe: 'דייהטסו', typicalAmp: '40–55 אמפר', popularModels: ['סיריון', 'טריוס', 'מטריאל'] },
];

export const getVehicle = (slug: string) => vehicles.find((v) => v.slug === slug);
