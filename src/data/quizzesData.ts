import { QuizQuestion } from '../types';

export const SCHOOL_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'sq-1',
    category: 'atrof-muhit',
    categoryLabel: 'Atrof-olam',
    question: 'Quyosh qaysi vaqtda chiqadi va olamni yoritadi?',
    imageEmoji: '🌅',
    audioPrompt: 'Quyosh qaysi vaqtda chiqadi va olamni yoritadi?',
    options: [
      { id: '1a', text: 'Ertalab (Tongda)', emoji: '☀️', isCorrect: true },
      { id: '1b', text: 'Kechasi', emoji: '🌙', isCorrect: false },
      { id: '1c', text: 'Yarim kechada', emoji: '⭐', isCorrect: false }
    ],
    explanation: 'Tongda quyosh chiqadi va yangi quvonchli kun boshlanadi!'
  },
  {
    id: 'sq-2',
    category: 'nutq',
    categoryLabel: 'Nutq va Alifbo',
    question: '"Kitob" so\'zi qaysi harf bilan boshlanadi?',
    imageEmoji: '📖',
    audioPrompt: 'Kitob so\'zi qaysi harf bilan boshlanadi?',
    options: [
      { id: '2a', text: 'K harfi bilan', emoji: '🔤', isCorrect: true },
      { id: '2b', text: 'M harfi bilan', emoji: '🔤', isCorrect: false },
      { id: '2c', text: 'O harfi bilan', emoji: '🔤', isCorrect: false }
    ],
    explanation: 'To\'g\'ri! K — Kitob.'
  },
  {
    id: 'sq-3',
    category: 'hisob',
    categoryLabel: 'Matematika',
    question: 'Bir qo\'lingizda nechta barmoq bor?',
    imageEmoji: '🖐️',
    audioPrompt: 'Bir qo\'lingizda nechta barmoq bor?',
    options: [
      { id: '3a', text: '3 ta', emoji: '🔢', isCorrect: false },
      { id: '3b', text: '5 ta', emoji: '🖐️', isCorrect: true },
      { id: '3c', text: '10 ta', emoji: '🔟', isCorrect: false }
    ],
    explanation: 'Har bir insonning bir qo\'lida 5 ta barmoq, ikkala qo\'lida esa 10 ta barmoq bor!'
  },
  {
    id: 'sq-4',
    category: 'atrof-muhit',
    categoryLabel: 'Tabiat',
    question: 'Qaysi faslda qor yog\'adi va qorbobo yasash mumkin?',
    imageEmoji: '⛄',
    audioPrompt: 'Qaysi faslda qor yog\'adi va qorbobo yasash mumkin?',
    options: [
      { id: '4a', text: 'Qish faslida', emoji: '❄️', isCorrect: true },
      { id: '4b', text: 'Yoz faslida', emoji: '🏖️', isCorrect: false },
      { id: '4c', text: 'Bahor faslida', emoji: '🌷', isCorrect: false }
    ],
    explanation: 'Qish faslida havo sovuq bo\'lib, oppoq qor yog\'adi!'
  },
  {
    id: 'sq-5',
    category: 'mantiq',
    categoryLabel: 'Mantiq',
    question: 'Svetoforning qaysi rangi piyodalarga yo\'ldan o\'tishga ruxsat beradi?',
    imageEmoji: '🚦',
    audioPrompt: 'Svetoforning qaysi rangi piyodalarga yo\'ldan o\'tishga ruxsat beradi?',
    options: [
      { id: '5a', text: 'Qizil rang (To\'xta)', emoji: '🔴', isCorrect: false },
      { id: '5b', text: 'Sariq rang (Tayyorlan)', emoji: '🟡', isCorrect: false },
      { id: '5c', text: 'Yashil rang (Yur)', emoji: '🟢', isCorrect: true }
    ],
    explanation: 'Yashil chiroq yonganda yo\'ldan xavfsiz o\'tish mumkin!'
  },
  {
    id: 'sq-6',
    category: 'diqqat',
    categoryLabel: 'Maktab Odobi',
    question: 'Maktabga borishda sumkaga (portfelga) nimalarni solish kerak?',
    imageEmoji: '🎒',
    audioPrompt: 'Maktabga borishda sumkaga nimalarni solish kerak?',
    options: [
      { id: '6a', text: 'Kitob, daftar va qalamdon', emoji: '📚', isCorrect: true },
      { id: '6b', text: 'Idish-tovoq va qozon', emoji: '🍳', isCorrect: false },
      { id: '6c', text: 'Bolg\'a va mix', emoji: '🔨', isCorrect: false }
    ],
    explanation: 'O\'quvchi maktabga darsliklar, daftarlar va qalamlarini olib boradi!'
  },
  {
    id: 'sq-7',
    category: 'atrof-muhit',
    categoryLabel: 'Hayvonot olami',
    question: 'Qaysi qush tunda uxlamaydi va katta ko\'zlari bilan ko\'radi?',
    imageEmoji: '🦉',
    audioPrompt: 'Qaysi qush tunda uxlamaydi va katta ko\'zlari bilan yaxshi ko\'radi?',
    options: [
      { id: '7a', text: 'Boyqush', emoji: '🦉', isCorrect: true },
      { id: '7b', text: 'Xo\'roz', emoji: '🐓', isCorrect: false },
      { id: '7c', text: 'Chumchuq', emoji: '🐦', isCorrect: false }
    ],
    explanation: 'Boyqush tunda uyg\'oq bo\'ladi va qorong\'uda juda yaxshi ko\'radi!'
  },
  {
    id: 'sq-8',
    category: 'hisob',
    categoryLabel: 'Matematika',
    question: 'Agar sizda 3 ta shar bo\'lsa va 1 tasi yorilib ketsa, nechta shar qoladi?',
    imageEmoji: '🎈',
    audioPrompt: 'Agar sizda 3 ta shar bo\'lsa va 1 tasi yorilib ketsa, nechta shar qoladi?',
    options: [
      { id: '8a', text: '1 ta shar', emoji: '🎈', isCorrect: false },
      { id: '8b', text: '2 ta shar', emoji: '🎈🎈', isCorrect: true },
      { id: '8c', text: '4 ta shar', emoji: '🎈🎈🎈🎈', isCorrect: false }
    ],
    explanation: '3 dan 1 ni ayirsak 2 qoladi: 3 - 1 = 2!'
  },
  {
    id: 'sq-9',
    category: 'mantiq',
    categoryLabel: 'Mantiq',
    question: 'Qaysi biri suvda suzadi va cho\'kmaydi?',
    imageEmoji: '⛵',
    audioPrompt: 'Qaysi biri suvda suzadi va cho\'kmaydi?',
    options: [
      { id: '9a', text: 'Yog\'och qayiqcha', emoji: '⛵', isCorrect: true },
      { id: '9b', text: 'Og\'ir temir tosh', emoji: '🪨', isCorrect: false },
      { id: '9c', text: 'Qog\'oz parcha', emoji: '📄', isCorrect: false }
    ],
    explanation: 'Yog\'och qayiq suv yuzasida yengil suzib yuradi!'
  },
  {
    id: 'sq-10',
    category: 'nutq',
    categoryLabel: 'Odobnoma',
    question: 'Ertalab uyg\'onganda ota-onaga va ustozlarga qanday salom beriladi?',
    imageEmoji: '🤝',
    audioPrompt: 'Ertalab uyg\'onganda ota-onaga va ustozlarga nima deb salom beriladi?',
    options: [
      { id: '10a', text: '"Assalomu alaykum, xayrli tong!"', emoji: '😊', isCorrect: true },
      { id: '10b', text: '"Xayrli tun!"', emoji: '😴', isCorrect: false },
      { id: '10c', text: 'Hech narsa demaslik', emoji: '🤐', isCorrect: false }
    ],
    explanation: 'Chiroyli salom berish va yaxshi tilak bildirish — eng yaxshi odobdir!'
  }
];
