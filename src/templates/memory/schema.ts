import { MemoryCardPair } from '../../types';

export const DEFAULT_MEMORY_PAIRS: MemoryCardPair[] = [
  {
    id: 'mem_1',
    arabic: 'الْهِوَايَةُ',
    meaning: 'hobi',
  },
  {
    id: 'mem_2',
    arabic: 'الْقِرَاءَةُ',
    meaning: 'membaca',
  },
  {
    id: 'mem_3',
    arabic: 'الْكِتَابَةُ',
    meaning: 'menulis',
  },
  {
    id: 'mem_4',
    arabic: 'السِّبَاحَةُ',
    meaning: 'berenang',
  },
  {
    id: 'mem_5',
    arabic: 'الرَّسْمُ',
    meaning: 'menggambar',
  },
  {
    id: 'mem_6',
    arabic: 'كُرَةُ الْقَدَمِ',
    meaning: 'sepak bola',
  },
  {
    id: 'mem_7',
    arabic: 'الطَّبْخُ',
    meaning: 'memasak',
  },
  {
    id: 'mem_8',
    arabic: 'السَّفَرُ',
    meaning: 'bepergian',
  },
];

export function createEmptyMemoryPair(): MemoryCardPair {
  return {
    id: 'mem_' + Math.random().toString(36).substring(2, 9),
    arabic: '',
    meaning: '',
  };
}
