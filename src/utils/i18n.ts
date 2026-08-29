export type Language = 'uz' | 'ru' | 'en';
export type ThemeMode = 'light' | 'dark';

const LANG_STORAGE_KEY = 'najot_games_lang_v1';
const THEME_STORAGE_KEY = 'najot_games_theme_v1';

export function getStoredLanguage(): Language {
  try {
    const lang = localStorage.getItem(LANG_STORAGE_KEY);
    if (lang === 'ru' || lang === 'en' || lang === 'uz') {
      return lang;
    }
  } catch {
    // fallback
  }
  return 'uz';
}

export function setStoredLanguage(lang: Language): void {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // ignore
  }
}

export function getStoredTheme(): ThemeMode {
  try {
    const theme = localStorage.getItem(THEME_STORAGE_KEY);
    if (theme === 'dark' || theme === 'light') {
      return theme;
    }
  } catch {
    // fallback
  }
  return 'light';
}

export function setStoredTheme(theme: ThemeMode): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // ignore
  }
}

export const TRANSLATIONS = {
  uz: {
    // Brand & Header
    brandName: 'Najot Games',
    brandTagline: '4-7 yosh',
    brandSubtitle: 'Quvnoq bilimlar va o\'yinlar olami',
    streak: 'kun',
    streakTooltip: 'Ketma-ket kunlik o\'yinlar seriyasi',
    starsTooltip: 'Yig\'ilgan oltin yulduzlar',
    profileTooltip: 'Profil va avatarni o\'zgartirish',
    soundOn: 'Ovozni yoqish',
    soundOff: 'Ovozni o\'chirish',
    voiceOn: 'Ovozli yordamchi (faol)',
    voiceOff: 'Ovozli o\'qishni yoqish',
    parentsCorner: 'Ota-onalar',
    settings: 'Sozlamalar',
    settingsTooltip: 'Ilova sozlamalari, til va fonni o\'zgartirish',
    yearsOld: 'yosh',
    edit: 'Tahrirlash',
    save: 'Saqlash',
    enterName: 'Ismingizni kiriting:',
    yourAge: 'Yoshingiz:',
    chooseHero: 'Qahramonni tanlang:',
    childProfile: 'Bolajon Profili',

    // Nav Tabs
    tabHome: 'Asosiy',
    tabAlphabet: 'Alifbe',
    tabAlphabetSub: 'Harflar va Tovushlar',
    tabMath: 'Matematika',
    tabMathSub: '10 gacha sanash va hisob',
    tabShapes: 'Ranglar & Shakllar',
    tabShapesSub: 'Dunyoni ranglarga bo\'yang',
    tabLogic: 'Mantiq & Xotira',
    tabLogicSub: 'Juftliklar va topqirlik',
    tabSchoolTest: 'Maktab Testi',
    tabSchoolTestSub: 'Haftalik test va diplom',
    tabDrawing: 'Rasmxona',
    tabDrawingSub: 'Bo\'yash va ijod',
    tabRiddles: 'Ertak & Topishmoq',
    tabRiddlesSub: 'Ibratli hikoyalar',
    tabBolaTube: 'BolaTube',
    tabBolaTubeSub: 'Bek va Lola multfilmlari',

    // BolaTube
    bolaTubeTitle: 'BolaTube — Bolalar Video Olami',
    bolaTubeSub: 'Bek va Lola multfilmlari, quvnoq qo\'shiqlar va foydali darslar',
    channelBekVaLola: 'Bek va Lola Rasmiy Kanali',
    channelSubscribeNotice: 'Barcha qismlarni YouTube-da tomosha qiling',
    watchNow: 'Tomosha qilish',
    watchAndEarnStars: 'Ko\'rib, savolga javob bering va +3 yulduz oling! ⭐',
    moralLesson: 'Ibratli Xulosa va Odob sabog\'i:',
    miniQuizTitle: 'Multfilm bo\'yicha tezkor savol:',
    searchVideoPlaceholder: 'Multfilm yoki mavzuni izlash...',
    noVideosFound: 'Hech qanday video topilmadi',
    allEpisodes: 'Barcha qismlar',
    safeModeBadge: '100% Xavfsiz Bolalar Kontenti',
    backToNajotGames: 'Najot Games\'ga qaytish',
    openBekvaLolaYoutube: '@BekvaLola YouTube',
    watchAllOnYoutube: 'YouTube-da barcha qismlarni boshidan ko\'rish',
    startFromBeginning: 'Boshidan boshlash (1-qism)',

    // Home Dashboard
    heroGreeting: 'Assalomu alaykum',
    heroTitle: 'Bugun nima\no\'rganamiz?',
    heroSubtitle: 'Maktabga tayyorgarlik endi juda qiziqarli! O\'yna va bilim ol.',
    startBtn: 'Boshlash! 🚀',
    schoolTestBtn: 'Maktab Sinovi',
    interactiveTask: 'Interaktiv mashg\'ulot',
    play: 'O\'ynash 🎮',
    weeklyTestTitle: 'Haftalik Test',
    weeklyTest1: 'Maktabga Tayyorgarlik Sinovi',
    weeklyTest1Questions: '10 ta savol',
    badgeNew: 'YANGI',
    weeklyTest2: 'Mantiqiy Jumboqlar',
    weeklyTest2Questions: '8 ta savol',
    completedRate: '85% bajarildi',
    weeklyTest3: 'Alifbo va So\'z Boyligi',
    weeklyTest3Questions: '12 ta harf',
    excellentResult: 'A\'lo natija',
    startQuizNow: 'Sinovni Boshlash',
    recentAchievement: 'Oxirgi Yutuq',
    smartKid: 'Bilimdon Bolajon',
    starsCollected: 'ta oltin yulduz to\'plandi',
    medals: 'Medallar',
    unlocked: 'ochildi',

    // Settings Modal
    settingsTitle: 'Ilova Sozlamalari',
    settingsDesc: 'Til, ko\'rinish va ovoz parametrlarini o\'zingizga moslang',
    languageSection: 'Ilova Tili (Language)',
    themeSection: 'Orqa Fon va Mavzu',
    themeLight: 'Yorug\' rejim (Oq fon)',
    themeLightDesc: 'Kunduzgi yorug\' va toza dizayn',
    themeDark: 'Tungi rejim (Qora fon)',
    themeDarkDesc: 'Ko\'zni toliqtirmaydigan qulay fon',
    audioSection: 'Ovoz va O\'qish',
    soundEffects: 'Ovoz effektlari (Qarsaklar, chimes)',
    voiceAssistant: 'Ovozli yordamchi (Matnlarni o\'qib berish)',
    testVoiceBtn: 'Ovozni sinab ko\'rish 📢',
    testVoiceSample: 'Salom bolajon! Najot Games bilan birga o\'rganamiz!',
    resetSection: 'Natijalarni qayta o\'rnatish',
    resetDesc: 'Barcha yulduzlar va yutuqlarni boshidan boshlash',
    resetBtn: 'Boshlang\'ich holatga qaytarish',
    resetConfirm: 'Haqiqatan ham barcha yulduzlar va medallarni qaytadan boshlamoqchimisiz?',
    close: 'Yopish',
    savedNotification: 'Sozlamalar saqlandi!',

    // Common Game UI
    correct: 'To\'g\'ri! Barakalla!',
    tryAgain: 'Qayta urinib ko\'ring!',
    checkAnswer: 'Tekshirish',
    nextQuestion: 'Keyingisi ➔',
    finish: 'Tugatish 🏆',
    score: 'Natija',
    starsWon: 'Yulduzlar',
    listenSound: 'Tovushni eshitish 🔊',
    practiceTrace: 'Harfni yozish mashqi',
    clear: 'Tozalash',
    undo: 'Orqaga',
    download: 'Yuklab olish',
    printCertificate: 'Chop etish',
    backToHome: 'Asosiy sahifa',
    restart: 'Qaytadan',

    // Reward Modal
    congrats: 'Tabriklaymiz, Bolajon!',
    greatJob: 'Topshiriqni a\'lo bajardingiz!',
    continueBtn: 'Davom etish ⭐',

    // Footer
    footerPlatform: 'Maktabga tayyorgarlik ta\'limiy platformasi',
    footerRights: 'O\'zbekiston bolalari uchun mehr bilan tayyorlandi',
  },

  ru: {
    // Brand & Header
    brandName: 'Najot Games',
    brandTagline: '4-7 лет',
    brandSubtitle: 'Мир весёлых знаний и игр',
    streak: 'дн.',
    streakTooltip: 'Серия дней ежедневных занятий',
    starsTooltip: 'Собранные золотые звёзды',
    profileTooltip: 'Изменить профиль и аватар',
    soundOn: 'Включить звук',
    soundOff: 'Выключить звук',
    voiceOn: 'Голосовой помощник (включён)',
    voiceOff: 'Включить озвучивание',
    parentsCorner: 'Родителям',
    settings: 'Настройки',
    settingsTooltip: 'Настройки приложения, язык и фон',
    yearsOld: 'лет',
    edit: 'Изменить',
    save: 'Сохранить',
    enterName: 'Введите имя:',
    yourAge: 'Ваш возраст:',
    chooseHero: 'Выберите героя:',
    childProfile: 'Профиль ребёнка',

    // Nav Tabs
    tabHome: 'Главная',
    tabAlphabet: 'Азбука',
    tabAlphabetSub: 'Буквы и звуки',
    tabMath: 'Математика',
    tabMathSub: 'Счёт до 10 и примеры',
    tabShapes: 'Цвета и Формы',
    tabShapesSub: 'Раскрась мир вокруг',
    tabLogic: 'Логика и Память',
    tabLogicSub: 'Пары и сообразительность',
    tabSchoolTest: 'Тест к школе',
    tabSchoolTestSub: 'Еженедельный тест и диплом',
    tabDrawing: 'Рисование',
    tabDrawingSub: 'Раскраски и творчество',
    tabRiddles: 'Сказки и Загадки',
    tabRiddlesSub: 'Поучительные истории',
    tabBolaTube: 'БолаTube',
    tabBolaTubeSub: 'Мультфильмы Бек и Лола',

    // BolaTube
    bolaTubeTitle: 'БолаTube — Детский Видеозал',
    bolaTubeSub: 'Мультфильмы Бек и Лола, весёлые песенки и уроки доброты',
    channelBekVaLola: 'Официальный канал Бек и Лола',
    channelSubscribeNotice: 'Смотрите все серии на YouTube канале',
    watchNow: 'Смотреть серию',
    watchAndEarnStars: 'Посмотри серию, ответь на вопрос и получи +3 звезды! ⭐',
    moralLesson: 'Главный вывод и поучительный урок:',
    miniQuizTitle: 'Быстрый вопрос по мультику:',
    searchVideoPlaceholder: 'Поиск мультфильма или темы...',
    noVideosFound: 'Видео не найдены',
    allEpisodes: 'Все серии',
    safeModeBadge: '100% Безопасный детский контент',
    backToNajotGames: 'Назад в Najot Games',
    openBekvaLolaYoutube: '@BekvaLola YouTube',
    watchAllOnYoutube: 'Смотреть все серии на YouTube с самого начала',
    startFromBeginning: 'Начать сначала (1-я серия)',

    // Home Dashboard
    heroGreeting: 'Привет',
    heroTitle: 'Что мы выучим\nсегодня?',
    heroSubtitle: 'Подготовка к школе теперь очень интересная! Играй и развивайся.',
    startBtn: 'Начать! 🚀',
    schoolTestBtn: 'Тест к школе',
    interactiveTask: 'Интерактивный урок',
    play: 'Играть 🎮',
    weeklyTestTitle: 'Тест недели',
    weeklyTest1: 'Проверка готовности к школе',
    weeklyTest1Questions: '10 вопросов',
    badgeNew: 'НОВОЕ',
    weeklyTest2: 'Логические головоломки',
    weeklyTest2Questions: '8 вопросов',
    completedRate: '85% пройдено',
    weeklyTest3: 'Словарный запас и буквы',
    weeklyTest3Questions: '12 букв',
    excellentResult: 'Отлично',
    startQuizNow: 'Начать тестирование',
    recentAchievement: 'Последнее достижение',
    smartKid: 'Юный эрудит',
    starsCollected: 'золотых звёзд собрано',
    medals: 'Медали',
    unlocked: 'открыто',

    // Settings Modal
    settingsTitle: 'Настройки Приложения',
    settingsDesc: 'Настройте язык, внешний вид и параметры озвучки',
    languageSection: 'Язык приложения (Language)',
    themeSection: 'Фон и Тема оформления',
    themeLight: 'Светлая тема (Белый фон)',
    themeLightDesc: 'Яркий и чистый дневной дизайн',
    themeDark: 'Тёмная тема (Чёрный фон)',
    themeDarkDesc: 'Комфортный тёмный фон для глаз',
    audioSection: 'Звук и Озвучивание',
    soundEffects: 'Звуковые эффекты (Аплодисменты, клики)',
    voiceAssistant: 'Голосовой помощник (Чтение текстов)',
    testVoiceBtn: 'Проверить голос 📢',
    testVoiceSample: 'Привет, дружок! Давай учиться и играть вместе с Najot Games!',
    resetSection: 'Сбросить прогресс',
    resetDesc: 'Начать сбор звёзд и наград сначала',
    resetBtn: 'Сбросить все достижения',
    resetConfirm: 'Вы уверены, что хотите сбросить все звёзды и медали?',
    close: 'Закрыть',
    savedNotification: 'Настройки сохранены!',

    // Common Game UI
    correct: 'Правильно! Молодец!',
    tryAgain: 'Попробуй ещё раз!',
    checkAnswer: 'Проверить',
    nextQuestion: 'Далее ➔',
    finish: 'Завершить 🏆',
    score: 'Результат',
    starsWon: 'Звёзды',
    listenSound: 'Послушать звук 🔊',
    practiceTrace: 'Практика написания',
    clear: 'Очистить',
    undo: 'Назад',
    download: 'Скачать',
    printCertificate: 'Распечатать',
    backToHome: 'На главную',
    restart: 'Сначала',

    // Reward Modal
    congrats: 'Поздравляем, умница!',
    greatJob: 'Ты отлично справился с заданием!',
    continueBtn: 'Продолжить ⭐',

    // Footer
    footerPlatform: 'Образовательная платформа подготовки к школе',
    footerRights: 'Сделано с любовью для всестороннего развития детей',
  },

  en: {
    // Brand & Header
    brandName: 'Najot Games',
    brandTagline: 'Age 4-7',
    brandSubtitle: 'World of joyful learning & games',
    streak: 'days',
    streakTooltip: 'Consecutive daily learning streak',
    starsTooltip: 'Collected golden stars',
    profileTooltip: 'Change profile & avatar',
    soundOn: 'Enable sound',
    soundOff: 'Mute sound',
    voiceOn: 'Voice Assistant (Active)',
    voiceOff: 'Turn on voice reading',
    parentsCorner: 'Parents',
    settings: 'Settings',
    settingsTooltip: 'App settings, language & theme',
    yearsOld: 'years old',
    edit: 'Edit',
    save: 'Save',
    enterName: 'Enter your name:',
    yourAge: 'Your age:',
    chooseHero: 'Choose a hero:',
    childProfile: 'Child Profile',

    // Nav Tabs
    tabHome: 'Home',
    tabAlphabet: 'Alphabet',
    tabAlphabetSub: 'Letters and Sounds',
    tabMath: 'Math',
    tabMathSub: 'Count to 10 & Arithmetic',
    tabShapes: 'Colors & Shapes',
    tabShapesSub: 'Paint and explore shapes',
    tabLogic: 'Logic & Memory',
    tabLogicSub: 'Pairs and brain puzzles',
    tabSchoolTest: 'School Test',
    tabSchoolTestSub: 'Weekly quiz and certificate',
    tabDrawing: 'Drawing Studio',
    tabDrawingSub: 'Coloring & creativity',
    tabRiddles: 'Tales & Riddles',
    tabRiddlesSub: 'Inspiring stories',
    tabBolaTube: 'BolaTube',
    tabBolaTubeSub: 'Bek & Lola Cartoons',

    // BolaTube
    bolaTubeTitle: 'BolaTube — Safe Kids Video Hub',
    bolaTubeSub: 'Bek & Lola cartoon episodes, nursery songs & moral lessons',
    channelBekVaLola: 'Official Bek & Lola Channel',
    channelSubscribeNotice: 'Watch full episodes on YouTube',
    watchNow: 'Watch Now',
    watchAndEarnStars: 'Watch, answer the quiz and earn +3 stars! ⭐',
    moralLesson: 'Moral Lesson & Takeaway:',
    miniQuizTitle: 'Quick Quiz after Watching:',
    searchVideoPlaceholder: 'Search cartoon or topic...',
    noVideosFound: 'No videos found',
    allEpisodes: 'All Episodes',
    safeModeBadge: '100% Safe Kids Content',
    backToNajotGames: 'Back to Najot Games',
    openBekvaLolaYoutube: '@BekvaLola YouTube',
    watchAllOnYoutube: 'Watch all episodes on YouTube from the beginning',
    startFromBeginning: 'Start from Beginning (Ep. 1)',

    // Home Dashboard
    heroGreeting: 'Welcome',
    heroTitle: 'What are we\nlearning today?',
    heroSubtitle: 'School readiness made fun! Play games, discover letters and earn stars.',
    startBtn: 'Start Now! 🚀',
    schoolTestBtn: 'School Readiness Test',
    interactiveTask: 'Interactive activity',
    play: 'Play 🎮',
    weeklyTestTitle: 'Weekly Quiz',
    weeklyTest1: 'School Readiness Assessment',
    weeklyTest1Questions: '10 questions',
    badgeNew: 'NEW',
    weeklyTest2: 'Logic & Puzzles',
    weeklyTest2Questions: '8 questions',
    completedRate: '85% completed',
    weeklyTest3: 'Alphabet & Vocabulary',
    weeklyTest3Questions: '12 letters',
    excellentResult: 'Excellent',
    startQuizNow: 'Start Test',
    recentAchievement: 'Recent Achievement',
    smartKid: 'Super Star Kid',
    starsCollected: 'golden stars collected',
    medals: 'Medals',
    unlocked: 'unlocked',

    // Settings Modal
    settingsTitle: 'Application Settings',
    settingsDesc: 'Customize language, appearance, and audio narration',
    languageSection: 'App Language (Til / Язык)',
    themeSection: 'Background & Theme Mode',
    themeLight: 'Light Mode (White bg)',
    themeLightDesc: 'Bright and clean daytime layout',
    themeDark: 'Dark Mode (Night bg)',
    themeDarkDesc: 'Gentle on eyes dark starlight theme',
    audioSection: 'Audio & Speech Narration',
    soundEffects: 'Sound Effects (Chimes, applause, pops)',
    voiceAssistant: 'Voice Assistant (Read aloud questions)',
    testVoiceBtn: 'Test Voice 📢',
    testVoiceSample: 'Hello friend! Let\'s learn and play with Najot Games!',
    resetSection: 'Reset Progress',
    resetDesc: 'Restart all stars and badge progress from beginning',
    resetBtn: 'Reset All Data',
    resetConfirm: 'Are you sure you want to reset all stars and medals?',
    close: 'Close',
    savedNotification: 'Settings saved!',

    // Common Game UI
    correct: 'Correct! Well done!',
    tryAgain: 'Try again!',
    checkAnswer: 'Check Answer',
    nextQuestion: 'Next ➔',
    finish: 'Finish 🏆',
    score: 'Score',
    starsWon: 'Stars',
    listenSound: 'Listen to Sound 🔊',
    practiceTrace: 'Letter Tracing Practice',
    clear: 'Clear',
    undo: 'Undo',
    download: 'Download',
    printCertificate: 'Print Certificate',
    backToHome: 'Back to Home',
    restart: 'Restart',

    // Reward Modal
    congrats: 'Congratulations!',
    greatJob: 'You did an outstanding job!',
    continueBtn: 'Continue ⭐',

    // Footer
    footerPlatform: 'Preschool & Kindergarten Learning Platform',
    footerRights: 'Crafted with love for child development & joyful education',
  }
};

