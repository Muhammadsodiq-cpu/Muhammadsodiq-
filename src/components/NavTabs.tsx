import React from 'react';
import { GameTab } from '../types';
import { Language, ThemeMode, TRANSLATIONS } from '../utils/i18n';
import { soundManager } from '../utils/audio';

interface NavTabsProps {
  activeTab: GameTab;
  onSelectTab: (tab: GameTab) => void;
  language: Language;
  theme: ThemeMode;
}

export const NavTabs: React.FC<NavTabsProps> = ({ 
  activeTab, 
  onSelectTab, 
  language, 
  theme 
}) => {
  const t = TRANSLATIONS[language];
  const isDark = theme === 'dark';

  const tabsConfig = [
    {
      id: 'alphabet' as GameTab,
      title: t.tabAlphabet,
      subtitle: t.tabAlphabetSub,
      icon: '🔤',
      gradient: 'from-red-500 to-rose-600',
      borderColor: 'border-b-4 border-red-700',
      textColor: 'text-red-700'
    },
    {
      id: 'math' as GameTab,
      title: t.tabMath,
      subtitle: t.tabMathSub,
      icon: '🔢',
      gradient: 'from-green-500 to-emerald-600',
      borderColor: 'border-b-4 border-green-700',
      textColor: 'text-green-700'
    },
    {
      id: 'shapes-colors' as GameTab,
      title: t.tabShapes,
      subtitle: t.tabShapesSub,
      icon: '🎨',
      gradient: 'from-purple-500 to-indigo-600',
      borderColor: 'border-b-4 border-purple-700',
      textColor: 'text-purple-700'
    },
    {
      id: 'logic-memory' as GameTab,
      title: t.tabLogic,
      subtitle: t.tabLogicSub,
      icon: '🧠',
      gradient: 'from-indigo-500 to-blue-600',
      borderColor: 'border-b-4 border-indigo-700',
      textColor: 'text-indigo-700'
    },
    {
      id: 'school-test' as GameTab,
      title: t.tabSchoolTest,
      subtitle: t.tabSchoolTestSub,
      icon: '🏆',
      gradient: 'from-amber-500 to-yellow-500',
      borderColor: 'border-b-4 border-yellow-700',
      textColor: 'text-yellow-800'
    },
    {
      id: 'drawing' as GameTab,
      title: t.tabDrawing,
      subtitle: t.tabDrawingSub,
      icon: '🖌️',
      gradient: 'from-pink-500 to-rose-500',
      borderColor: 'border-b-4 border-pink-700',
      textColor: 'text-pink-700'
    },
    {
      id: 'riddles-tales' as GameTab,
      title: t.tabRiddles,
      subtitle: t.tabRiddlesSub,
      icon: '📖',
      gradient: 'from-cyan-500 to-blue-600',
      borderColor: 'border-b-4 border-cyan-700',
      textColor: 'text-cyan-800'
    },
    {
      id: 'bolatube' as GameTab,
      title: t.tabBolaTube || 'BolaTube',
      subtitle: t.tabBolaTubeSub || 'Bek va Lola multfilmlari',
      icon: '📺',
      gradient: 'from-red-600 to-rose-600',
      borderColor: 'border-b-4 border-red-800',
      textColor: 'text-red-700'
    }
  ];

  return (
    <div 
      className={`w-full border-b-2 py-2.5 px-3 sm:px-6 transition-colors duration-200 ${
        isDark 
          ? 'bg-slate-900/80 backdrop-blur-md border-slate-800' 
          : 'bg-white/70 backdrop-blur-md border-indigo-100'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1 pt-0.5">
        
        {/* Home icon button */}
        <button
          onClick={() => {
            soundManager.playPop();
            onSelectTab('home');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm whitespace-nowrap transition-all shrink-0 cursor-pointer ${
            activeTab === 'home'
              ? 'bg-orange-500 text-white shadow-md border-b-4 border-orange-700 scale-102'
              : isDark
                ? 'bg-slate-800 text-slate-200 hover:bg-slate-700 border-2 border-slate-700'
                : 'bg-white text-indigo-900 hover:bg-indigo-50 border-2 border-indigo-100 hover:border-indigo-300'
          }`}
        >
          <span>🏠</span>
          <span>{t.tabHome}</span>
        </button>

        {/* Categories */}
        {tabsConfig.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                soundManager.playPop();
                onSelectTab(tab.id);
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm whitespace-nowrap transition-all shrink-0 cursor-pointer ${
                isActive
                  ? `bg-gradient-to-r ${tab.gradient} text-white shadow-md scale-102 ${tab.borderColor}`
                  : isDark
                    ? 'bg-slate-800 text-slate-200 hover:bg-slate-700 border-2 border-slate-700'
                    : 'bg-white text-indigo-900 hover:bg-indigo-50 border-2 border-indigo-100 hover:border-indigo-300'
              }`}
            >
              <span className="text-base sm:text-lg">{tab.icon}</span>
              <span>{tab.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
