import { VocabPictureItem } from '../../types';

export function createEmptyVocabItem(): VocabPictureItem {
  return {
    id: 'vocab_' + Math.random().toString(36).substring(2, 9),
    arabic: '',
    latin: '',
    meaning: '',
  };
}

export const DEFAULT_VOCAB_PICTURES: VocabPictureItem[] = [
  {
    id: 'vp_1',
    arabic: 'الْهِوَايَةُ',
    latin: 'al-hiwāyah',
    meaning: 'hobi',
  },
  {
    id: 'vp_2',
    arabic: 'الْقِرَاءَةُ',
    latin: "al-qirā'ah",
    meaning: 'membaca',
  },
  {
    id: 'vp_3',
    arabic: 'الْكِتَابَةُ',
    latin: 'al-kitābah',
    meaning: 'menulis',
  },
  {
    id: 'vp_4',
    arabic: 'السِّبَاحَةُ',
    latin: 'as-sibāhah',
    meaning: 'berenang',
  },
  {
    id: 'vp_5',
    arabic: 'الرَّسْمُ',
    latin: 'ar-rasm',
    meaning: 'menggambar',
  },
  {
    id: 'vp_6',
    arabic: 'كُرَةُ الْقَدَمِ',
    latin: 'kuratul qadam',
    meaning: 'sepak bola',
  },
  {
    id: 'vp_7',
    arabic: 'الطَّبْخُ',
    latin: 'ath-thabkh',
    meaning: 'memasak',
  },
  {
    id: 'vp_8',
    arabic: 'السَّفَرُ',
    latin: 'as-safar',
    meaning: 'bepergian',
  },
];