export const ALPHABET_RU = [
  { id: 'А', upper: 'А', lower: 'а', sound: 'А', word: 'Арбуз', translation: 'Watermelon', emoji: '🍉', color: 'from-rose-400 to-red-500', audioText: 'Буква А. Арбуз.' },
  { id: 'Б', upper: 'Б', lower: 'б', sound: 'Б', word: 'Бабочка', translation: 'Butterfly', emoji: '🦋', color: 'from-sky-400 to-blue-500', audioText: 'Буква Б. Бабочка.' },
  { id: 'В', upper: 'В', lower: 'в', sound: 'В', word: 'Вертолёт', translation: 'Helicopter', emoji: '🚁', color: 'from-blue-400 to-indigo-500', audioText: 'Буква В. Вертолёт.' },
  { id: 'Г', upper: 'Г', lower: 'г', sound: 'Г', word: 'Гриб', translation: 'Mushroom', emoji: '🍄', color: 'from-emerald-400 to-green-600', audioText: 'Буква Г. Гриб.' },
  { id: 'Д', upper: 'Д', lower: 'д', sound: 'Д', word: 'Дом', translation: 'House', emoji: '🏠', color: 'from-amber-400 to-orange-500', audioText: 'Буква Д. Дом.' },
  { id: 'Е', upper: 'Е', lower: 'е', sound: 'Е', word: 'Енот', translation: 'Raccoon', emoji: '🦝', color: 'from-violet-400 to-purple-500', audioText: 'Буква Е. Енот.' },
  { id: 'Ё', upper: 'Ё', lower: 'ё', sound: 'Ё', word: 'Ёжик', translation: 'Hedgehog', emoji: '🦔', color: 'from-orange-400 to-red-500', audioText: 'Буква Ё. Ёжик.' },
  { id: 'Ж', upper: 'Ж', lower: 'ж', sound: 'Ж', word: 'Жираф', translation: 'Giraffe', emoji: '🦒', color: 'from-yellow-400 to-amber-500', audioText: 'Буква Ж. Жираф.' },
  { id: 'З', upper: 'З', lower: 'з', sound: 'З', word: 'Заяц', translation: 'Hare', emoji: '🐰', color: 'from-pink-400 to-rose-500', audioText: 'Буква З. Заяц.' },
  { id: 'И', upper: 'И', lower: 'и', sound: 'И', word: 'Игрушка', translation: 'Toy', emoji: '🧸', color: 'from-teal-400 to-cyan-500', audioText: 'Буква И. Игрушка.' },
  { id: 'К', upper: 'К', lower: 'к', sound: 'К', word: 'Кот', translation: 'Cat', emoji: '🐱', color: 'from-indigo-400 to-blue-600', audioText: 'Буква К. Кот.' },
  { id: 'Л', upper: 'Л', lower: 'л', sound: 'Л', word: 'Лев', translation: 'Lion', emoji: '🦁', color: 'from-amber-400 to-yellow-600', audioText: 'Буква Л. Лев.' },
  { id: 'М', upper: 'М', lower: 'м', sound: 'М', word: 'Медведь', translation: 'Bear', emoji: '🐻', color: 'from-orange-500 to-amber-700', audioText: 'Буква М. Медведь.' },
  { id: 'Н', upper: 'Н', lower: 'н', sound: 'Н', word: 'Ножницы', translation: 'Scissors', emoji: '✂️', color: 'from-blue-400 to-cyan-600', audioText: 'Буква Н. Ножницы.' },
  { id: 'О', upper: 'О', lower: 'о', sound: 'О', word: 'Обезьяна', translation: 'Monkey', emoji: '🐒', color: 'from-emerald-400 to-teal-600', audioText: 'Буква О. Обезьяна.' },
  { id: 'П', upper: 'П', lower: 'п', sound: 'П', word: 'Птица', translation: 'Bird', emoji: '🐦', color: 'from-sky-400 to-blue-500', audioText: 'Буква П. Птица.' },
  { id: 'Р', upper: 'Р', lower: 'р', sound: 'Р', word: 'Рыба', translation: 'Fish', emoji: '🐟', color: 'from-cyan-400 to-blue-600', audioText: 'Буква Р. Рыба.' },
  { id: 'С', upper: 'С', lower: 'с', sound: 'С', word: 'Солнце', translation: 'Sun', emoji: '☀️', color: 'from-yellow-300 to-amber-500', audioText: 'Буква С. Солнце.' },
  { id: 'Т', upper: 'Т', lower: 'т', sound: 'Т', word: 'Тигр', translation: 'Tiger', emoji: '🐯', color: 'from-orange-400 to-amber-600', audioText: 'Буква Т. Тигр.' },
  { id: 'У', upper: 'У', lower: 'у', sound: 'У', word: 'Утка', translation: 'Duck', emoji: '🦆', color: 'from-green-400 to-emerald-600', audioText: 'Буква У. Утка.' },
  { id: 'Ф', upper: 'Ф', lower: 'ф', sound: 'Ф', word: 'Флаг', translation: 'Flag', emoji: '🚩', color: 'from-red-400 to-rose-600', audioText: 'Буква Ф. Флаг.' },
  { id: 'Х', upper: 'Х', lower: 'х', sound: 'Х', word: 'Хлеб', translation: 'Bread', emoji: '🍞', color: 'from-amber-300 to-yellow-600', audioText: 'Буква Х. Хлеб.' },
  { id: 'Ц', upper: 'Ц', lower: 'ц', sound: 'Ц', word: 'Цветок', translation: 'Flower', emoji: '🌸', color: 'from-pink-400 to-rose-500', audioText: 'Буква Ц. Цветок.' },
  { id: 'Ч', upper: 'Ч', lower: 'ч', sound: 'Ч', word: 'Часы', translation: 'Clock', emoji: '⏰', color: 'from-indigo-400 to-purple-600', audioText: 'Буква Ч. Часы.' },
  { id: 'Ш', upper: 'Ш', lower: 'ш', sound: 'Ш', word: 'Шарик', translation: 'Balloon', emoji: '🎈', color: 'from-red-400 to-pink-500', audioText: 'Буква Ш. Шарик.' },
  { id: 'Щ', upper: 'Щ', lower: 'щ', sound: 'Щ', word: 'Щука', translation: 'Pike', emoji: '🐟', color: 'from-teal-400 to-emerald-600', audioText: 'Буква Щ. Щука.' },
  { id: 'Э', upper: 'Э', lower: 'э', sound: 'Э', word: 'Экскаватор', translation: 'Excavator', emoji: '🚜', color: 'from-yellow-400 to-orange-500', audioText: 'Буква Э. Экскаватор.' },
  { id: 'Ю', upper: 'Ю', lower: 'ю', sound: 'Ю', word: 'Юла', translation: 'Spinning top', emoji: '🪀', color: 'from-purple-400 to-pink-500', audioText: 'Буква Ю. Юла.' },
  { id: 'Я', upper: 'Я', lower: 'я', sound: 'Я', word: 'Яблоко', translation: 'Apple', emoji: '🍎', color: 'from-red-400 to-rose-600', audioText: 'Буква Я. Яблоко.' },
];

