import React, { useState, useMemo } from 'react';
import { BOLATUBE_VIDEOS, BOLATUBE_CATEGORIES } from '../../data/bolatubeData';
import { BolaTubeVideo } from '../../types';
import { Language, ThemeMode, TRANSLATIONS } from '../../utils/i18n';
import { soundManager } from '../../utils/audio';
import { 
  Play, 
  Tv, 
  ExternalLink, 
  Star, 
  Sparkles, 
  CheckCircle2, 
  Volume2, 
  Search, 
  Heart, 
  ShieldCheck, 
  Film,
  ChevronRight,
  ArrowLeft,
  Home,
  RotateCcw,
  Youtube,
  Radio
} from 'lucide-react';

interface BolaTubeProps {
  onWinStars: (count: number, badgeId?: string) => void;
  language: Language;
  theme: ThemeMode;
  onBackToHome?: () => void;
}

export const BolaTube: React.FC<BolaTubeProps> = ({
  onWinStars,
  language,
  theme,
  onBackToHome
}) => {
  const t = TRANSLATIONS[language];
  const isDark = theme === 'dark';

  const [selectedVideo, setSelectedVideo] = useState<BolaTubeVideo>(BOLATUBE_VIDEOS[0]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Favorites stored in state
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('najot_bolatube_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Quiz state for the current video
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answeredVideos, setAnsweredVideos] = useState<string[]>([]);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    soundManager.playPop();
    const newFavs = favorites.includes(id) 
      ? favorites.filter(f => f !== id)
      : [...favorites, id];
    setFavorites(newFavs);
    localStorage.setItem('najot_bolatube_favorites', JSON.stringify(newFavs));
  };

  const handleSelectVideo = (video: BolaTubeVideo) => {
    soundManager.playPop();
    setSelectedVideo(video);
    setSelectedAnswer(null);
    setIsCorrect(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Start from episode 1 directly
  const handleStartFromBeginning = () => {
    soundManager.playPop();
    handleSelectVideo(BOLATUBE_VIDEOS[0]);
  };

  // Open full YouTube channel playlist starting from episode 1
  const handleOpenYoutubeChannel = () => {
    soundManager.playPop();
    window.open('https://www.youtube.com/@BekvaLola/videos', '_blank', 'noopener,noreferrer');
  };

  // Filtered video list
  const filteredVideos = useMemo(() => {
    return BOLATUBE_VIDEOS.filter(video => {
      const matchesCategory = selectedCategory === 'all' || 
        (selectedCategory === 'favorites' ? favorites.includes(video.id) : video.category === selectedCategory);
      
      const query = searchQuery.toLowerCase().trim();
      const titleMatch = video.title.toLowerCase().includes(query) ||
        (video.titleRu && video.titleRu.toLowerCase().includes(query)) ||
        (video.titleEn && video.titleEn.toLowerCase().includes(query));
      
      const tagMatch = video.tags.some(tag => tag.toLowerCase().includes(query));

      return matchesCategory && (query === '' || titleMatch || tagMatch);
    });
  }, [selectedCategory, searchQuery, favorites]);

  const handleAnswerQuiz = (optionIndex: number) => {
    if (selectedAnswer !== null || !selectedVideo.quiz) return;
    setSelectedAnswer(optionIndex);

    const correct = optionIndex === selectedVideo.quiz.correctIndex;
    setIsCorrect(correct);

    if (correct) {
      soundManager.playCorrect();
      if (!answeredVideos.includes(selectedVideo.id)) {
        setAnsweredVideos(prev => [...prev, selectedVideo.id]);
        onWinStars(selectedVideo.starsReward || 3, 'badge_bolatube_fan');
      }
    } else {
      soundManager.playWrong();
    }
  };

  const handleReadLesson = () => {
    soundManager.playPop();
    const text = language === 'ru' 
      ? selectedVideo.lessonRu 
      : language === 'en' 
      ? selectedVideo.lessonEn 
      : selectedVideo.lessonUz;
    
    const langCode = language === 'ru' ? 'ru-RU' : language === 'en' ? 'en-US' : 'uz-UZ';
    soundManager.speak(text, langCode);
  };

  // Next video in list
  const handlePlayNext = () => {
    const currentIndex = BOLATUBE_VIDEOS.findIndex(v => v.id === selectedVideo.id);
    const nextIndex = (currentIndex + 1) % BOLATUBE_VIDEOS.length;
    handleSelectVideo(BOLATUBE_VIDEOS[nextIndex]);
  };

  const handleBackClick = () => {
    soundManager.playPop();
    if (onBackToHome) {
      onBackToHome();
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-3 sm:p-6 space-y-6">
      
      {/* Top Bar Navigation: "⬅️ Najot Games'ga qaytish" + Status */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md p-3 sm:p-4 rounded-2xl border-2 border-slate-200/80 dark:border-slate-800 shadow-sm">
        
        {/* Back to Najot Games Button */}
        <button
          onClick={handleBackClick}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-black px-4 sm:px-5 py-2.5 rounded-xl shadow-md transform hover:scale-105 active:scale-95 transition-all flex items-center gap-2 text-xs sm:text-sm border-b-3 border-indigo-800 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 stroke-[3]" />
          <Home className="w-4 h-4" />
          <span>{t.backToNajotGames || "Najot Games'ga qaytish"}</span>
        </button>

        {/* Breadcrumb / Safe Badge */}
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-black text-slate-500 dark:text-slate-400">
            <span>Najot Games</span>
            <span>➔</span>
            <span className="text-red-600 dark:text-red-400">📺 BolaTube</span>
          </span>

          <div className="inline-flex items-center gap-1.5 bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 px-3 py-1 rounded-full text-xs font-bold border border-emerald-300 dark:border-emerald-800">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{t.safeModeBadge}</span>
          </div>
        </div>
      </div>

      {/* Prominent "@BekvaLola YouTube" Hero Launchpad Banner */}
      <div className="bg-gradient-to-r from-red-600 via-rose-600 to-red-700 rounded-3xl p-5 sm:p-7 text-white shadow-xl border-b-8 border-red-800 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="relative z-10 max-w-xl text-center md:text-left">
          <div className="inline-flex items-center gap-2 bg-black/30 backdrop-blur-xs px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-black text-red-100 mb-3 border border-white/20">
            <Youtube className="w-4 h-4 text-white fill-white" />
            <span>@BekvaLola YouTube Rasmiy Kanali</span>
            <span className="bg-emerald-500 text-white text-[10px] px-1.5 py-0.2 rounded font-extrabold uppercase">
              Tasdiqlangan
            </span>
          </div>

          <h1 className="font-['Fredoka',sans-serif] text-2xl sm:text-4xl font-black mb-2 tracking-tight flex items-center justify-center md:justify-start gap-2">
            <span>📺</span>
            <span>@BekvaLola YouTube</span>
          </h1>

          <p className="text-red-100 text-xs sm:text-sm font-medium mb-4 leading-relaxed">
            {language === 'ru' 
              ? 'Смотрите все серии мультфильмов Бек и Лола на YouTube канале с самого начала! Весёлые песенки, азбука, счёт и уроки вежливости.'
              : language === 'en'
              ? 'Watch all episodes of Bek & Lola on YouTube from the very beginning! Fun songs, alphabet, numbers and moral etiquette.'
              : 'Bek va Lola multfilmlarining barcha qismlarini boshidan boshlab tomosha qiling! Quvnoq qo\'shiqlar, alifbo, hisob va odob saboqlari.'}
          </p>

          {/* Action Buttons: Direct to YouTube + In-App Play from Ep 1 */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
            
            {/* Direct Link to YouTube Channel / Videos */}
            <button
              onClick={handleOpenYoutubeChannel}
              className="bg-white hover:bg-red-50 text-red-600 font-black px-5 py-3.5 rounded-2xl shadow-lg transform hover:scale-105 active:scale-95 transition-all flex items-center gap-2 text-xs sm:text-sm border-b-4 border-red-200 cursor-pointer"
            >
              <div className="w-6 h-6 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
                ▶
              </div>
              <span>@BekvaLola YouTube (Barcha qismlar)</span>
              <ExternalLink className="w-4 h-4" />
            </button>

            {/* In-App start from beginning */}
            <button
              onClick={handleStartFromBeginning}
              className="bg-red-900/60 hover:bg-red-900/80 text-white font-bold px-4 py-3.5 rounded-2xl border-2 border-white/30 backdrop-blur-xs transition-all flex items-center gap-2 text-xs sm:text-sm cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t.startFromBeginning || "Boshidan boshlash (1-qism)"}</span>
            </button>
          </div>
        </div>

        {/* Right Preview Card of Episode 1 */}
        <div className="relative z-10 w-full md:w-auto flex flex-col items-center">
          <div 
            onClick={handleStartFromBeginning}
            className="w-full max-w-[280px] bg-black/40 hover:bg-black/60 p-3 rounded-2xl border-2 border-white/30 backdrop-blur-md cursor-pointer transition-all hover:scale-105 shadow-md group"
          >
            <div className="relative aspect-video rounded-xl bg-gradient-to-tr from-red-700 to-rose-500 flex items-center justify-center text-4xl overflow-hidden mb-2 shadow-inner">
              <span>🤝</span>
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                <div className="w-10 h-10 rounded-full bg-white text-red-600 flex items-center justify-center font-bold shadow-md">
                  ▶
                </div>
              </div>
              <span className="absolute bottom-1 right-1 bg-black/80 text-[10px] font-bold px-1.5 py-0.5 rounded text-white">
                1-qism • 6:45
              </span>
            </div>

            <div className="text-left">
              <div className="text-[11px] font-black text-red-200 uppercase tracking-wider">
                1-QISM • BIRINCHI BO'LIM
              </div>
              <div className="font-bold text-xs text-white line-clamp-1">
                Bek va Lola: Salomlashish odobi
              </div>
            </div>
          </div>
        </div>

        {/* Watermark Logo */}
        <div className="absolute right-6 bottom-0 text-[130px] sm:text-[170px] leading-none select-none opacity-15 pointer-events-none transform translate-y-6">
          🎬
        </div>
      </div>

      {/* Main Video Cinema & Interactive Zone */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column (8 cols): Large Player, Moral Lesson & Quiz */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Main Video Cinema Container */}
          <div className={`rounded-3xl border-4 overflow-hidden shadow-2xl ${
            isDark ? 'bg-slate-900 border-red-900/60' : 'bg-white border-red-100'
          }`}>
            
            {/* 16:9 Video Player Frame */}
            <div className="relative w-full pb-[56.25%] bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}?autoplay=0&rel=0&modestbranding=1`}
                title={selectedVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute top-0 left-0 w-full h-full border-0"
              />
            </div>

            {/* Video Meta & Actions */}
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div className="flex-1 min-w-[240px]">
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <span className="bg-red-100 dark:bg-red-950/80 text-red-600 dark:text-red-400 font-extrabold text-xs px-3 py-1 rounded-full border border-red-200 dark:border-red-800">
                      {selectedVideo.emoji} {language === 'ru' ? selectedVideo.categoryLabelRu : language === 'en' ? selectedVideo.categoryLabelEn : selectedVideo.categoryLabelUz}
                    </span>
                    <span className="text-xs font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 rounded-full">
                      ⏱ {selectedVideo.duration}
                    </span>
                    <span className="text-xs font-bold text-amber-500 bg-amber-50 dark:bg-amber-950/60 px-2.5 py-0.5 rounded-full border border-amber-200 dark:border-amber-800 flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      +{selectedVideo.starsReward} ⭐
                    </span>
                  </div>

                  <h2 className={`font-['Fredoka',sans-serif] text-xl sm:text-2xl font-black ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}>
                    {language === 'ru' && selectedVideo.titleRu 
                      ? selectedVideo.titleRu 
                      : language === 'en' && selectedVideo.titleEn 
                      ? selectedVideo.titleEn 
                      : selectedVideo.title}
                  </h2>
                </div>

                {/* Favorite, Start Over & Next Video Button */}
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={(e) => toggleFavorite(selectedVideo.id, e)}
                    className={`p-3 rounded-2xl border-2 transition-all cursor-pointer ${
                      favorites.includes(selectedVideo.id)
                        ? 'bg-rose-500 border-rose-600 text-white shadow-md'
                        : isDark
                          ? 'bg-slate-800 border-slate-700 text-slate-300 hover:text-rose-400'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-rose-500'
                    }`}
                    title="Sevimliga qo'shish"
                  >
                    <Heart className={`w-5 h-5 ${favorites.includes(selectedVideo.id) ? 'fill-white' : ''}`} />
                  </button>

                  <button
                    onClick={handlePlayNext}
                    className="bg-red-600 hover:bg-red-700 text-white font-extrabold px-4 py-3 rounded-2xl shadow-md transition-all flex items-center gap-1.5 text-xs sm:text-sm cursor-pointer border-b-4 border-red-800"
                  >
                    <span>{language === 'ru' ? 'Следующая' : language === 'en' ? 'Next Video' : 'Keyingi qism'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Description */}
              <p className={`text-xs sm:text-sm leading-relaxed mb-4 ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}>
                {language === 'ru' 
                  ? selectedVideo.descriptionRu 
                  : language === 'en' 
                  ? selectedVideo.descriptionEn 
                  : selectedVideo.descriptionUz}
              </p>

              {/* Verified Channel Bar */}
              <div className={`rounded-2xl p-3.5 flex items-center justify-between gap-3 border ${
                isDark ? 'bg-slate-800/80 border-slate-700' : 'bg-red-50/60 border-red-100'
              }`}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center font-black text-sm shadow-md">
                    BL
                  </div>
                  <div>
                    <div className="flex items-center gap-1 font-extrabold text-sm text-red-600 dark:text-red-400">
                      <span>{selectedVideo.channel}</span>
                      <ShieldCheck className="w-4 h-4 text-emerald-500 fill-emerald-500/20" />
                    </div>
                    <div className="text-[11px] text-slate-400 font-semibold">
                      {t.channelSubscribeNotice}
                    </div>
                  </div>
                </div>

                <a
                  href={selectedVideo.channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-black text-red-600 hover:underline flex items-center gap-1 cursor-pointer bg-white dark:bg-slate-700 px-3 py-1.5 rounded-xl border border-red-200 dark:border-slate-600 shadow-2xs"
                >
                  <span>YouTube-da ko'rish</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Moral Lesson Box with Audio */}
          <div className={`rounded-3xl p-5 sm:p-6 border-2 shadow-md ${
            isDark ? 'bg-slate-800/90 border-amber-500/40 text-white' : 'bg-amber-50/80 border-amber-200 text-amber-950'
          }`}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 font-black text-sm sm:text-base text-amber-600 dark:text-amber-400">
                <Sparkles className="w-5 h-5 text-amber-500" />
                <span>{t.moralLesson}</span>
              </div>
              <button
                onClick={handleReadLesson}
                className="inline-flex items-center gap-1.5 bg-amber-200/60 dark:bg-amber-950 hover:bg-amber-300 dark:hover:bg-amber-900 text-amber-900 dark:text-amber-200 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>{t.listenSound}</span>
              </button>
            </div>
            
            <p className="text-sm sm:text-base font-semibold leading-relaxed">
              "{language === 'ru' 
                ? selectedVideo.lessonRu 
                : language === 'en' 
                ? selectedVideo.lessonEn 
                : selectedVideo.lessonUz}"
            </p>
          </div>

          {/* Interactive Quiz After Video */}
          {selectedVideo.quiz && (
            <div className={`rounded-3xl p-5 sm:p-6 border-2 shadow-lg ${
              isDark ? 'bg-slate-800 border-indigo-900 text-white' : 'bg-white border-indigo-100 text-slate-800'
            }`}>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-xl bg-indigo-500 text-white flex items-center justify-center font-bold text-sm">
                  ❓
                </div>
                <div>
                  <h3 className="font-['Fredoka',sans-serif] text-base sm:text-lg font-black text-indigo-900 dark:text-indigo-300">
                    {t.miniQuizTitle}
                  </h3>
                  <p className="text-xs text-slate-400 font-semibold">
                    {t.watchAndEarnStars}
                  </p>
                </div>
              </div>

              {/* Question Text */}
              <div className={`p-4 rounded-2xl mb-4 font-bold text-sm sm:text-base ${
                isDark ? 'bg-slate-900 border border-slate-700' : 'bg-indigo-50/70 border border-indigo-100'
              }`}>
                {language === 'ru' 
                  ? selectedVideo.quiz.questionRu 
                  : language === 'en' 
                  ? selectedVideo.quiz.questionEn 
                  : selectedVideo.quiz.questionUz}
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(language === 'ru' 
                  ? selectedVideo.quiz.optionsRu 
                  : language === 'en' 
                  ? selectedVideo.quiz.optionsEn 
                  : selectedVideo.quiz.optionsUz
                ).map((option, idx) => {
                  const isSelected = selectedAnswer === idx;
                  const isOptionCorrect = idx === selectedVideo.quiz?.correctIndex;

                  let style = isDark
                    ? 'bg-slate-900 border-2 border-slate-700 hover:border-indigo-400 text-slate-200'
                    : 'bg-white border-2 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 text-slate-800';

                  if (selectedAnswer !== null) {
                    if (isOptionCorrect) {
                      style = 'bg-emerald-500 border-2 border-emerald-600 text-white shadow-md scale-102';
                    } else if (isSelected) {
                      style = 'bg-rose-500 border-2 border-rose-600 text-white';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleAnswerQuiz(idx)}
                      disabled={selectedAnswer !== null}
                      className={`p-3.5 rounded-2xl font-bold text-xs sm:text-sm transition-all cursor-pointer text-left flex items-center justify-between gap-2 ${style}`}
                    >
                      <span>{option}</span>
                      {selectedAnswer !== null && isOptionCorrect && (
                        <CheckCircle2 className="w-5 h-5 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Result feedback */}
              {isCorrect !== null && (
                <div className="mt-4 text-center font-black text-sm animate-in fade-in">
                  {isCorrect ? (
                    <div className="inline-flex items-center gap-2 bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 px-4 py-2 rounded-2xl border border-emerald-300">
                      <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                      <span>{t.correct} (+{selectedVideo.starsReward} ⭐)</span>
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-2 bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300 px-4 py-2 rounded-2xl border border-rose-300">
                      <span>{t.tryAgain}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

        </div>

        {/* Right Column (4 cols): Playlist, Search & Categories */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* Search Box */}
          <div className={`rounded-2xl p-2.5 border-2 flex items-center gap-2 shadow-xs ${
            isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-200'
          }`}>
            <Search className="w-4 h-4 text-slate-400 shrink-0 ml-1" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchVideoPlaceholder}
              className="w-full bg-transparent border-0 outline-none text-xs sm:text-sm font-semibold placeholder:text-slate-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs text-slate-400 hover:text-slate-600 px-2 cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {BOLATUBE_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              const label = language === 'ru' ? cat.labelRu : language === 'en' ? cat.labelEn : cat.labelUz;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    soundManager.playPop();
                    setSelectedCategory(cat.id);
                  }}
                  className={`px-3 py-1.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all shrink-0 cursor-pointer flex items-center gap-1 ${
                    isActive
                      ? 'bg-red-600 text-white shadow-xs'
                      : isDark
                        ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        : 'bg-white text-slate-700 hover:bg-red-50 border border-slate-200'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{label}</span>
                </button>
              );
            })}

            {/* Favorites Tab */}
            {favorites.length > 0 && (
              <button
                onClick={() => {
                  soundManager.playPop();
                  setSelectedCategory('favorites');
                }}
                className={`px-3 py-1.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all shrink-0 cursor-pointer flex items-center gap-1 ${
                  selectedCategory === 'favorites'
                    ? 'bg-rose-500 text-white shadow-xs'
                    : isDark
                      ? 'bg-slate-800 text-rose-300 hover:bg-slate-700'
                      : 'bg-white text-rose-600 hover:bg-rose-50 border border-rose-200'
                }`}
              >
                <Heart className="w-3.5 h-3.5 fill-rose-500" />
                <span>({favorites.length})</span>
              </button>
            )}
          </div>

          {/* Playlist Title */}
          <div className="flex items-center justify-between px-1">
            <h3 className={`font-black text-sm flex items-center gap-1.5 ${
              isDark ? 'text-white' : 'text-slate-800'
            }`}>
              <Film className="w-4 h-4 text-red-500" />
              <span>{t.allEpisodes} ({filteredVideos.length})</span>
            </h3>
            <button
              onClick={handleStartFromBeginning}
              className="text-[11px] font-bold text-red-500 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>1-qismga qaytish</span>
            </button>
          </div>

          {/* Video Cards List */}
          <div className="space-y-2.5 max-h-[600px] overflow-y-auto pr-1">
            {filteredVideos.length === 0 ? (
              <div className={`p-8 rounded-3xl border-2 text-center text-xs font-semibold ${
                isDark ? 'bg-slate-800 border-slate-700 text-slate-400' : 'bg-white border-slate-200 text-slate-500'
              }`}>
                <div className="text-3xl mb-2">🔍</div>
                <p>{t.noVideosFound}</p>
              </div>
            ) : (
              filteredVideos.map((video, idx) => {
                const isCurrent = video.id === selectedVideo.id;
                const isFav = favorites.includes(video.id);
                const hasAnswered = answeredVideos.includes(video.id);

                return (
                  <div
                    key={video.id}
                    onClick={() => handleSelectVideo(video)}
                    className={`rounded-2xl p-3 border-2 transition-all cursor-pointer flex items-start gap-3 relative group ${
                      isCurrent
                        ? isDark
                          ? 'bg-red-950/60 border-red-500 shadow-md ring-2 ring-red-400/30'
                          : 'bg-red-50/80 border-red-400 shadow-md ring-2 ring-red-200'
                        : isDark
                          ? 'bg-slate-800/80 border-slate-700 hover:border-red-500 hover:bg-slate-800'
                          : 'bg-white border-slate-100 hover:border-red-200 hover:bg-red-50/30 shadow-xs'
                    }`}
                  >
                    {/* Thumbnail simulation */}
                    <div className="w-20 h-16 rounded-xl bg-gradient-to-tr from-red-600 to-rose-500 flex flex-col items-center justify-center text-white shrink-0 shadow-xs relative overflow-hidden">
                      <span className="text-2xl">{video.emoji}</span>
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Play className="w-6 h-6 fill-white" />
                      </div>
                      <span className="absolute bottom-1 right-1 bg-black/70 text-[9px] font-bold px-1 rounded text-white">
                        {video.duration}
                      </span>
                      <span className="absolute top-1 left-1 bg-black/60 text-[9px] font-extrabold px-1 rounded text-yellow-300">
                        #{idx + 1}
                      </span>
                    </div>

                    {/* Meta info */}
                    <div className="flex-1 min-w-0 pr-6">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="text-[10px] font-bold text-red-500 uppercase tracking-wider truncate">
                          {video.channel}
                        </span>
                        {hasAnswered && (
                          <span className="text-emerald-500 text-[10px] font-black flex items-center gap-0.5">
                            ✓ {t.correct}
                          </span>
                        )}
                      </div>

                      <h4 className={`font-bold text-xs sm:text-sm line-clamp-2 leading-tight ${
                        isCurrent
                          ? 'text-red-600 dark:text-red-400 font-extrabold'
                          : isDark ? 'text-white' : 'text-slate-800'
                      }`}>
                        {language === 'ru' && video.titleRu 
                          ? video.titleRu 
                          : language === 'en' && video.titleEn 
                          ? video.titleEn 
                          : video.title}
                      </h4>

                      <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-400 font-semibold">
                        <span>⭐ +{video.starsReward}</span>
                        <span>•</span>
                        <span>{video.age} {language === 'ru' ? 'лет' : language === 'en' ? 'y/o' : 'yosh'}</span>
                      </div>
                    </div>

                    {/* Favorite Heart on Card */}
                    <button
                      onClick={(e) => toggleFavorite(video.id, e)}
                      className="absolute top-2.5 right-2.5 text-slate-300 hover:text-rose-500 cursor-pointer p-1"
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                    </button>
                  </div>
                );
              })
            )}
          </div>

          {/* Quick Return to Najot Games Card */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-4 text-white shadow-md flex items-center justify-between gap-3">
            <div>
              <div className="font-extrabold text-xs">Najot Games O'yinlariga qaytish</div>
              <div className="text-[11px] text-indigo-100">Alifbo, Matematika va Rasmlar</div>
            </div>
            <button
              onClick={handleBackClick}
              className="bg-white hover:bg-indigo-50 text-indigo-700 font-black text-xs px-3.5 py-2 rounded-xl shrink-0 transition-transform hover:scale-105 shadow-xs flex items-center gap-1 cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Qaytish</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
