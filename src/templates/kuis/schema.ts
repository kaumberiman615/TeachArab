import { QuizItem, QuizChoice } from '../../types';

export function normalizeQuizChoices(choices: (string | QuizChoice)[]): QuizChoice[] {
  if (!Array.isArray(choices)) return [];
  return choices.map((c) => {
    if (typeof c === 'string') {
      return { text: c };
    }
    return {
      text: c?.text || '',
      mediaImageId: c?.mediaImageId,
    };
  });
}

export const DEFAULT_QUIZ: QuizItem[] = [
  {
    id: 'quiz_1',
    questionArabic: 'مَا مَعْنَى «السِّبَاحَةُ»؟',
    questionIndo: 'Apa arti kata «السِّبَاحَةُ»?',
    choices: [
      { text: 'berenang' },
      { text: 'menggambar' },
      { text: 'memasak' },
      { text: 'membaca' },
    ],
    correctIndex: 0,
    explanation: 'السِّبَاحَةُ artinya berenang.',
  },
  {
    id: 'quiz_2',
    questionArabic: 'مَعْنَى «الرَّسْمُ» هُوَ ...',
    questionIndo: 'Arti kata «الرَّسْمُ» adalah ...',
    choices: [
      { text: 'berenang' },
      { text: 'menggambar' },
      { text: 'menulis' },
      { text: 'bepergian' },
    ],
    correctIndex: 1,
    explanation: 'الرَّسْمُ artinya menggambar.',
  },
  {
    id: 'quiz_3',
    questionArabic: 'مَا هِوَايَةُ أَحْمَدَ؟',
    questionIndo: 'Apa hobi Ahmad?',
    choices: [
      { text: 'الْقِرَاءَةُ' },
      { text: 'السَّفَرُ' },
      { text: 'الطَّبْخُ' },
      { text: 'التَّصْوِيرُ' },
    ],
    correctIndex: 0,
    explanation: 'Hobi Ahmad adalah membaca (الْقِرَاءَةُ).',
  },
  {
    id: 'quiz_4',
    questionArabic: 'مَاذَا يَلْعَبُ أَخُو أَحْمَدَ؟',
    questionIndo: 'Apa yang dimainkan oleh kakak Ahmad?',
    choices: [
      { text: 'الرَّسْمَ' },
      { text: 'كُرَةَ الْقَدَمِ' },
      { text: 'السِّبَاحَةَ' },
      { text: 'الْكِتَابَةَ' },
    ],
    correctIndex: 1,
    explanation: 'Kakak Ahmad bermain sepak bola (كُرَةَ الْقَدَمِ).',
  },
  {
    id: 'quiz_5',
    questionArabic: 'مَعْنَى «وَقْتُ الْفَرَاغِ» ...',
    questionIndo: 'Arti ungkapan «وَقْتُ الْفَرَاغِ» adalah ...',
    choices: [
      { text: 'waktu luang' },
      { text: 'waktu belajar' },
      { text: 'waktu makan' },
      { text: 'waktu tidur' },
    ],
    correctIndex: 0,
    explanation: 'وَقْتُ الْفَرَاغِ artinya waktu luang.',
  },
];

export function createEmptyQuizItem(): QuizItem {
  return {
    id: 'quiz_' + Math.random().toString(36).substring(2, 9),
    questionArabic: '',
    questionIndo: '',
    choices: [
      { text: '' },
      { text: '' },
      { text: '' },
      { text: '' },
    ],
    correctIndex: 0,
  };
}
