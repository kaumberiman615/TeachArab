import { FlashcardItem } from '../../types';

export const DEFAULT_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc_1',
    arabic: 'الْهِوَايَةُ',
    latin: 'al-hiwāyah',
    meaning: 'hobi',
    notes: 'Kosakata inti materi Al-Hiwayah (الهواية)',
  },
  {
    id: 'fc_2',
    arabic: 'الْقِرَاءَةُ',
    latin: "al-qirā'ah",
    meaning: 'membaca',
    notes: 'Contoh kalimat: هِوَايَتِيْ اَلْقِرَاءَةُ.',
  },
  {
    id: 'fc_3',
    arabic: 'الْكِتَابَةُ',
    latin: 'al-kitābah',
    meaning: 'menulis',
    notes: 'Kosakata inti materi Al-Hiwayah (الهواية)',
  },
  {
    id: 'fc_4',
    arabic: 'السِّبَاحَةُ',
    latin: 'as-sibāhah',
    meaning: 'berenang',
    notes: 'Contoh kalimat: أُحِبُّ السِّبَاحَةَ أَيْضًا.',
  },
  {
    id: 'fc_5',
    arabic: 'الرَّسْمُ',
    latin: 'ar-rasm',
    meaning: 'menggambar',
    notes: 'Contoh kalimat: هِوَايَتِي الرَّسْمُ.',
  },
  {
    id: 'fc_6',
    arabic: 'كُرَةُ الْقَدَمِ',
    latin: 'kuratul qadam',
    meaning: 'sepak bola',
    notes: 'Contoh kalimat: هِوَايَةُ أَخِي كُرَةُ الْقَدَمِ.',
  },
  {
    id: 'fc_7',
    arabic: 'الطَّبْخُ',
    latin: 'ath-thabkh',
    meaning: 'memasak',
    notes: 'Kosakata inti materi Al-Hiwayah (الهواية)',
  },
  {
    id: 'fc_8',
    arabic: 'السَّفَرُ',
    latin: 'as-safar',
    meaning: 'bepergian',
    notes: 'Kosakata inti materi Al-Hiwayah (الهواية)',
  },
  {
    id: 'fc_9',
    arabic: 'التَّصْوِيرُ',
    latin: 'at-tashwīr',
    meaning: 'fotografi',
    notes: 'Kosakata inti materi Al-Hiwayah (الهواية)',
  },
  {
    id: 'fc_10',
    arabic: 'وَقْتُ الْفَرَاغِ',
    latin: 'waqtul farāgh',
    meaning: 'waktu luang',
    notes: 'Contoh kalimat: أَقْرَأُ الْكُتُبَ فِي وَقْتِ الْفَرَاغِ.',
  },
];

export function createEmptyFlashcard(): FlashcardItem {
  return {
    id: 'fc_' + Math.random().toString(36).substring(2, 9),
    arabic: '',
    latin: '',
    meaning: '',
  };
}