export const ALPHABET_EN = [
  { id: 'A', upper: 'A', lower: 'a', sound: 'A', word: 'Apple', translation: 'Olma', emoji: '🍎', color: 'from-rose-400 to-red-500', audioText: 'Letter A. Apple.' },
  { id: 'B', upper: 'B', lower: 'b', sound: 'B', word: 'Ball', translation: 'To\'p', emoji: '⚽', color: 'from-sky-400 to-blue-500', audioText: 'Letter B. Ball.' },
  { id: 'C', upper: 'C', lower: 'c', sound: 'C', word: 'Cat', translation: 'Mushuk', emoji: '🐱', color: 'from-amber-400 to-orange-500', audioText: 'Letter C. Cat.' },
  { id: 'D', upper: 'D', lower: 'd', sound: 'D', word: 'Dog', translation: 'Kuchuk', emoji: '🐶', color: 'from-emerald-400 to-green-600', audioText: 'Letter D. Dog.' },
  { id: 'E', upper: 'E', lower: 'e', sound: 'E', word: 'Elephant', translation: 'Fil', emoji: '🐘', color: 'from-indigo-400 to-violet-500', audioText: 'Letter E. Elephant.' },
  { id: 'F', upper: 'F', lower: 'f', sound: 'F', word: 'Fish', translation: 'Baliq', emoji: '🐟', color: 'from-cyan-400 to-blue-500', audioText: 'Letter F. Fish.' },
  { id: 'G', upper: 'G', lower: 'g', sound: 'G', word: 'Giraffe', translation: 'Jirafa', emoji: '🦒', color: 'from-yellow-400 to-amber-500', audioText: 'Letter G. Giraffe.' },
  { id: 'H', upper: 'H', lower: 'h', sound: 'H', word: 'House', translation: 'Uy', emoji: '🏠', color: 'from-orange-400 to-red-500', audioText: 'Letter H. House.' },
  { id: 'I', upper: 'I', lower: 'i', sound: 'I', word: 'Ice Cream', translation: 'Muzqaymoq', emoji: '🍦', color: 'from-pink-400 to-rose-500', audioText: 'Letter I. Ice Cream.' },
  { id: 'J', upper: 'J', lower: 'j', sound: 'J', word: 'Juice', translation: 'Sharbat', emoji: '🧃', color: 'from-amber-400 to-yellow-500', audioText: 'Letter J. Juice.' },
  { id: 'K', upper: 'K', lower: 'k', sound: 'K', word: 'Kangaroo', translation: 'Kenguru', emoji: '🦘', color: 'from-orange-500 to-amber-600', audioText: 'Letter K. Kangaroo.' },
  { id: 'L', upper: 'L', lower: 'l', sound: 'L', word: 'Lion', translation: 'Sher', emoji: '🦁', color: 'from-yellow-500 to-amber-600', audioText: 'Letter L. Lion.' },
  { id: 'M', upper: 'M', lower: 'm', sound: 'M', word: 'Monkey', translation: 'Maymun', emoji: '🐒', color: 'from-emerald-400 to-teal-500', audioText: 'Letter M. Monkey.' },
  { id: 'N', upper: 'N', lower: 'n', sound: 'N', word: 'Nest', translation: 'Uya', emoji: '🪺', color: 'from-amber-500 to-yellow-600', audioText: 'Letter N. Nest.' },
  { id: 'O', upper: 'O', lower: 'o', sound: 'O', word: 'Owl', translation: 'Boyo\'g\'li', emoji: '🦉', color: 'from-indigo-400 to-purple-500', audioText: 'Letter O. Owl.' },
  { id: 'P', upper: 'P', lower: 'p', sound: 'P', word: 'Panda', translation: 'Panda', emoji: '🐼', color: 'from-slate-400 to-slate-600', audioText: 'Letter P. Panda.' },
  { id: 'Q', upper: 'Q', lower: 'q', sound: 'Q', word: 'Queen', translation: 'Malika', emoji: '👑', color: 'from-yellow-400 to-amber-500', audioText: 'Letter Q. Queen.' },
  { id: 'R', upper: 'R', lower: 'r', sound: 'R', word: 'Rocket', translation: 'Raketa', emoji: '🚀', color: 'from-red-400 to-rose-600', audioText: 'Letter R. Rocket.' },
  { id: 'S', upper: 'S', lower: 's', sound: 'S', word: 'Sun', translation: 'Quyosh', emoji: '☀️', color: 'from-yellow-300 to-amber-500', audioText: 'Letter S. Sun.' },
  { id: 'T', upper: 'T', lower: 't', sound: 'T', word: 'Tiger', translation: 'Yo\'lbars', emoji: '🐯', color: 'from-orange-400 to-amber-600', audioText: 'Letter T. Tiger.' },
  { id: 'U', upper: 'U', lower: 'u', sound: 'U', word: 'Umbrella', translation: 'Soyabon', emoji: '☂️', color: 'from-purple-400 to-pink-500', audioText: 'Letter U. Umbrella.' },
  { id: 'V', upper: 'V', lower: 'v', sound: 'V', word: 'Violin', translation: 'G\'ijjak/Skripka', emoji: '🎻', color: 'from-amber-600 to-orange-700', audioText: 'Letter V. Violin.' },
  { id: 'W', upper: 'W', lower: 'w', sound: 'W', word: 'Watermelon', translation: 'Tarvuz', emoji: '🍉', color: 'from-green-500 to-emerald-600', audioText: 'Letter W. Watermelon.' },
  { id: 'X', upper: 'X', lower: 'x', sound: 'X', word: 'Xylophone', translation: 'Ksilofon', emoji: '🎵', color: 'from-sky-400 to-indigo-500', audioText: 'Letter X. Xylophone.' },
  { id: 'Y', upper: 'Y', lower: 'y', sound: 'Y', word: 'Yacht', translation: 'Kema/Yaxta', emoji: '⛵', color: 'from-blue-400 to-cyan-500', audioText: 'Letter Y. Yacht.' },
  { id: 'Z', upper: 'Z', lower: 'z', sound: 'Z', word: 'Zebra', translation: 'Zebra', emoji: '🦓', color: 'from-slate-500 to-gray-700', audioText: 'Letter Z. Zebra.' },
];
