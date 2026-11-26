import { FillBlankItem } from '../../types';

export const DEFAULT_FILL_BLANK_ITEMS: FillBlankItem[] = [
  {
    id: 'fb_1',
    question: 'أَقْرَأُ الْكُتُبَ فِي وَقْتِ ___',
    answers: ['الْفَرَاغِ', 'فراغ'],
    explanation: 'Aku membaca buku di waktu luang (وَقْتِ الْفَرَاغِ).',
  },
  {
    id: 'fb_2',
    question: 'أَسْبَحُ فِي ___ يَوْمَ الْجُمُعَةِ',
    answers: ['الْمَسْبَحِ', 'مسبح'],
    explanation: 'Aku berenang di kolam renang (الْمَسْبَحِ) pada hari Jumat.',
  },
  {
    id: 'fb_3',
    question: "Arti 'berenang' dalam bahasa Arab (isi satu kata)",
    answers: ['السِّبَاحَةُ', 'سباحة'],
    explanation: 'Berenang dalam bahasa Arab adalah السِّبَاحَةُ.',
  },
  {
    id: 'fb_4',
    question: 'هِوَايَتِي ___ (membaca)',
    answers: ['الْقِرَاءَةُ', 'قراءة'],
    explanation: 'Membaca dalam bahasa Arab adalah الْقِرَاءَةُ.',
  },
];

export function createEmptyFillBlankItem(): FillBlankItem {
  return {
    id: 'fb_' + Math.random().toString(36).substring(2, 9),
    question: '',
    answers: [''],
    explanation: '',
    strictHarakat: false,
  };
}
