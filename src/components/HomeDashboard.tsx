import React from 'react';
import { ChildProfile, GameTab } from '../types';
import { INITIAL_BADGES } from '../utils/storage';
import { Language, ThemeMode, TRANSLATIONS } from '../utils/i18n';
import { soundManager } from '../utils/audio';
import { Trophy, Star, Flame, Sparkles } from 'lucide-react';

interface HomeDashboardProps {
  profile: ChildProfile;
  language: Language;
  theme: ThemeMode;
  onSelectTab: (tab: GameTab) => void;
  onOpenCertificate: (score: number, total: number) => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  profile,
  language,
  theme,
  onSelectTab,
  onOpenCertificate,
}) => {
  const t = TRANSLATIONS[language];
  const isDark = theme === 'dark';

  const categoryCards = [
    {
      id: 'math' as GameTab,
      title: t.tabMath,
      subtitle: t.tabMathSub,
      emoji: '🔢',
      borderColor: 'border-green-500',
      hoverBg: isDark ? 'hover:bg-green-950/40' : 'hover:bg-green-50/70',
      progressColor: 'bg-green-500',
      progressWidth: 'w-3/4'
    },
    {
      id: 'alphabet' as GameTab,
      title: t.tabAlphabet,
      subtitle: t.tabAlphabetSub,
      emoji: '🔤',
      borderColor: 'border-red-500',
      hoverBg: isDark ? 'hover:bg-red-950/40' : 'hover:bg-red-50/70',
      progressColor: 'bg-red-500',
      progressWidth: 'w-4/5'
    },
    {
      id: 'shapes-colors' as GameTab,
      title: t.tabShapes,
      subtitle: t.tabShapesSub,
      emoji: '🎨',
      borderColor: 'border-purple-500',
      hoverBg: isDark ? 'hover:bg-purple-950/40' : 'hover:bg-purple-50/70',
      progressColor: 'bg-purple-500',
      progressWidth: 'w-2/3'
    },
    {
      id: 'logic-memory' as GameTab,
      title: t.tabLogic,
      subtitle: t.tabLogicSub,
      emoji: '🧠',
      borderColor: 'border-indigo-500',
      hoverBg: isDark ? 'hover:bg-indigo-950/40' : 'hover:bg-indigo-50/70',
      progressColor: 'bg-indigo-500',
      progressWidth: 'w-3/5'
    },
    {
      id: 'drawing' as GameTab,
      title: t.tabDrawing,
      subtitle: t.tabDrawingSub,
      emoji: '🖌️',
      borderColor: 'border-pink-500',
      hoverBg: isDark ? 'hover:bg-pink-950/40' : 'hover:bg-pink-50/70',
      progressColor: 'bg-pink-500',
      progressWidth: 'w-5/6'
    },
    {
      id: 'riddles-tales' as GameTab,
      title: t.tabRiddles,
      subtitle: t.tabRiddlesSub,
      emoji: '📖',
      borderColor: 'border-cyan-500',
      hoverBg: isDark ? 'hover:bg-cyan-950/40' : 'hover:bg-cyan-50/70',
      progressColor: 'bg-cyan-500',
      progressWidth: 'w-1/2'
    },
    {
      id: 'bolatube' as GameTab,
      title: t.tabBolaTube || 'BolaTube',
      subtitle: t.tabBolaTubeSub || 'Bek va Lola multfilmlari',
      emoji: '📺',
      borderColor: 'border-red-600',
      hoverBg: isDark ? 'hover:bg-red-950/40' : 'hover:bg-red-50/70',
      progressColor: 'bg-red-600',
      progressWidth: 'w-full'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto p-3 sm:p-6 space-y-6">
      
      {/* 12-Column Responsive Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left 8-Column Zone */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Main Hero Banner */}
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 rounded-[32px] sm:rounded-[40px] p-6 sm:p-10 text-white relative overflow-hidden shadow-xl border-b-8 border-indigo-900 min-h-[260px] flex flex-col justify-center">
            <div className="relative z-10 max-w-lg">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-xs px-3.5 py-1 rounded-full text-xs sm:text-sm font-black text-blue-50 mb-3">
                <span>{profile.avatar}</span>
                <span>{t.heroGreeting}, {profile.name}!</span>
              </div>
              <h1 className="font-['Fredoka',sans-serif] text-3xl sm:text-5xl font-black mb-3 leading-tight tracking-tight whitespace-pre-line">
                {t.heroTitle}
              </h1>
              <p className="text-base sm:text-lg text-blue-100 font-medium max-w-md">
                {t.heroSubtitle}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => {
                    soundManager.playPop();
                    onSelectTab('alphabet');
                  }}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-black py-3.5 px-6 sm:px-8 rounded-2xl shadow-lg transform hover:scale-105 active:translate-y-0.5 transition-all text-sm sm:text-base border-b-4 border-orange-700 cursor-pointer"
                >
                  {t.startBtn}
                </button>
                <button
                  onClick={() => {
                    soundManager.playPop();
                    onSelectTab('bolatube');
                  }}
                  className="bg-red-600 hover:bg-red-700 text-white font-black py-3.5 px-5 rounded-2xl shadow-lg transform hover:scale-105 active:translate-y-0.5 transition-all text-sm sm:text-base border-b-4 border-red-800 cursor-pointer flex items-center gap-1.5"
                >
                  <span>📺 BolaTube</span>
                </button>
                <button
                  onClick={() => {
                    soundManager.playPop();
                    onSelectTab('school-test');
                  }}
                  className="bg-white/20 hover:bg-white/30 text-white font-bold py-3.5 px-4 sm:px-5 rounded-2xl backdrop-blur-xs border border-white/30 transition-all cursor-pointer text-xs sm:text-sm"
                >
                  {t.schoolTestBtn}
                </button>
              </div>
            </div>

            {/* Giant decorative emoji watermark */}
            <div className="absolute right-4 sm:right-8 bottom-0 text-[130px] sm:text-[180px] leading-none select-none opacity-25 sm:opacity-35 transform translate-y-6 sm:translate-y-10 pointer-events-none">
              🚀
            </div>
          </div>

          {/* 6 Category Interactive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 flex-1">
            {categoryCards.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  soundManager.playPop();
                  onSelectTab(cat.id);
                }}
                className={`rounded-3xl p-6 shadow-md border-b-8 ${cat.borderColor} flex flex-col items-center text-center ${cat.hoverBg} transition-all duration-200 group cursor-pointer transform hover:-translate-y-1 ${
                  isDark ? 'bg-slate-800/90 border-t border-l border-r border-slate-700' : 'bg-white'
                }`}
              >
                <div className="text-5xl sm:text-6xl mb-3 group-hover:scale-110 transition-transform">
                  {cat.emoji}
                </div>
                <h3 className={`text-xl font-black mb-1 ${isDark ? 'text-white group-hover:text-orange-400' : 'text-gray-800 group-hover:text-indigo-950'}`}>
                  {cat.title}
                </h3>
                <p className={`text-xs sm:text-sm font-semibold mb-4 leading-snug ${isDark ? 'text-slate-300' : 'text-gray-500'}`}>
                  {cat.subtitle}
                </p>
                <div className="mt-auto pt-2 w-full">
                  <div className={`w-full h-3 rounded-full overflow-hidden ${isDark ? 'bg-slate-700' : 'bg-gray-100'}`}>
                    <div className={`${cat.progressColor} h-full ${cat.progressWidth} rounded-full`}></div>
                  </div>
                </div>
              </button>
            ))}
          </div>

        </div>

        {/* Right 4-Column Zone */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Haftalik Test / Maktabga Tayyorgarlik Big Box */}
          <div className="bg-gradient-to-b from-yellow-400 to-amber-400 rounded-3xl p-6 sm:p-8 flex flex-col shadow-xl border-b-8 border-yellow-600 text-yellow-950">
            <h3 className="font-['Fredoka',sans-serif] text-2xl font-black text-yellow-950 mb-5 flex items-center gap-2">
              <span className="text-2xl">🏆</span>
              <span>{t.weeklyTestTitle}</span>
            </h3>

            {/* Test item 1 */}
            <div className="bg-white/60 backdrop-blur-xs rounded-2xl p-4 sm:p-5 mb-3.5 border border-white/50 shadow-xs">
              <p className="text-yellow-950 font-black text-base mb-1.5">
                {t.weeklyTest1}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-yellow-900 text-xs sm:text-sm font-bold">{t.weeklyTest1Questions}</span>
                <span className="bg-white px-3 py-1 rounded-full text-xs font-black text-yellow-700 shadow-xs">
                  {t.badgeNew}
                </span>
              </div>
            </div>

            {/* Test item 2 */}
            <div className="bg-white/60 backdrop-blur-xs rounded-2xl p-4 sm:p-5 mb-3.5 border border-white/50 shadow-xs">
              <p className="text-yellow-950 font-black text-base mb-1.5">
                {t.weeklyTest2}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-yellow-900 text-xs sm:text-sm font-bold">{t.weeklyTest2Questions}</span>
                <span className="bg-yellow-500 px-3 py-1 rounded-full text-xs font-black text-white shadow-xs">
                  {t.completedRate}
                </span>
              </div>
            </div>

            {/* Test item 3 */}
            <div className="bg-white/60 backdrop-blur-xs rounded-2xl p-4 sm:p-5 mb-6 border border-white/50 shadow-xs">
              <p className="text-yellow-950 font-black text-base mb-1.5">
                {t.weeklyTest3}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-yellow-900 text-xs sm:text-sm font-bold">{t.weeklyTest3Questions}</span>
                <span className="bg-emerald-500 px-3 py-1 rounded-full text-xs font-black text-white shadow-xs">
                  {t.excellentResult}
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                soundManager.playPop();
                onSelectTab('school-test');
              }}
              className="mt-auto bg-white hover:bg-yellow-50 text-yellow-900 font-black py-4 px-6 rounded-2xl shadow-md hover:shadow-lg transition-all text-base sm:text-lg border-b-4 border-yellow-200 cursor-pointer text-center"
            >
              {t.startQuizNow}
            </button>
          </div>

          {/* Oxirgi Yutuq / Recent Achievement Box */}
          <div className={`rounded-3xl p-5 sm:p-6 shadow-md border-2 flex items-center gap-4 ${
            isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-indigo-100'
          }`}>
            <div className="w-16 h-16 bg-blue-100 dark:bg-indigo-950 border-2 border-blue-200 dark:border-indigo-800 rounded-2xl flex items-center justify-center text-3xl shrink-0 shadow-xs">
              🏅
            </div>
            <div>
              <p className="text-xs font-black text-indigo-500 dark:text-indigo-400 uppercase tracking-widest">
                {t.recentAchievement}
              </p>
              <p className={`text-lg font-black leading-tight ${isDark ? 'text-white' : 'text-indigo-950'}`}>
                {profile.badges.length > 0 ? t.smartKid : 'Kichik Qahramon'}
              </p>
              <p className={`text-xs font-semibold mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {profile.stars} {t.starsCollected}
              </p>
            </div>
          </div>

          {/* Badges Collection Mini Preview */}
          <div className={`rounded-3xl p-5 border-2 shadow-md ${
            isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-indigo-100'
          }`}>
            <div className="flex items-center justify-between mb-3">
              <div className={`flex items-center gap-1.5 font-black text-sm ${isDark ? 'text-white' : 'text-indigo-900'}`}>
                <Trophy className="w-4 h-4 text-orange-500" />
                <span>{t.medals}</span>
              </div>
              <span className="text-xs font-black text-orange-600 bg-orange-50 dark:bg-orange-950/60 dark:text-orange-300 px-2.5 py-0.5 rounded-full border border-orange-200 dark:border-orange-800">
                {profile.badges.length} / {INITIAL_BADGES.length}
              </span>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {INITIAL_BADGES.slice(0, 5).map((b) => {
                const isUnlocked = profile.badges.includes(b.id);
                return (
                  <div
                    key={b.id}
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center text-xl border-2 shrink-0 ${
                      isUnlocked
                        ? 'bg-amber-100 dark:bg-amber-950/60 border-amber-300 dark:border-amber-700 shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 opacity-35 grayscale'
                    }`}
                    title={b.title}
                  >
                    {b.icon}
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
