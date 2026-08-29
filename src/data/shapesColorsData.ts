import { ShapeItem, ColorItem } from '../types';

export const SHAPES_DATA: ShapeItem[] = [
  {
    id: 'shape-circle',
    name: 'Doira (Aylana)',
    shapeKey: 'circle',
    color: 'bg-rose-500',
    emoji: '🔴',
    description: 'Doira to\'p kabi yum-dumaloq, uning burchaklari bo\'lmaydi.'
  },
  {
    id: 'shape-square',
    name: 'Kvadrat',
    shapeKey: 'square',
    color: 'bg-blue-500',
    emoji: '🟦',
    description: 'Kvadratning 4 ta teng tomoni va 4 ta to\'g\'ri burchagi bor.'
  },
  {
    id: 'shape-triangle',
    name: 'Uchburchak',
    shapeKey: 'triangle',
    color: 'bg-amber-500',
    emoji: '🔺',
    description: 'Uchburchakning 3 ta tomoni va 3 ta o\'tkir uchi bor.'
  },
  {
    id: 'shape-star',
    name: 'Yulduzcha',
    shapeKey: 'star',
    color: 'bg-yellow-400',
    emoji: '⭐',
    description: 'Osmondagi yorug\' yulduzcha kabi 5 ta nuri bor.'
  },
  {
    id: 'shape-rectangle',
    name: 'To\'rtburchak',
    shapeKey: 'rectangle',
    color: 'bg-emerald-500',
    emoji: '🟩',
    description: 'Kitob va eshik kabi: qarama-qarshi tomonlari o\'zaro teng.'
  },
  {
    id: 'shape-oval',
    name: 'Oval',
    shapeKey: 'oval',
    color: 'bg-purple-500',
    emoji: '🥚',
    description: 'Tuxum kabi cho\'ziqroq aylana shakl.'
  },
  {
    id: 'shape-heart',
    name: 'Yurakcha',
    shapeKey: 'heart',
    color: 'bg-pink-500',
    emoji: '💖',
    description: 'Mehr va yaxshilik timsoli bo\'lgan yoqimli shakl.'
  },
  {
    id: 'shape-diamond',
    name: 'Romb',
    shapeKey: 'diamond',
    color: 'bg-cyan-500',
    emoji: '🔶',
    description: 'Uchib yuruvchi varrakka o\'xshash qiya kvadrat.'
  }
];

export const COLORS_DATA: ColorItem[] = [
  {
    id: 'col-red',
    name: 'Qizil',
    hex: '#ef4444',
    twBg: 'bg-red-500',
    twText: 'text-red-500',
    examples: [
      { name: 'Olma', emoji: '🍎' },
      { name: 'Pomidor', emoji: '🍅' },
      { name: 'Qulupnay', emoji: '🍓' }
    ]
  },
  {
    id: 'col-blue',
    name: 'Ko\'k',
    hex: '#3b82f6',
    twBg: 'bg-blue-500',
    twText: 'text-blue-500',
    examples: [
      { name: 'Osmon', emoji: '🌌' },
      { name: 'Dengiz', emoji: '🌊' },
      { name: 'Kitobcha', emoji: '📘' }
    ]
  },
  {
    id: 'col-green',
    name: 'Yashil',
    hex: '#22c55e',
    twBg: 'bg-emerald-500',
    twText: 'text-emerald-500',
    examples: [
      { name: 'Yaproq', emoji: '🍃' },
      { name: 'Bodring', emoji: '🥒' },
      { name: 'Daraxt', emoji: '🌲' }
    ]
  },
  {
    id: 'col-yellow',
    name: 'Sariq',
    hex: '#eab308',
    twBg: 'bg-amber-400',
    twText: 'text-amber-500',
    examples: [
      { name: 'Quyosh', emoji: '☀️' },
      { name: 'Banan', emoji: '🍌' },
      { name: 'Jo\'ja', emoji: '🐥' }
    ]
  },
  {
    id: 'col-orange',
    name: 'To\'q sariq',
    hex: '#f97316',
    twBg: 'bg-orange-500',
    twText: 'text-orange-500',
    examples: [
      { name: 'Apelsin', emoji: '🍊' },
      { name: 'Sabzi', emoji: '🥕' },
      { name: 'Tulki', emoji: '🦊' }
    ]
  },
  {
    id: 'col-purple',
    name: 'Binafsha',
    hex: '#a855f7',
    twBg: 'bg-purple-500',
    twText: 'text-purple-500',
    examples: [
      { name: 'Uzum', emoji: '🍇' },
      { name: 'Baqilajon', emoji: '🍆' },
      { name: 'Gul', emoji: '🪻' }
    ]
  }
];

export const PATTERN_CHALLENGES = [
  {
    id: 'pat-1',
    sequence: ['🔴', '🟦', '🔴', '🟦', '❓'],
    options: ['🔴', '🟦', '🔺', '⭐'],
    correct: '🔴',
    hint: 'Bir qizil doira, bir ko\'k kvadrat. Navbat qizil doiraga!'
  },
  {
    id: 'pat-2',
    sequence: ['⭐', '⭐', '🌙', '⭐', '⭐', '❓'],
    options: ['🌙', '⭐', '☀️', '☁️'],
    correct: '🌙',
    hint: 'Ikkita yulduz, bitta oy, ikkita yulduz... keyin oy keladi!'
  },
  {
    id: 'pat-3',
    sequence: ['🍎', '🍌', '🍎', '🍌', '❓'],
    options: ['🍎', '🍌', '🍇', '🍉'],
    correct: '🍎',
    hint: 'Olma, banan, olma, banan... keyin yana olma keladi!'
  },
  {
    id: 'pat-4',
    sequence: ['🔺', '🔺', '🟩', '🔺', '🔺', '❓'],
    options: ['🟩', '🔺', '🔴', '⭐'],
    correct: '🟩',
    hint: 'Ikkita uchburchakdan so\'ng bitta yashil to\'rtburchak keladi!'
  }
];
