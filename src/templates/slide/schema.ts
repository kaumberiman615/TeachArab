import { SlideItem } from '../../types';

export function createEmptySlideItem(): SlideItem {
  return {
    id: 'slide_' + Math.random().toString(36).substring(2, 9),
    title: 'Judul Slide Baru',
    content: 'Tulis penjelasan materi di sini dalam bahasa Indonesia atau Arab.',
    layout: 'text-only',
    teacherNotes: '',
  };
}

export const DEFAULT_SLIDES: SlideItem[] = [
  {
    id: 'slide_1',
    title: 'الْهِوَايَةُ (Hobi)',
    content:
      'Materi Bahasa Arab Kelas X MA\n\nTujuan Pembelajaran:\n• Mengenal kosakata dasar tentang hobi (الْهِوَايَةُ) dengan pelafalan dan harakat yang tepat\n• Memahami pola kalimat sederhana untuk mengungkapkan hobi dalam bahasa Arab\n• Mempraktikkan dialog singkat menanyakan dan menyebutkan hobi',
    layout: 'big-title',
    teacherNotes:
      'Guru membuka pembelajaran dengan salam, menyampaikan judul الْهِوَايَةُ (Hobi), dan membacakan tujuan pembelajaran.',
  },
  {
    id: 'slide_2',
    title: 'Kosakata Hobi (مُفْرَدَاتُ الْهِوَايَةِ)',
    content:
      '• الْهِوَايَةُ (al-hiwāyah) — hobi\n• الْقِرَاءَةُ (al-qirā\'ah) — membaca\n• الْكِتَابَةُ (al-kitābah) — menulis\n• السِّبَاحَةُ (as-sibāhah) — berenang\n• الرَّسْمُ (ar-rasm) — menggambar\n• كُرَةُ الْقَدَمِ (kuratul qadam) — sepak bola\n• الطَّبْخُ (ath-thabkh) — memasak\n• السَّفَرُ (as-safar) — bepergian\n• التَّصْوِيرُ (at-tashwīr) — fotografi\n• وَقْتُ الْفَرَاغِ (waqtul farāgh) — waktu luang',
    layout: 'text-only',
    teacherNotes:
      'Ajak siswa melafalkan setiap mufradat dengan harakat yang jelas dan perhatikan panjang-pendek bacaan.',
  },
  {
    id: 'slide_3',
    title: 'Pola Kalimat (التَّرَاكِيبُ)',
    content:
      'Pola kalimat:\nأُحِبُّ + الْقِرَاءَةَ / السِّبَاحَةَ\n(Aku suka membaca / berenang)\n\nContoh kalimat:\n• أُحِبُّ الْقِرَاءَةَ فِي وَقْتِ الْفَرَاغِ.\n  (Aku suka membaca di waktu luang.)\n• أُحِبُّ السِّبَاحَةَ يَوْمَ الْجُمُعَةِ.\n  (Aku suka berenang pada hari Jumat.)',
    layout: 'text-only',
    teacherNotes:
      'Tekankan bahwa isim setelah kata kerja أُحِبُّ berharakat fathah (manshub) karena berkedudukan sebagai objek.',
  },
  {
    id: 'slide_4',
    title: 'Dialog Singkat (الْحِوَارُ)',
    content:
      'أَحْمَدُ: مَا هِوَايَتُكَ؟\nخَالِدٌ: هِوَايَتِي السِّبَاحَةُ. وَمَا هِوَايَتُكَ أَنْتَ؟\nأَحْمَدُ: هِوَايَتِي الْقِرَاءَةُ.',
    layout: 'text-only',
    teacherNotes:
      'Latihkan dialog ini secara berpasangan antar siswa di kelas untuk membiasakan pelafalan dan intonasi tanya.',
  },
  {
    id: 'slide_5',
    title: 'Latihan (تَدْرِيبٌ)',
    content:
      'Sebutkan hobimu dalam bahasa Arab!\n\nGunakan salah satu ungkapan berikut:\n• هِوَايَتِي ... (Hobiku ...)\n• أُحِبُّ ... (Aku suka ...)\n\nTambahkan gambar dan audio sendiri pada slide bila diperlukan.',
    layout: 'text-only',
    teacherNotes:
      'Pilih beberapa siswa untuk menyebutkan hobi masing-masing dalam bahasa Arab di depan kelas.',
  },
];
