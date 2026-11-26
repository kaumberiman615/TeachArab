import { WheelEntry } from '../../types';

export const WHEEL_COLORS = [
  '#059669', // emerald
  '#4f46e5', // indigo
  '#d97706', // amber
  '#dc2626', // rose
  '#0891b2', // cyan
  '#7c3aed', // violet
  '#ea580c', // orange
  '#0d9488', // teal
  '#2563eb', // blue
  '#db2777', // pink
];

export const DEFAULT_WHEEL_ENTRIES: WheelEntry[] = [
  {
    id: 'wh_1',
    text: 'مَا مَعْنَى الرَّسْمُ؟',
    answerOrExplanation: 'menggambar',
    color: '#059669',
  },
  {
    id: 'wh_2',
    text: 'مَا مَعْنَى السَّفَرُ؟',
    answerOrExplanation: 'bepergian',
    color: '#4f46e5',
  },
  {
    id: 'wh_3',
    text: 'مَا مَعْنَى الطَّبْخُ؟',
    answerOrExplanation: 'memasak',
    color: '#d97706',
  },
  {
    id: 'wh_4',
    text: 'مَا مَعْنَى التَّصْوِيرُ؟',
    answerOrExplanation: 'fotografi',
    color: '#0891b2',
  },
  {
    id: 'wh_5',
    text: 'Sebutkan hobimu dalam bahasa Arab!',
    answerOrExplanation: 'Contoh jawaban: هِوَايَتِي الْقِرَاءَةُ / أُحِبُّ السِّبَاحَةَ',
    color: '#7c3aed',
  },
  {
    id: 'wh_6',
    text: 'Ucapkan: أُحِبُّ الْقِرَاءَةَ',
    answerOrExplanation: 'Artinya: Aku suka membaca',
    color: '#ea580c',
  },
  {
    id: 'wh_7',
    text: 'Buat satu kalimat dengan كُرَةُ الْقَدَمِ',
    answerOrExplanation: 'Contoh: أَلْعَبُ كُرَةَ الْقَدَمِ فِي وَقْتِ الْفَرَاغِ',
    color: '#0d9488',
  },
  {
    id: 'wh_8',
    text: 'Sebutkan arti الْكِتَابَةُ',
    answerOrExplanation: 'menulis',
    color: '#db2777',
  },
];

export function createEmptyWheelEntry(index = 0): WheelEntry {
  const color = WHEEL_COLORS[index % WHEEL_COLORS.length];
  return {
    id: 'wh_' + Math.random().toString(36).substring(2, 9),
    text: '',
    answerOrExplanation: '',
    color,
  };
}
