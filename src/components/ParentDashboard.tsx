import React from 'react';
import { ChildProfile } from '../types';
import { INITIAL_BADGES } from '../utils/storage';
import { Language, ThemeMode, TRANSLATIONS } from '../utils/i18n';
import { Award, BookOpen, Brain, Heart, Lightbulb, X, Clock, Shield } from 'lucide-react';

interface ParentDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  theme: ThemeMode;
  profile: ChildProfile;
}

export const ParentDashboard: React.FC<ParentDashboardProps> = ({
  isOpen,
  onClose,
  language,
  theme,
  profile,
}) => {
  const t = TRANSLATIONS[language];
  const isDark = theme === 'dark';

  if (!isOpen) return null;

  const parentTips = [
    {
      icon: <Brain className="w-5 h-5 text-indigo-500" />,
      title: language === 'ru' ? 'Счёт и логика' : language === 'en' ? 'Math & Logic Skills' : 'Mantiqiy & Matematik Fikr',
      text: language === 'ru' 
        ? 'Рекомендуем заниматься 15-20 минут в день в игровой форме без давления.'
        : language === 'en'
        ? '15-20 minutes daily of playful learning builds strong numeracy.'
        : 'Har kuni 15-20 daqiqa o\'yin shaklida mashq qilish eng yaxshi samara beradi.'
    },
    {
      icon: <BookOpen className="w-5 h-5 text-rose-500" />,
      title: language === 'ru' ? 'Чтение и фонетика' : language === 'en' ? 'Phonics & Reading' : 'Harflar va Tovushlar',
      text: language === 'ru'
        ? 'Слушайте правильное произношение букв и повторяйте слова вслух.'
        : language === 'en'
        ? 'Listen to sound pronunciations and repeat words aloud together.'
        : 'Ovozli talaffuz orqali harflarni takrorlash eslab qolishni tezlashtiradi.'
    },
    {
      icon: <Lightbulb className="w-5 h-5 text-amber-500" />,
      title: language === 'ru' ? 'Творчество и моторика' : language === 'en' ? 'Creativity & Motor Skills' : 'Ijod va Nozik Motorika',
      text: language === 'ru'
        ? 'Рисование и обводка букв отлично развивают кисть руки для школы.'
        : language === 'en'
        ? 'Drawing and tracing letters prepares small hands for handwriting.'
        : 'Rasmxona va harf chizish bolaning qo\'l motorikasini maktabga tayyorlaydi.'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto animate-in fade-in">
      <div className={`rounded-3xl max-w-3xl w-full shadow-2xl overflow-hidden border-2 relative my-auto max-h-[90vh] flex flex-col ${
        isDark ? 'bg-slate-900 border-violet-800 text-white' : 'bg-white border-violet-200 text-slate-800'
      }`}>
        
        {/* Header */}
        <div className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white px-5 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center text-xl">
              👨‍👩‍👧‍👦
            </div>
            <div>
              <h2 className="font-['Fredoka',sans-serif] text-lg sm:text-xl font-bold">
                {t.parentCornerTitle}
              </h2>
              <p className="text-violet-200 text-xs">
                {t.parentCornerSub}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-white/20 rounded-xl transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
          
          {/* Child summary card */}
          <div className={`border rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 ${
            isDark ? 'bg-slate-800/80 border-slate-700' : 'bg-violet-50/70 border-violet-200'
          }`}>
            <div className="flex items-center gap-3">
              <div className={`text-4xl p-2 rounded-2xl border shadow-xs ${
                isDark ? 'bg-slate-700 border-slate-600' : 'bg-white border-violet-200'
              }`}>
                {profile.avatar}
              </div>
              <div>
                <div className="font-bold text-lg sm:text-xl flex items-center gap-2">
                  <span>{profile.name}</span>
                  <span className="text-xs bg-violet-500/20 text-violet-400 px-2 py-0.5 rounded-full font-bold">
                    {profile.age} {language === 'ru' ? 'лет' : language === 'en' ? 'y/o' : 'yosh'}
                  </span>
                </div>
                <div className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {profile.streakDays} {language === 'ru' ? 'дней активности подряд 🔥' : language === 'en' ? 'days streak 🔥' : 'kunlik ketma-ketlik 🔥'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className={`border rounded-xl px-3 py-2 text-center shadow-xs ${
                isDark ? 'bg-slate-700/80 border-amber-500/40' : 'bg-white border-amber-200'
              }`}>
                <div className="text-xs font-semibold text-amber-500">{t.stars}</div>
                <div className="text-lg font-black text-amber-400 flex items-center justify-center gap-1">
                  <span>⭐</span>
                  <span>{profile.stars}</span>
                </div>
              </div>
              <div className={`border rounded-xl px-3 py-2 text-center shadow-xs ${
                isDark ? 'bg-slate-700/80 border-indigo-500/40' : 'bg-white border-indigo-200'
              }`}>
                <div className="text-xs font-semibold text-indigo-400">
                  {language === 'ru' ? 'Игр пройдено' : language === 'en' ? 'Games Played' : 'Bajarilgan o\'yinlar'}
                </div>
                <div className="text-lg font-black text-indigo-400">
                  {profile.completedGamesCount}
                </div>
              </div>
            </div>
          </div>

          {/* Badges Collection */}
          <div>
            <h3 className="text-sm font-extrabold mb-3 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-500" />
              <span>{t.medals}</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {INITIAL_BADGES.map((badge) => {
                const isUnlocked = profile.badges.includes(badge.id);
                return (
                  <div
                    key={badge.id}
                    className={`p-3 rounded-2xl border-2 transition-all flex items-start gap-2.5 ${
                      isUnlocked
                        ? isDark ? 'bg-amber-950/40 border-amber-600/60' : 'bg-amber-50/80 border-amber-300'
                        : isDark ? 'bg-slate-800/40 border-slate-700 opacity-40 grayscale' : 'bg-slate-50 border-slate-200 opacity-60 grayscale'
                    }`}
                  >
                    <div className="text-2xl p-1.5 bg-white/10 rounded-xl shrink-0">
                      {badge.icon}
                    </div>
                    <div>
                      <div className="font-bold text-xs">{badge.title}</div>
                      <div className="text-[10px] text-slate-400 line-clamp-1">{badge.description}</div>
                      <div className={`text-[9px] font-bold mt-1 ${isUnlocked ? 'text-emerald-400' : 'text-slate-500'}`}>
                        {isUnlocked ? `✓ ${language === 'ru' ? 'Получено' : language === 'en' ? 'Earned' : 'Qo\'lga kiritildi'}` : (language === 'ru' ? 'Заблокировано' : language === 'en' ? 'Locked' : 'Kutilmoqda')}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Pedagogical Tips */}
          <div>
            <h3 className="text-sm font-extrabold mb-3 flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4 text-yellow-500" />
              <span>{t.pedagogyTips}</span>
            </h3>
            <div className="space-y-2.5">
              {parentTips.map((tip, idx) => (
                <div
                  key={idx}
                  className={`border rounded-2xl p-3.5 flex items-start gap-3 ${
                    isDark ? 'bg-slate-800/80 border-slate-700' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="p-2 bg-white/10 rounded-xl shrink-0">{tip.icon}</div>
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm">{tip.title}</h4>
                    <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{tip.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className={`p-4 border-t flex justify-end shrink-0 ${
          isDark ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'
        }`}>
          <button
            onClick={onClose}
            className="bg-violet-600 hover:bg-violet-700 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition-all cursor-pointer shadow-xs"
          >
            {t.closeBtn}
          </button>
        </div>

      </div>
    </div>
  );
};
