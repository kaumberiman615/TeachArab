import { GuessItem } from '../../types';

export const DEFAULT_GUESS_ITEMS: GuessItem[] = [
  {
    id: 'guess_1',
    answer: 'الرَّسْمُ',
    wrongChoices: [],
    hint: 'Hobi menggambar (tambahkan gambar atau audio sendiri)',
  },
  {
    id: 'guess_2',
    answer: 'السِّبَاحَةُ',
    wrongChoices: [],
    hint: 'Hobi berenang (tambahkan gambar atau audio sendiri)',
  },
  {
    id: 'guess_3',
    answer: 'كُرَةُ الْقَدَمِ',
    wrongChoices: [],
    hint: 'Olahraga sepak bola (tambahkan gambar atau audio sendiri)',
  },
  {
    id: 'guess_4',
    answer: 'التَّصْوِيرُ',
    wrongChoices: [],
    hint: 'Hobi fotografi (tambahkan gambar atau audio sendiri)',
  },
  {
    id: 'guess_5',
    answer: 'الطَّبْخُ',
    wrongChoices: [],
    hint: 'Hobi memasak (tambahkan gambar atau audio sendiri)',
  },
];

export function createEmptyGuessItem(): GuessItem {
  return {
    id: 'guess_' + Math.random().toString(36).substring(2, 9),
    answer: '',
    wrongChoices: ['', '', ''],
    hint: '',
    answerMode: 'choice',
  };
}
