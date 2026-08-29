import { ChildProfile, Badge } from '../types';

const STORAGE_KEY = 'najot_games_profile_v1';

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'badge_first_star',
    title: 'Ilk Qadam',
    description: 'Birinchi o\'yinda g\'alaba qozondi va yulduz oldi!',
    icon: '🌟',
    category: 'Boshlang\'ich',
  },
  {
    id: 'badge_alphabet_master',
    title: 'Alifbo Bilimdoni',
    description: 'Barcha harflarni o\'rganib chiqdi va alifbo testini yechdi!',
    icon: '🔤',
    category: 'Alifbo',
  },
  {
    id: 'badge_math_genius',
    title: 'Kichik Matematik',
    description: '10 ta hisob-kitob topshirig\'ini to\'g\'ri bajardi!',
    icon: '🔢',
    category: 'Matematika',
  },
  {
    id: 'badge_shapes_artist',
    title: 'Ranglar Ustasi',
    description: 'Barcha shakllar va ranglarni to\'g\'ri moslashtirdi!',
    icon: '🎨',
    category: 'Ijod',
  },
  {
    id: 'badge_memory_champion',
    title: 'O\'tkir Xotira',
    description: 'Xotira kartalarini xatosiz topdi!',
    icon: '🧠',
    category: 'Mantiq',
  },
  {
    id: 'badge_school_ready',
    title: 'Maktabga Tayyorman!',
    description: 'Maktabga tayyorgarlik testini muvaffaqiyatli topshirdi!',
    icon: '🎓',
    category: 'Maktab',
  },
  {
    id: 'badge_artist_kid',
    title: 'Sehrli Rassom',
    description: 'Rasm chizish studiyasida ajoyib ijod qildi!',
    icon: '🖌️',
    category: 'Rasmxona',
  },
  {
    id: 'badge_bolatube_fan',
    title: 'Bek va Lola Do\'sti',
    description: 'BolaTube multfilmlarini tomosha qilib, ibratli savollarga to\'g\'ri javob berdi!',
    icon: '📺',
    category: 'BolaTube',
  }
];

const DEFAULT_PROFILE: ChildProfile = {
  name: 'Azizbek',
  avatar: '🦁',
  age: 6,
  stars: 15,
  completedGamesCount: 3,
  badges: ['badge_first_star'],
  testScores: [
    {
      date: new Date().toLocaleDateString('uz-UZ'),
      score: 8,
      total: 10,
      category: 'Maktabga Tayyorgarlik Sinovi',
      certificateId: 'NG-2026-001'
    }
  ],
  streakDays: 1,
  lastPlayedDate: new Date().toISOString().split('T')[0]
};

export function loadProfile(): ChildProfile {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return DEFAULT_PROFILE;
    return JSON.parse(data);
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile: ChildProfile): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // ignore
  }
}

export function addStars(count: number): ChildProfile {
  const profile = loadProfile();
  profile.stars += count;
  profile.completedGamesCount += 1;
  
  // Streak calculation
  const today = new Date().toISOString().split('T')[0];
  if (profile.lastPlayedDate !== today) {
    profile.streakDays += 1;
    profile.lastPlayedDate = today;
  }

  saveProfile(profile);
  return profile;
}

export function unlockBadge(badgeId: string): { profile: ChildProfile; isNew: boolean } {
  const profile = loadProfile();
  if (!profile.badges.includes(badgeId)) {
    profile.badges.push(badgeId);
    profile.stars += 10; // Bonus stars for badge!
    saveProfile(profile);
    return { profile, isNew: true };
  }
  return { profile, isNew: false };
}
