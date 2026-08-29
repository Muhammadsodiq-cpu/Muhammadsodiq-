import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { soundManager } from '../utils/audio';
import { Language, ThemeMode, TRANSLATIONS } from '../utils/i18n';
import { Sparkles, ArrowRight } from 'lucide-react';

interface RewardModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  theme: ThemeMode;
  title: string;
  message: string;
  starsEarned: number;
  badge?: {
    title: string;
    icon: string;
    description: string;
  };
}

export const RewardModal: React.FC<RewardModalProps> = ({
  isOpen,
  onClose,
  language,
  theme,
  title,
  message,
  starsEarned,
  badge,
}) => {
  const t = TRANSLATIONS[language];
  const isDark = theme === 'dark';

  useEffect(() => {
    if (isOpen) {
      soundManager.playFanfare();
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {
        // confetti fallback
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in">
      <div 
        className={`rounded-3xl border-4 shadow-2xl p-6 sm:p-8 max-w-md w-full text-center relative overflow-hidden transform animate-in zoom-in-90 duration-200 ${
          isDark 
            ? 'bg-gradient-to-b from-slate-900 to-indigo-950 border-amber-400 text-white' 
            : 'bg-gradient-to-b from-white to-amber-50 border-amber-300 text-slate-800'
        }`}
      >
        
        {/* Decorative background glow */}
        <div className="absolute -top-16 -right-16 w-36 h-36 bg-yellow-300/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-36 h-36 bg-orange-300/20 rounded-full blur-2xl pointer-events-none" />

        {/* Big Icon */}
        <div className="relative inline-block mb-3">
          <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-tr from-amber-400 to-yellow-300 rounded-3xl flex items-center justify-center text-4xl sm:text-5xl shadow-lg shadow-amber-300/50 mx-auto animate-bounce">
            {badge ? badge.icon : '🏆'}
          </div>
          <Sparkles className="w-6 h-6 text-amber-400 absolute -top-2 -right-2 animate-spin duration-1000" />
        </div>

        {/* Title & Message */}
        <h2 className={`font-['Fredoka',sans-serif] text-2xl sm:text-3xl font-extrabold mb-2 ${isDark ? 'text-yellow-300' : 'text-amber-900'}`}>
          {title || t.congrats}
        </h2>
        <p className={`text-sm sm:text-base font-semibold mb-4 leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-600'}`}>
          {message || t.greatJob}
        </p>

        {/* Stars Earned */}
        {starsEarned > 0 && (
          <div className="inline-flex items-center gap-2 bg-yellow-100 dark:bg-yellow-950/80 border-2 border-yellow-400 dark:border-yellow-600 text-yellow-900 dark:text-yellow-200 px-4 py-2 rounded-2xl font-black text-lg mb-4 shadow-sm">
            <span className="text-2xl">⭐</span>
            <span>+{starsEarned} {t.starsWon}!</span>
          </div>
        )}

        {/* Badge Unlocked Notification */}
        {badge && (
          <div className={`border-2 rounded-2xl p-3.5 mb-5 text-left flex items-center gap-3 ${
            isDark ? 'bg-slate-800/80 border-amber-500/50' : 'bg-white/80 border-amber-200'
          }`}>
            <div className="text-3xl p-2 bg-amber-100 dark:bg-amber-950/60 rounded-xl">{badge.icon}</div>
            <div>
              <div className="text-xs font-bold text-amber-500 uppercase tracking-wide">
                {t.recentAchievement}
              </div>
              <div className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-800'}`}>{badge.title}</div>
              <div className={`text-xs ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>{badge.description}</div>
            </div>
          </div>
        )}

        {/* Action Button */}
        <button
          onClick={() => {
            soundManager.playPop();
            onClose();
          }}
          className="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-base sm:text-lg py-3.5 px-6 rounded-2xl shadow-lg shadow-amber-500/30 flex items-center justify-center gap-2 transition-all transform hover:scale-102 cursor-pointer border-b-4 border-amber-700"
        >
          <span>{t.continueBtn}</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
