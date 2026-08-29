import { MathChallenge } from '../types';

export const MATH_CHALLENGES: MathChallenge[] = [
  {
    id: 'cnt-1',
    type: 'count',
    question: 'Qizil olmalarni sanang. Savatchada nechta olma bor?',
    items: [{ icon: '🍎', count: 3 }],
    options: [2, 3, 4, 5],
    correctAnswer: 3,
    hint: 'Bir, ikki, uch! Savatda 3 ta olma bor.'
  },
  {
    id: 'cnt-2',
    type: 'count',
    question: 'Dengizda nechta quvnoq baliqcha suzib yuribdi?',
    items: [{ icon: '🐠', count: 5 }],
    options: [3, 4, 5, 6],
    correctAnswer: 5,
    hint: 'Har bir baliqchani bittalab sanang: 1, 2, 3, 4, 5!'
  },
  {
    id: 'cnt-3',
    type: 'count',
    question: 'Osmonda nechta yorqin yulduzcha porlamoqda?',
    items: [{ icon: '⭐', count: 7 }],
    options: [5, 6, 7, 8],
    correctAnswer: 7,
    hint: 'Yulduzchalarni sanab chiqing: 1 dan 7 gacha!'
  },
  {
    id: 'add-1',
    type: 'addition',
    question: '2 ta kapalakka yana 1 ta kapalak qo\'shilsa, jami nechta bo\'ladi?',
    num1: 2,
    num2: 1,
    operator: '+',
    items: [{ icon: '🦋', count: 2 }, { icon: '🦋', count: 1 }],
    options: [2, 3, 4, 5],
    correctAnswer: 3,
    hint: '2 + 1 = 3 ta kapalak!'
  },
  {
    id: 'add-2',
    type: 'addition',
    question: 'Quyonchada 3 ta sabzi bor edi, unga yana 2 ta sabzi berishdi. Jami nechta sabzi bo\'ldi?',
    num1: 3,
    num2: 2,
    operator: '+',
    items: [{ icon: '🥕', count: 3 }, { icon: '🥕', count: 2 }],
    options: [4, 5, 6, 7],
    correctAnswer: 5,
    hint: '3 ga 2 ni qo\'shamiz: 3 + 2 = 5!'
  },
  {
    id: 'add-3',
    type: 'addition',
    question: '4 ta sharga yana 2 ta shar qo\'shilsa, nechta bo\'ladi?',
    num1: 4,
    num2: 2,
    operator: '+',
    items: [{ icon: '🎈', count: 4 }, { icon: '🎈', count: 2 }],
    options: [5, 6, 7, 8],
    correctAnswer: 6,
    hint: '4 + 2 = 6 ta shar!'
  },
  {
    id: 'sub-1',
    type: 'subtraction',
    question: 'Daraxtda 4 ta qushcha bor edi, 1 tasi uchib ketdi. Nechta qushcha qoldi?',
    num1: 4,
    num2: 1,
    operator: '-',
    items: [{ icon: '🐦', count: 3 }],
    options: [2, 3, 4, 5],
    correctAnswer: 3,
    hint: '4 dan 1 ni ayiramiz: 4 - 1 = 3!'
  },
  {
    id: 'sub-2',
    type: 'subtraction',
    question: 'Stolda 5 ta muzqaymoq bor edi, 2 tasi yeb qo\'yildi. Nechta muzqaymoq qoldi?',
    num1: 5,
    num2: 2,
    operator: '-',
    items: [{ icon: '🍦', count: 3 }],
    options: [1, 2, 3, 4],
    correctAnswer: 3,
    hint: '5 dan 2 ni ayirsak 3 qoladi!'
  },
  {
    id: 'comp-1',
    type: 'compare',
    question: 'Qaysi tomonda narsalar ko\'proq? (4 ta toshbaqa yoki 2 ta quyon)',
    num1: 4,
    num2: 2,
    items: [{ icon: '🐢', count: 4 }, { icon: '🐰', count: 2 }],
    options: ['4 > 2 (Ko\'p)', '4 < 2 (Kam)', '4 = 2 (Teng)'],
    correctAnswer: '4 > 2 (Ko\'p)',
    hint: '4 soni 2 dan katta, demak 4 > 2!'
  },
  {
    id: 'comp-2',
    type: 'compare',
    question: '3 ta olma va 3 ta apelsin. Qaysi biri ko\'p?',
    num1: 3,
    num2: 3,
    items: [{ icon: '🍎', count: 3 }, { icon: '🍊', count: 3 }],
    options: ['3 > 3', '3 < 3', '3 = 3 (Teng)'],
    correctAnswer: '3 = 3 (Teng)',
    hint: 'Ikkala tomonda ham 3 tadan meva bor, demak ular teng!'
  },
  {
    id: 'seq-1',
    type: 'sequence',
    question: 'Raqamlar poyezdida tushib qolgan vagon raqamini toping: 1, 2, ?, 4, 5',
    options: [2, 3, 6, 7],
    correctAnswer: 3,
    hint: '1, 2 dan keyin 3 keladi!'
  },
  {
    id: 'seq-2',
    type: 'sequence',
    question: 'Ketma-ketlikni davom ettiring: 4, 5, 6, ?, 8',
    options: [6, 7, 9, 10],
    correctAnswer: 7,
    hint: '6 dan keyin 7 soni keladi!'
  },
  {
    id: 'seq-3',
    type: 'sequence',
    question: 'Katta qadam: 2, 4, 6, ? (Juftsanoq)',
    options: [7, 8, 9, 10],
    correctAnswer: 8,
    hint: 'Ikkitalab sanasak: 2, 4, 6, 8!'
  }
];
