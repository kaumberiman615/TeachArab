import { TrueFalseItem } from '../../types';

export const DEFAULT_TRUE_FALSE: TrueFalseItem[] = [
  {
    id: 'tf_1',
    statementArabic: 'هِوَايَةُ أَحْمَدَ الْقِرَاءَةُ.',
    statementIndo: 'Hobi Ahmad adalah membaca.',
    isTrue: true,
    explanation: 'Benar. Dalam bacaan disebutkan bahwa hobi Ahmad adalah membaca (الْقِرَاءَةُ).',
  },
  {
    id: 'tf_2',
    statementArabic: 'أَحْمَدُ طَالِبٌ فِي الصَّفِّ الْعَاشِرِ.',
    statementIndo: 'Ahmad adalah siswa kelas sepuluh.',
    isTrue: true,
    explanation: 'Benar. Ahmad adalah siswa kelas sepuluh (الصَّفِّ الْعَاشِرِ).',
  },
  {
    id: 'tf_3',
    statementArabic: 'يَسْبَحُ أَحْمَدُ يَوْمَ الْأَحَدِ.',
    statementIndo: 'Ahmad berenang pada hari Minggu.',
    isTrue: false,
    explanation: 'Salah. Penjelasan: berenang pada hari Jumat (يَوْمَ الْجُمُعَةِ).',
  },
  {
    id: 'tf_4',
    statementArabic: 'أَخُو أَحْمَدَ يُحِبُّ الطَّبْخَ.',
    statementIndo: 'Kakak Ahmad suka memasak.',
    isTrue: false,
    explanation: 'Salah. Penjelasan: ia suka sepak bola (كُرَةُ الْقَدَمِ).',
  },
];

export function createEmptyTrueFalseItem(): TrueFalseItem {
  return {
    id: 'tf_' + Math.random().toString(36).substring(2, 9),
    statementArabic: '',
    statementIndo: '',
    isTrue: true,
    explanation: '',
  };
}
