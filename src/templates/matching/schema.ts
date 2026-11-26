import { MatchingPair } from '../../types';

export const DEFAULT_MATCHING: MatchingPair[] = [
  {
    id: 'match_1',
    arabic: 'الْهِوَايَةُ',
    latin: 'al-hiwāyah',
    meaning: 'hobi',
  },
  {
    id: 'match_2',
    arabic: 'الْقِرَاءَةُ',
    latin: "al-qirā'ah",
    meaning: 'membaca',
  },
  {
    id: 'match_3',
    arabic: 'الْكِتَابَةُ',
    latin: 'al-kitābah',
    meaning: 'menulis',
  },
  {
    id: 'match_4',
    arabic: 'السِّبَاحَةُ',
    latin: 'as-sibāhah',
    meaning: 'berenang',
  },
  {
    id: 'match_5',
    arabic: 'الرَّسْمُ',
    latin: 'ar-rasm',
    meaning: 'menggambar',
  },
  {
    id: 'match_6',
    arabic: 'كُرَةُ الْقَدَمِ',
    latin: 'kuratul qadam',
    meaning: 'sepak bola',
  },
  {
    id: 'match_7',
    arabic: 'الطَّبْخُ',
    latin: 'ath-thabkh',
    meaning: 'memasak',
  },
  {
    id: 'match_8',
    arabic: 'السَّفَرُ',
    latin: 'as-safar',
    meaning: 'bepergian',
  },
];

export function createEmptyMatchingPair(): MatchingPair {
  return {
    id: 'match_' + Math.random().toString(36).substring(2, 9),
    arabic: '',
    latin: '',
    meaning: '',
  };
}
