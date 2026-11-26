import { ReadingSentence } from '../../types';

export function createEmptySentence(): ReadingSentence {
  return {
    id: 'sent_' + Math.random().toString(36).substring(2, 9),
    arabic: '',
    translation: '',
  };
}

export const DEFAULT_READING_SENTENCES: ReadingSentence[] = [
  {
    id: 'sent_1',
    arabic: 'اِسْمِي أَحْمَدُ.',
    translation: 'Namaku Ahmad.',
  },
  {
    id: 'sent_2',
    arabic: 'أَنَا طَالِبٌ فِي الصَّفِّ الْعَاشِرِ.',
    translation: 'Aku siswa kelas sepuluh.',
  },
  {
    id: 'sent_3',
    arabic: 'هِوَايَتِيْ اَلْقِرَاءَةُ.',
    translation: 'Hobiku membaca.',
  },
  {
    id: 'sent_4',
    arabic: 'أَقْرَأُ الْكُتُبَ فِي وَقْتِ الْفَرَاغِ.',
    translation: 'Aku membaca buku di waktu luang.',
  },
  {
    id: 'sent_5',
    arabic: 'أُحِبُّ السِّبَاحَةَ أَيْضًا.',
    translation: 'Aku juga suka berenang.',
  },
  {
    id: 'sent_6',
    arabic: 'أَسْبَحُ فِي الْمَسْبَحِ يَوْمَ الْجُمُعَةِ.',
    translation: 'Aku berenang di kolam renang pada hari Jumat.',
  },
  {
    id: 'sent_7',
    arabic: 'هِوَايَةُ أَخِي كُرَةُ الْقَدَمِ.',
    translation: 'Hobinya kakakku sepak bola.',
  },
  {
    id: 'sent_8',
    arabic: 'هُوَ يَلْعَبُ كُرَةَ الْقَدَمِ مَعَ أَصْدِقَائِهِ.',
    translation: 'Dia bermain sepak bola bersama teman-temannya.',
  },
];
