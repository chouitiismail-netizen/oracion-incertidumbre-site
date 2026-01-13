// Curated content configuration for homepage sections

export const START_HERE_SLUGS = [
  'oraciones-para-la-incertidumbre',
  'oracion-para-confiar-en-dios-en-tiempos-inciertos',
  'oracion-para-el-futuro-incierto',
  'oracion-para-soltar-el-control',
  'oracion-para-tener-paz-en-la-incertidumbre',
  'oracion-para-cambios-inesperados',
];

export const FEATURED_SLUGS = [
  'oracion-para-decisiones-importantes',
  'oracion-para-confiar-cuando-tengo-miedo',
  'oracion-para-esperar-con-paciencia',
  'oracion-para-no-angustiarme-por-el-manana',
  'oracion-para-dormir-con-calma-en-tiempos-de-incertidumbre',
  'oracion-para-entregar-mis-preocupaciones-a-dios',
];

// Primary prayer for main CTA
export const PRIMARY_PRAYER_SLUG = 'oraciones-para-la-incertidumbre';

// Quick action categories with icons and slugs
export interface QuickAction {
  id: string;
  label: string;
  icon: 'anxiety' | 'gratitude' | 'protection' | 'family' | 'trust';
  slug: string;
}

export const QUICK_ACTIONS: QuickAction[] = [
  { id: 'confiar', label: 'Confiar', icon: 'trust', slug: 'oracion-para-confiar-en-dios-en-tiempos-inciertos' },
  { id: 'paz', label: 'Paz', icon: 'gratitude', slug: 'oracion-para-tener-paz-en-la-incertidumbre' },
  { id: 'decisiones', label: 'Decisiones', icon: 'protection', slug: 'oracion-para-decisiones-importantes' },
  { id: 'miedo', label: 'Vencer miedo', icon: 'anxiety', slug: 'oracion-para-confiar-cuando-tengo-miedo' },
  { id: 'control', label: 'Soltar control', icon: 'family', slug: 'oracion-para-soltar-el-control' },
];

// Daily verse for spiritual inspiration
export const DAILY_VERSES = [
  { text: 'No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo.', reference: 'Isaías 41:10' },
  { text: 'Confía en el Señor de todo corazón, y no en tu propia inteligencia.', reference: 'Proverbios 3:5' },
  { text: 'La paz os dejo, mi paz os doy; no os la doy como el mundo la da.', reference: 'Juan 14:27' },
  { text: 'Echando toda vuestra ansiedad sobre él, porque él tiene cuidado de vosotros.', reference: '1 Pedro 5:7' },
  { text: 'Porque yo sé los planes que tengo para vosotros, planes de bienestar y no de mal.', reference: 'Jeremías 29:11' },
];

export function getDailyVerse() {
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
  return DAILY_VERSES[dayOfYear % DAILY_VERSES.length];
}
