import { LetterOrderItem } from '../../types';

export const DEFAULT_LETTER_ORDER_ITEMS: LetterOrderItem[] = [
  {
    id: 'lo_1',
    arabic: 'قِرَاءَةٌ',
    meaning: 'membaca',
  },
  {
    id: 'lo_2',
    arabic: 'سِبَاحَةٌ',
    meaning: 'berenang',
  },
  {
    id: 'lo_3',
    arabic: 'رَسْمٌ',
    meaning: 'menggambar',
  },
  {
    id: 'lo_4',
    arabic: 'طَبْخٌ',
    meaning: 'memasak',
  },
  {
    id: 'lo_5',
    arabic: 'سَفَرٌ',
    meaning: 'bepergian',
  },
];

export function createEmptyLetterOrderItem(): LetterOrderItem {
  return {
    id: 'lo_' + Math.random().toString(36).substring(2, 9),
    arabic: '',
    meaning: '',
  };
}
