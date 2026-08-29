import { LogicChallenge } from '../types';

export const MEMORY_CARD_SETS = {
  animals: [
    { id: '1', name: 'Sher', emoji: '🦁' },
    { id: '2', name: 'Fil', emoji: '🐘' },
    { id: '3', name: 'Quyon', emoji: '🐰' },
    { id: '4', name: 'Panda', emoji: '🐼' },
    { id: '5', name: 'Ayiq', emoji: '🐻' },
    { id: '6', name: 'Tulki', emoji: '🦊' }
  ],
  fruits: [
    { id: '7', name: 'Olma', emoji: '🍎' },
    { id: '8', name: 'Banan', emoji: '🍌' },
    { id: '9', name: 'Uzum', emoji: '🍇' },
    { id: '10', name: 'Qulupnay', emoji: '🍓' },
    { id: '11', name: 'Tarvuz', emoji: '🍉' },
    { id: '12', name: 'Shaftoli', emoji: '🍑' }
  ],
  school: [
    { id: '13', name: 'Kitob', emoji: '📚' },
    { id: '14', name: 'Qalam', emoji: '✏️' },
    { id: '15', name: 'Ryukzak', emoji: '🎒' },
    { id: '16', name: 'Bo\'yoq', emoji: '🎨' },
    { id: '17', name: 'Qaychi', emoji: '✂️' },
    { id: '18', name: 'Qo\'ng\'iroq', emoji: '🔔' }
  ]
};

export const LOGIC_CHALLENGES: LogicChallenge[] = [
  {
    id: 'odd-1',
    type: 'odd-one-out',
    title: 'Ortiqchasini toping',
    prompt: 'Ushbu rasmlardan qaysi biri qolganlariga o\'xshamaydi (ortiqcha)?',
    options: [
      { id: 'o1', label: 'Olma', emoji: '🍎', isCorrect: false, reason: 'Olma — meva' },
      { id: 'o2', label: 'Banan', emoji: '🍌', isCorrect: false, reason: 'Banan — meva' },
      { id: 'o3', label: 'Avtomobil', emoji: '🚗', isCorrect: true, reason: 'Avtomobil — transport vositasi, meva emas!' },
      { id: 'o4', label: 'Nok', emoji: '🍐', isCorrect: false, reason: 'Nok — meva' }
    ]
  },
  {
    id: 'odd-2',
    type: 'odd-one-out',
    title: 'Ortiqchasini toping',
    prompt: 'Qaysi biri hayvon emas?',
    options: [
      { id: 'o5', label: 'Mushukcha', emoji: '🐱', isCorrect: false, reason: 'Mushuk — uy hayvoni' },
      { id: 'o6', label: 'Vertolyot', emoji: '🚁', isCorrect: true, reason: 'Vertolyot — uchish apparati, tirik jon emas!' },
      { id: 'o7', label: 'Kuchukcha', emoji: '🐶', isCorrect: false, reason: 'Kuchuk — uy hayvoni' },
      { id: 'o8', label: 'Quyoncha', emoji: '🐰', isCorrect: false, reason: 'Quyon — jonivor' }
    ]
  },
  {
    id: 'food-1',
    type: 'food-match',
    title: 'Kim nima yeydi?',
    prompt: 'Quyoncha qaysi yegulikni eng ko\'p yaxshi ko\'radi? 🐰',
    options: [
      { id: 'f1', label: 'Sabzi', emoji: '🥕', isCorrect: true, reason: 'Quyonlar shirintomoq, sabzini juda yaxshi ko\'radi!' },
      { id: 'f2', label: 'Baliq', emoji: '🐟', isCorrect: false, reason: 'Baliqni mushuklar yeydi.' },
      { id: 'f3', label: 'Go\'sht', emoji: '🥩', isCorrect: false, reason: 'Go\'shtni sher yoki bo\'ri yeydi.' },
      { id: 'f4', label: 'Asal', emoji: '🍯', isCorrect: false, reason: 'Asalni ayiqvoy yaxshi ko\'radi.' }
    ]
  },
  {
    id: 'food-2',
    type: 'food-match',
    title: 'Kim nima yeydi?',
    prompt: 'Ayiqvoy qaysi shirinlikni juda yoqtiradi? 🐻',
    options: [
      { id: 'f5', label: 'Sabzi', emoji: '🥕', isCorrect: false, reason: 'Sabzini quyoncha yeydi.' },
      { id: 'f6', label: 'Shirin asal', emoji: '🍯', isCorrect: true, reason: 'To\'g\'ri! Ayiqvoy xushbo\'y asalni juda yoqtiradi!' },
      { id: 'f7', label: 'Pichoq', emoji: '🔪', isCorrect: false, reason: 'Bu ovqat emas!' },
      { id: 'f8', label: 'Maysa', emoji: '🌱', isCorrect: false, reason: 'Maysani qo\'zichoqlar yeydi.' }
    ]
  },
  {
    id: 'home-1',
    type: 'home-match',
    title: 'Kim qayerda yashaydi?',
    prompt: 'Baliqcha qayerda yashaydi va suzadi? 🐟',
    options: [
      { id: 'h1', label: 'Daraxtda', emoji: '🌳', isCorrect: false, reason: 'Daraxtda qushlar in quradi.' },
      { id: 'h2', label: 'Suvda / Akvariumda', emoji: '🌊', isCorrect: true, reason: 'Ajoyib! Baliqlar faqat toza suvda yashaydi.' },
      { id: 'h3', label: 'Osmonda', emoji: '☁️', isCorrect: false, reason: 'Osmonda samolyotlar va qushlar uchadi.' },
      { id: 'h4', label: 'Uy tomida', emoji: '🏠', isCorrect: false, reason: 'Uy tomida qarg\'alar qo\'nadi.' }
    ]
  },
  {
    id: 'home-2',
    type: 'home-match',
    title: 'Kim qayerda yashaydi?',
    prompt: 'Qushcha o\'ziga qayerda uycha (in) quradi? 🐦',
    options: [
      { id: 'h5', label: 'Daraxt shoxida', emoji: '🌳', isCorrect: true, reason: 'Qushlar daraxt shoxlariga uycha qurib, bolalarini boqadi!' },
      { id: 'h6', label: 'Dengiz tubida', emoji: '🌊', isCorrect: false, reason: 'Dengiz tubida baliqlar yashaydi.' },
      { id: 'h7', label: 'Muzlatgichda', emoji: '🧊', isCorrect: false, reason: 'Muzlatgichda oziq-ovqat saqlanadi.' },
      { id: 'h8', label: 'Garajda', emoji: '🚗', isCorrect: false, reason: 'Garajda mashina turadi.' }
    ]
  }
];
