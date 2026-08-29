import React, { useState, useEffect } from 'react';
import { GameTab, ChildProfile } from './types';
import { loadProfile, saveProfile, addStars, unlockBadge, INITIAL_BADGES } from './utils/storage';
import { Language, ThemeMode, TRANSLATIONS } from './utils/i18n';
import { soundManager } from './utils/audio';

import { Header } from './components/Header';
import { NavTabs } from './components/NavTabs';
import { HomeDashboard } from './components/HomeDashboard';
import { AlphabetGame } from './components/games/AlphabetGame';
import { MathGame } from './components/games/MathGame';
import { ShapesColorsGame } from './components/games/ShapesColorsGame';
import { LogicMemoryGame } from './components/games/LogicMemoryGame';
import { SchoolQuiz } from './components/games/SchoolQuiz';
import { DrawingStudio } from './components/games/DrawingStudio';
import { RiddlesTales } from './components/games/RiddlesTales';
import { BolaTube } from './components/games/BolaTube';

import { RewardModal } from './components/RewardModal';
import { CertificateModal } from './components/CertificateModal';
import { ParentDashboard } from './components/ParentDashboard';
import { SettingsModal } from './components/SettingsModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<GameTab>('home');
  const [profile, setProfile] = useState<ChildProfile>(loadProfile);

  // Settings State: Language & Theme
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('najot_lang');
    return (saved === 'ru' || saved === 'en' || saved === 'uz') ? (saved as Language) : 'uz';
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('najot_theme');
    return (saved === 'dark' || saved === 'light') ? (saved as ThemeMode) : 'light';
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isParentCornerOpen, setIsParentCornerOpen] = useState(false);

  // Reward Modal State
  const [rewardState, setRewardState] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    starsEarned: number;
    badge?: {
      title: string;
      icon: string;
      description: string;
    };
  }>({
    isOpen: false,
    title: '',
    message: '',
    starsEarned: 0,
  });

  // Certificate Modal State
  const [certState, setCertState] = useState<{
    isOpen: boolean;
    score: number;
    total: number;
  }>({
    isOpen: false,
    score: 10,
    total: 10,
  });

  // Save language & theme preferences
  const handleSelectLanguage = (newLang: Language) => {
    setLanguage(newLang);
    localStorage.setItem('najot_lang', newLang);
  };

  const handleSelectTheme = (newTheme: ThemeMode) => {
    setTheme(newTheme);
    localStorage.setItem('najot_theme', newTheme);
  };

  // Toggle theme directly (e.g. from header quick toggle button)
  const handleToggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    handleSelectTheme(nextTheme);
  };

  const handleUpdateProfile = (updated: Partial<ChildProfile>) => {
    const newProfile = { ...profile, ...updated };
    setProfile(newProfile);
    saveProfile(newProfile);
  };

  const handleResetProgress = () => {
    localStorage.removeItem('najot_child_profile');
    const fresh = loadProfile();
    setProfile(fresh);
  };

  const handleWinStars = (count: number, badgeId?: string) => {
    const updated = addStars(count);
    let unlockedBadgeInfo = undefined;

    if (badgeId) {
      const { profile: withBadge, isNew } = unlockBadge(badgeId);
      if (isNew) {
        const found = INITIAL_BADGES.find(b => b.id === badgeId);
        if (found) {
          unlockedBadgeInfo = found;
        }
      }
      setProfile(withBadge);
    } else {
      setProfile(updated);
    }

    const t = TRANSLATIONS[language];

    // Trigger celebration dialog for big wins or badges
    if (count >= 3 || unlockedBadgeInfo) {
      setRewardState({
        isOpen: true,
        title: unlockedBadgeInfo ? (language === 'ru' ? 'Новая Медаль Получена!' : language === 'en' ? 'New Badge Unlocked!' : 'Yangi Medal Qo\'lga Kiritildi!') : t.congrats,
        message: unlockedBadgeInfo
          ? `"${unlockedBadgeInfo.title}" — ${unlockedBadgeInfo.description}`
          : t.greatJob,
        starsEarned: count,
        badge: unlockedBadgeInfo,
      });
    }
  };

  const handleOpenCertificate = (score: number, total: number) => {
    setCertState({
      isOpen: true,
      score,
      total,
    });
  };

  const isDark = theme === 'dark';

  return (
    <div 
      className={`min-h-screen flex flex-col font-['Nunito',sans-serif] transition-colors duration-300 ${
        isDark 
          ? 'bg-slate-950 text-slate-100' 
          : 'bg-[#f0f4ff] text-slate-800'
      }`}
    >
      
      {/* Top Header with Language & Theme Controls */}
      <Header
        profile={profile}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onUpdateProfile={handleUpdateProfile}
        onOpenParentCorner={() => setIsParentCornerOpen(true)}
        language={language}
        onSelectLanguage={handleSelectLanguage}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      {/* Primary Category Navigation */}
      <NavTabs 
        activeTab={activeTab} 
        onSelectTab={setActiveTab} 
        language={language}
        theme={theme}
      />

      {/* Main Content View Container */}
      <main className="flex-1 py-4 sm:py-6">
        {activeTab === 'home' && (
          <HomeDashboard
            profile={profile}
            language={language}
            theme={theme}
            onSelectTab={setActiveTab}
            onOpenCertificate={handleOpenCertificate}
          />
        )}

        {activeTab === 'alphabet' && (
          <AlphabetGame 
            onWinStars={handleWinStars} 
            language={language}
            theme={theme}
          />
        )}

        {activeTab === 'math' && (
          <MathGame onWinStars={handleWinStars} />
        )}

        {activeTab === 'shapes-colors' && (
          <ShapesColorsGame onWinStars={handleWinStars} />
        )}

        {activeTab === 'logic-memory' && (
          <LogicMemoryGame onWinStars={handleWinStars} />
        )}

        {activeTab === 'school-test' && (
          <SchoolQuiz
            childName={profile.name}
            childAge={profile.age}
            onWinStars={handleWinStars}
            onOpenCertificate={handleOpenCertificate}
          />
        )}

        {activeTab === 'drawing' && (
          <DrawingStudio onWinStars={handleWinStars} />
        )}

        {activeTab === 'riddles-tales' && (
          <RiddlesTales onWinStars={handleWinStars} />
        )}

        {activeTab === 'bolatube' && (
          <BolaTube 
            onWinStars={handleWinStars} 
            language={language}
            theme={theme}
            onBackToHome={() => setActiveTab('home')}
          />
        )}
      </main>

      {/* Friendly Bottom Footer */}
      <footer 
        className={`border-t-2 py-4 px-4 text-center text-xs font-semibold space-y-1 transition-colors duration-200 ${
          isDark 
            ? 'bg-slate-900 border-slate-800 text-slate-400' 
            : 'bg-white border-indigo-100 text-indigo-900/70'
        }`}
      >
        <div className={`flex items-center justify-center gap-1 font-bold ${isDark ? 'text-slate-200' : 'text-indigo-950'}`}>
          <span>🎮 Najot Games</span>
          <span>•</span>
          <span>
            {language === 'ru' 
              ? 'Обучающие игры и тесты для дошкольников' 
              : language === 'en' 
              ? 'Educational games & tests for school readiness' 
              : 'Maktabga tayyorgarlik ta\'limiy platformasi'}
          </span>
        </div>
        <p className={isDark ? 'text-slate-500' : 'text-slate-400'}>
          {language === 'ru'
            ? `Безопасный и весёлый мир знаний для детей • ${new Date().getFullYear()}`
            : language === 'en'
            ? `Safe, fun and playful world of knowledge for kids • ${new Date().getFullYear()}`
            : `Bolajonlar uchun xavfsiz, o'yinli va quvnoq bilimlar olami • ${new Date().getFullYear()}`}
        </p>
      </footer>

      {/* Reward & Badge Celebration Modal */}
      <RewardModal
        isOpen={rewardState.isOpen}
        onClose={() => setRewardState(prev => ({ ...prev, isOpen: false }))}
        language={language}
        theme={theme}
        title={rewardState.title}
        message={rewardState.message}
        starsEarned={rewardState.starsEarned}
        badge={rewardState.badge}
      />

      {/* Printable Certificate Modal */}
      <CertificateModal
        isOpen={certState.isOpen}
        onClose={() => setCertState(prev => ({ ...prev, isOpen: false }))}
        language={language}
        theme={theme}
        childName={profile.name}
        childAge={profile.age}
        score={certState.score}
        total={certState.total}
      />

      {/* Parent Dashboard Modal */}
      <ParentDashboard
        isOpen={isParentCornerOpen}
        onClose={() => setIsParentCornerOpen(false)}
        language={language}
        theme={theme}
        profile={profile}
      />

      {/* Global Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        language={language}
        onSelectLanguage={handleSelectLanguage}
        theme={theme}
        onSelectTheme={handleSelectTheme}
        profile={profile}
        onUpdateProfile={handleUpdateProfile}
        onResetProgress={handleResetProgress}
      />

    </div>
  );
}
