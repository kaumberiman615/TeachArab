import { WordTableColumn, WordTableRow } from '../../types';

export const PRESET_MUFRADAT_COLUMNS: WordTableColumn[] = [
  { id: 'col_arab', name: 'Kata Arab', isArabic: true },
  { id: 'col_latin', name: 'Latin', isArabic: false },
  { id: 'col_arti', name: 'Arti Kata', isArabic: false },
];

export const PRESET_TASHRIF_COLUMNS: WordTableColumn[] = [
  { id: 'col_madhi', name: 'فِعْلٌ مَاضٍ (Madhi)', isArabic: true },
  { id: 'col_mudhari', name: 'فِعْلٌ مُضَارِعٌ (Mudhari\')', isArabic: true },
  { id: 'col_amr', name: 'فِعْلُ أَمْرٍ (Amr)', isArabic: true },
  { id: 'col_mashdar', name: 'مَصْدَرٌ (Mashdar)', isArabic: true },
  { id: 'col_arti', name: 'Arti Indonesia', isArabic: false },
];

export function createEmptyRow(columns: WordTableColumn[]): WordTableRow {
  const values: Record<string, string> = {};
  columns.forEach((col) => {
    values[col.id] = '';
  });
  return {
    id: 'row_' + Math.random().toString(36).substring(2, 9),
    values,
  };
}

export const DEFAULT_WORD_TABLE_ROWS: WordTableRow[] = [
  {
    id: 'row_1',
    values: { col_arab: 'الْهِوَايَةُ', col_latin: 'al-hiwāyah', col_arti: 'hobi' },
  },
  {
    id: 'row_2',
    values: { col_arab: 'الْقِرَاءَةُ', col_latin: "al-qirā'ah", col_arti: 'membaca' },
  },
  {
    id: 'row_3',
    values: { col_arab: 'الْكِتَابَةُ', col_latin: 'al-kitābah', col_arti: 'menulis' },
  },
  {
    id: 'row_4',
    values: { col_arab: 'السِّبَاحَةُ', col_latin: 'as-sibāhah', col_arti: 'berenang' },
  },
  {
    id: 'row_5',
    values: { col_arab: 'الرَّسْمُ', col_latin: 'ar-rasm', col_arti: 'menggambar' },
  },
  {
    id: 'row_6',
    values: { col_arab: 'كُرَةُ الْقَدَمِ', col_latin: 'kuratul qadam', col_arti: 'sepak bola' },
  },
  {
    id: 'row_7',
    values: { col_arab: 'الطَّبْخُ', col_latin: 'ath-thabkh', col_arti: 'memasak' },
  },
  {
    id: 'row_8',
    values: { col_arab: 'السَّفَرُ', col_latin: 'as-safar', col_arti: 'bepergian' },
  },
  {
    id: 'row_9',
    values: { col_arab: 'التَّصْوِيرُ', col_latin: 'at-tashwīr', col_arti: 'fotografi' },
  },
  {
    id: 'row_10',
    values: { col_arab: 'وَقْتُ الْفَرَاغِ', col_latin: 'waqtul farāgh', col_arti: 'waktu luang' },
  },
];

export const DEFAULT_TASHRIF_ROWS: WordTableRow[] = [
  {
    id: 'tashrif_1',
    values: {
      col_madhi: 'سَبَحَ',
      col_mudhari: 'يَسْبَحُ',
      col_amr: 'اِسْبَحْ',
      col_mashdar: 'سِبَاحَةٌ',
      col_arti: 'berenang',
    },
  },
  {
    id: 'tashrif_2',
    values: {
      col_madhi: 'قَرَأَ',
      col_mudhari: 'يَقْرَأُ',
      col_amr: 'اِقْرَأْ',
      col_mashdar: 'قِرَاءَةٌ',
      col_arti: 'membaca',
    },
  },
  {
    id: 'tashrif_3',
    values: {
      col_madhi: 'رَسَمَ',
      col_mudhari: 'يَرْسُمُ',
      col_amr: 'اُرْسُمْ',
      col_mashdar: 'رَسْمٌ',
      col_arti: 'menggambar',
    },
  },
  {
    id: 'tashrif_4',
    values: {
      col_madhi: 'كَتَبَ',
      col_mudhari: 'يَكْتُبُ',
      col_amr: 'اُكْتُبْ',
      col_mashdar: 'كِتَابَةٌ',
      col_arti: 'menulis',
    },
  },
];
