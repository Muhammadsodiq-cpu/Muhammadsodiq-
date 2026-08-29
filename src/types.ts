export type GameTab = 
  | 'home'
  | 'alphabet' 
  | 'math' 
  | 'shapes-colors' 
  | 'logic-memory' 
  | 'school-test' 
  | 'drawing' 
  | 'riddles-tales'
  | 'bolatube'
  | 'parent-corner';

export interface BolaTubeVideo {
  id: string;
  youtubeId: string;
  title: string;
  titleRu?: string;
  titleEn?: string;
  channel: string;
  channelUrl: string;
  category: 'bek-va-lola' | 'songs' | 'learning' | 'cartoons' | 'manners';
  categoryLabelUz: string;
  categoryLabelRu: string;
  categoryLabelEn: string;
  duration: string;
  age: string;
  starsReward: number;
  descriptionUz: string;
  descriptionRu: string;
  descriptionEn: string;
  lessonUz: string;
  lessonRu: string;
  lessonEn: string;
  emoji: string;
  tags: string[];
  quiz?: {
    questionUz: string;
    questionRu: string;
    questionEn: string;
    optionsUz: string[];
    optionsRu: string[];
    optionsEn: string[];
    correctIndex: number;
  };
}

export interface ChildProfile {
  name: string;
  avatar: string;
  age: number;
  stars: number;
  completedGamesCount: number;
  badges: string[];
  testScores: {
    date: string;
    score: number;
    total: number;
    category: string;
    certificateId?: string;
  }[];
  streakDays: number;
  lastPlayedDate: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  unlockedAt?: string;
}

export interface LetterItem {
  id: string;
  upper: string;
  lower: string;
  sound: string; // Phonetic pronunciation text
  word: string;
  translation: string;
  emoji: string;
  color: string;
  strokes: string[]; // Tracing hint descriptions
  audioText: string;
}

export interface MathChallenge {
  id: string;
  type: 'count' | 'addition' | 'subtraction' | 'compare' | 'sequence';
  question: string;
  items?: { icon: string; count: number; color?: string }[];
  num1?: number;
  num2?: number;
  operator?: '+' | '-' | '>' | '<' | '=';
  options: (number | string)[];
  correctAnswer: number | string;
  hint: string;
}

export interface ShapeItem {
  id: string;
  name: string;
  shapeKey: 'circle' | 'square' | 'triangle' | 'star' | 'rectangle' | 'oval' | 'heart' | 'diamond';
  color: string;
  emoji: string;
  description: string;
}

export interface ColorItem {
  id: string;
  name: string;
  hex: string;
  twBg: string;
  twText: string;
  examples: { name: string; emoji: string }[];
}

export interface LogicChallenge {
  id: string;
  type: 'odd-one-out' | 'food-match' | 'home-match' | 'shadow-match' | 'pattern';
  title: string;
  prompt: string;
  options: {
    id: string;
    label: string;
    emoji: string;
    isCorrect: boolean;
    reason: string;
  }[];
}

export interface QuizQuestion {
  id: string;
  category: 'diqqat' | 'nutq' | 'mantiq' | 'atrof-muhit' | 'hisob';
  categoryLabel: string;
  question: string;
  imageEmoji?: string;
  audioPrompt: string;
  options: {
    id: string;
    text: string;
    emoji?: string;
    isCorrect: boolean;
  }[];
  explanation: string;
}

export interface RiddleItem {
  id: string;
  riddle: string;
  answer: string;
  emoji: string;
  hint: string;
  funFact: string;
}

export interface TaleItem {
  id: string;
  title: string;
  icon: string;
  coverColor: string;
  summary: string;
  pages: {
    text: string;
    emojiScene: string;
    lesson: string;
  }[];
}
