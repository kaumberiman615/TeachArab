import { SentenceOrderItem } from '../../types';

export const DEFAULT_SENTENCE_ORDER_ITEMS: SentenceOrderItem[] = [
  {
    id: 'so_1',
    sentenceArabic: 'أُحِبُّ الْقِرَاءَةَ فِي وَقْتِ الْفَرَاغِ',
    translation: 'Aku suka membaca di waktu luang.',
  },
  {
    id: 'so_2',
    sentenceArabic: 'أَسْبَحُ فِي الْمَسْبَحِ يَوْمَ الْجُمُعَةِ',
    translation: 'Aku berenang di kolam renang pada hari Jumat.',
  },
  {
    id: 'so_3',
    sentenceArabic: 'يَلْعَبُ أَخِي كُرَةَ الْقَدَمِ مَعَ أَصْدِقَائِهِ',
    translation: 'Adikku bermain sepak bola bersama teman-temannya.',
  },
  {
    id: 'so_4',
    sentenceArabic: 'هِوَايَتِي الرَّسْمُ',
    translation: 'Hobiku menggambar.',
  },
];

export function createEmptySentenceOrderItem(): SentenceOrderItem {
  return {
    id: 'so_' + Math.random().toString(36).substring(2, 9),
    sentenceArabic: '',
    translation: '',
  };
}
