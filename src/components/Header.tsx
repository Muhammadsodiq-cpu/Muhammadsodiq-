import React, { useState } from 'react';
import { ChildProfile, GameTab } from '../types';
import { Language, ThemeMode, TRANSLATIONS } from '../utils/i18n';
import { soundManager } from '../utils/audio';
import { Volume2, VolumeX, Mic, MicOff, Users, Settings, Sun, Moon, Flame, Check, Globe } from 'lucide-react';

interface HeaderProps {
  profile: ChildProfile;
  activeTab: GameTab;
  language: Language;
  onSelectLanguage: (lang: Language) => void;
  theme: ThemeMode;
  onSelectTheme: (theme: ThemeMode) => void;
  onSelectTab: (tab: GameTab) => void;
  onUpdateProfile: (updated: Partial<ChildProfile>) => void;
  onOpenParentCorner: () => void;
  onOpenSettings: () => void;
}

const AVATARS = ['🦁', '🦊', '🐻', '🐰', '🐼', '🐱', '🐶', '🚀', '⭐', '🦄'];

export const Header: React.FC<HeaderProps> = ({
  profile,
  activeTab,
  language,
  onSelectLanguage,
  theme,
  onSelectTheme,
  onSelectTab,
  onUpdateProfile,
  onOpenParentCorner,
  onOpenSettings,
}) => {
  const t = TRANSLATIONS[language];
  const isDark = theme === 'dark';

  const [isMuted, setIsMuted] = useState(soundManager.getMuted());
  const [isVoiceOn, setIsVoiceOn] = useState(soundManager.getVoiceEnabled());
  const [isAvatarPickerOpen, setIsAvatarPickerOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [isEditingName, setIsEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(profile.name);

  const toggleSound = () => {
    const next = !isMuted;
    soundManager.setMuted(next);
    setIsMuted(next);
    if (!next) soundManager.playPop();
  };

  const toggleVoice = () => {
    const next = !isVoiceOn;
    soundManager.setVoiceEnabled(next);
    setIsVoiceOn(next);
    if (next) {
      const langCode = language === 'ru' ? 'ru-RU' : language === 'en' ? 'en-US' : 'uz-UZ';
      soundManager.speak(t.voiceOn, langCode);
    }
  };

  const toggleTheme = () => {
    soundManager.playPop();
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    onSelectTheme(nextTheme);
  };

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameInput.trim()) {
      onUpdateProfile({ name: nameInput.trim() });
    }
    setIsEditingName(false);
  };

  return (
    <header 
      className={`sticky top-0 z-40 backdrop-blur-md border-b-4 shadow-sm transition-colors duration-200 ${
        isDark 
          ? 'bg-slate-900/95 border-indigo-900/80 text-white' 
          : 'bg-white/95 border-indigo-200 text-slate-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3.5 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
        
        {/* Brand / Logo */}
        <button
          onClick={() => {
            soundManager.playPop();
            onSelectTab('home');
          }}
          className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
        >
          <div className="w-11 h-11 sm:w-12 sm:h-12 bg-orange-500 rounded-2xl flex items-center justify-center text-white text-xl sm:text-2xl font-black shadow-md transform -rotate-3 group-hover:rotate-0 transition-transform">
            NG
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className={`font-['Fredoka',sans-serif] font-black text-2xl sm:text-3xl tracking-tight ${isDark ? 'text-white' : 'text-indigo-900'}`}>
                Najot <span className="text-orange-500">Games</span>
              </span>
              <span className="bg-orange-100 text-orange-700 dark:bg-orange-950/80 dark:text-orange-300 text-[10px] sm:text-xs font-black px-2.5 py-0.5 rounded-full border border-orange-300 dark:border-orange-700 hidden sm:inline-block">
                {t.brandTagline}
              </span>
            </div>
            <p className={`text-[11px] sm:text-xs font-bold hidden sm:block ${isDark ? 'text-indigo-300' : 'text-indigo-600'}`}>
              {t.brandSubtitle}
            </p>
          </div>
        </button>

        {/* Quick Nav Links on Desktop */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-5">
          <button
            onClick={() => {
              soundManager.playPop();
              onSelectTab('alphabet');
            }}
            className={`text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'alphabet' 
                ? 'text-orange-500 font-black' 
                : isDark ? 'text-indigo-200 hover:text-orange-400' : 'text-indigo-600 hover:text-orange-500'
            }`}
          >
            {t.tabAlphabet}
          </button>
          <button
            onClick={() => {
              soundManager.playPop();
              onSelectTab('math');
            }}
            className={`text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'math' 
                ? 'text-orange-500 font-black' 
                : isDark ? 'text-indigo-200 hover:text-orange-400' : 'text-indigo-600 hover:text-orange-500'
            }`}
          >
            {t.tabMath}
          </button>
          <button
            onClick={() => {
              soundManager.playPop();
              onSelectTab('school-test');
            }}
            className={`text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'school-test' 
                ? 'text-orange-500 font-black' 
                : isDark ? 'text-indigo-200 hover:text-orange-400' : 'text-indigo-600 hover:text-orange-500'
            }`}
          >
            {t.tabSchoolTest}
          </button>
          <button
            onClick={() => {
              soundManager.playPop();
              onSelectTab('drawing');
            }}
            className={`text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'drawing' 
                ? 'text-orange-500 font-black' 
                : isDark ? 'text-indigo-200 hover:text-orange-400' : 'text-indigo-600 hover:text-orange-500'
            }`}
          >
            {t.tabDrawing}
          </button>
        </div>

        {/* Controls, Stats & Settings Bar */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          
          {/* Daily Streak */}
          <div 
            className="flex items-center gap-1.5 bg-orange-100 dark:bg-orange-950/60 border-2 border-orange-300 dark:border-orange-800 text-orange-800 dark:text-orange-300 px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-black shadow-xs"
            title={t.streakTooltip}
          >
            <Flame className="w-4 h-4 text-orange-500 fill-orange-500 animate-pulse" />
            <span>{profile.streakDays}</span>
            <span className="hidden md:inline font-bold text-[11px] text-orange-700 dark:text-orange-400">{t.streak}</span>
          </div>

          {/* Stars Counter */}
          <div 
            className="flex items-center gap-2 bg-yellow-100 dark:bg-yellow-950/60 border-2 border-yellow-300 dark:border-yellow-700 text-yellow-800 dark:text-yellow-300 px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-black shadow-sm"
            title={t.starsTooltip}
          >
            <span className="text-lg sm:text-xl">⭐</span>
            <span className="font-black text-yellow-700 dark:text-yellow-400 text-sm sm:text-base">{profile.stars}</span>
          </div>

          {/* Child Name & Avatar Card */}
          <div className="relative">
            <button
              onClick={() => setIsAvatarPickerOpen(!isAvatarPickerOpen)}
              className={`flex items-center gap-2 border-2 px-2 sm:px-3 py-1 rounded-2xl cursor-pointer transition-all shadow-xs ${
                isDark 
                  ? 'bg-slate-800 hover:bg-slate-700 border-indigo-800 text-white' 
                  : 'bg-indigo-50 hover:bg-indigo-100 border-indigo-200 text-indigo-950'
              }`}
              title={t.profileTooltip}
            >
              <div className="w-8 h-8 sm:w-9 sm:h-9 bg-purple-500 rounded-full border-2 border-white shadow-sm flex items-center justify-center text-lg sm:text-xl">
                {profile.avatar}
              </div>
              <div className="text-left hidden sm:block">
                <span className={`font-black text-xs sm:text-sm block leading-tight max-w-[90px] truncate ${isDark ? 'text-white' : 'text-indigo-950'}`}>
                  {profile.name}
                </span>
                <span className="text-[10px] text-orange-500 font-bold">
                  {profile.age} {t.yearsOld}
                </span>
              </div>
            </button>

            {/* Avatar & Name Picker Dropdown */}
            {isAvatarPickerOpen && (
              <div className={`absolute right-0 mt-2 w-72 rounded-3xl shadow-2xl border-4 p-4 z-50 animate-in fade-in zoom-in-95 ${
                isDark 
                  ? 'bg-slate-900 border-indigo-700 text-white' 
                  : 'bg-white border-indigo-200 text-slate-800'
              }`}>
                <div className={`flex items-center justify-between mb-3 pb-2 border-b-2 ${isDark ? 'border-slate-800' : 'border-indigo-100'}`}>
                  <span className={`font-black text-sm ${isDark ? 'text-white' : 'text-indigo-900'}`}>{t.childProfile}</span>
                  <button 
                    onClick={() => setIsAvatarPickerOpen(false)}
                    className="text-xs text-slate-400 hover:text-slate-200 p-1 font-bold"
                  >
                    ✕
                  </button>
                </div>

                {/* Name editing */}
                {isEditingName ? (
                  <form onSubmit={handleSaveName} className="mb-3">
                    <label className={`text-[11px] font-bold block mb-1 ${isDark ? 'text-indigo-300' : 'text-indigo-700'}`}>{t.enterName}</label>
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        value={nameInput}
                        onChange={(e) => setNameInput(e.target.value)}
                        className={`flex-1 border-2 border-orange-300 rounded-xl px-2.5 py-1 text-sm font-bold focus:outline-none focus:border-orange-500 ${
                          isDark ? 'bg-slate-800 text-white' : 'bg-white text-slate-800'
                        }`}
                        maxLength={15}
                        autoFocus
                      />
                      <button
                        type="submit"
                        className="bg-orange-500 hover:bg-orange-600 text-white p-1.5 rounded-xl font-bold"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className={`flex items-center justify-between border rounded-2xl p-2.5 mb-3 ${
                    isDark ? 'bg-slate-800/80 border-slate-700' : 'bg-indigo-50 border-indigo-100'
                  }`}>
                    <div>
                      <div className={`text-xs font-bold ${isDark ? 'text-indigo-300' : 'text-indigo-700'}`}>Ism:</div>
                      <div className={`text-sm font-black ${isDark ? 'text-white' : 'text-indigo-950'}`}>{profile.name}</div>
                    </div>
                    <button
                      onClick={() => setIsEditingName(true)}
                      className="text-xs text-orange-500 underline font-bold hover:text-orange-600 cursor-pointer"
                    >
                      {t.edit}
                    </button>
                  </div>
                )}

                {/* Age selector */}
                <div className="mb-3">
                  <label className={`text-[11px] font-bold block mb-1 ${isDark ? 'text-indigo-300' : 'text-indigo-700'}`}>{t.yourAge}</label>
                  <div className="flex gap-2">
                    {[4, 5, 6, 7].map((age) => (
                      <button
                        key={age}
                        type="button"
                        onClick={() => onUpdateProfile({ age })}
                        className={`flex-1 py-1 rounded-xl text-xs font-black transition-all cursor-pointer ${
                          profile.age === age
                            ? 'bg-orange-500 text-white shadow-xs'
                            : isDark ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-indigo-50 text-indigo-800 hover:bg-indigo-100'
                        }`}
                      >
                        {age} {t.yearsOld}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Avatar selection grid */}
                <div>
                  <label className={`text-[11px] font-bold block mb-1.5 ${isDark ? 'text-indigo-300' : 'text-indigo-700'}`}>{t.chooseHero}</label>
                  <div className="grid grid-cols-5 gap-2">
                    {AVATARS.map((av) => (
                      <button
                        key={av}
                        type="button"
                        onClick={() => {
                          soundManager.playPop();
                          onUpdateProfile({ avatar: av });
                        }}
                        className={`text-2xl p-1.5 rounded-2xl border-2 transition-transform hover:scale-110 cursor-pointer ${
                          profile.avatar === av
                            ? 'border-orange-500 bg-orange-100 dark:bg-orange-950/60 shadow-xs'
                            : isDark ? 'border-transparent hover:bg-slate-800' : 'border-transparent hover:bg-indigo-50'
                        }`}
                      >
                        {av}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick Language Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
              className={`p-2 rounded-2xl border-2 font-black text-xs transition-all cursor-pointer flex items-center gap-1 ${
                isDark 
                  ? 'bg-slate-800 border-indigo-800 text-indigo-200 hover:bg-slate-700' 
                  : 'bg-indigo-50 border-indigo-200 text-indigo-800 hover:bg-indigo-100'
              }`}
              title="Tilni o'zgartirish (Language)"
            >
              <span>{language === 'uz' ? '🇺🇿' : language === 'ru' ? '🇷🇺' : '🇬🇧'}</span>
              <span className="uppercase text-[11px] font-black hidden sm:inline">{language}</span>
            </button>

            {isLangMenuOpen && (
              <div className={`absolute right-0 mt-2 w-36 rounded-2xl shadow-xl border-2 p-1.5 z-50 animate-in fade-in zoom-in-95 ${
                isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-indigo-100 text-slate-800'
              }`}>
                <button
                  onClick={() => {
                    soundManager.playPop();
                    onSelectLanguage('uz');
                    setIsLangMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    language === 'uz' ? 'bg-orange-500 text-white' : isDark ? 'hover:bg-slate-800' : 'hover:bg-indigo-50'
                  }`}
                >
                  <span>🇺🇿</span>
                  <span>O'zbekcha</span>
                </button>
                <button
                  onClick={() => {
                    soundManager.playPop();
                    onSelectLanguage('ru');
                    setIsLangMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    language === 'ru' ? 'bg-orange-500 text-white' : isDark ? 'hover:bg-slate-800' : 'hover:bg-indigo-50'
                  }`}
                >
                  <span>🇷🇺</span>
                  <span>Русский</span>
                </button>
                <button
                  onClick={() => {
                    soundManager.playPop();
                    onSelectLanguage('en');
                    setIsLangMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    language === 'en' ? 'bg-orange-500 text-white' : isDark ? 'hover:bg-slate-800' : 'hover:bg-indigo-50'
                  }`}
                >
                  <span>🇬🇧</span>
                  <span>English</span>
                </button>
              </div>
            )}
          </div>

          {/* Quick Theme Toggle (Oq / Qora fon) */}
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-2xl border-2 transition-all cursor-pointer ${
              isDark
                ? 'bg-indigo-950/80 border-indigo-700 text-yellow-400 hover:bg-indigo-900'
                : 'bg-indigo-50 border-indigo-200 text-amber-600 hover:bg-indigo-100'
            }`}
            title={isDark ? t.themeLight : t.themeDark}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Sound Mute Toggle */}
          <button
            onClick={toggleSound}
            className={`p-2 rounded-2xl border-2 transition-all cursor-pointer hidden md:flex ${
              isMuted
                ? 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-400'
                : isDark ? 'bg-slate-800 border-indigo-800 text-indigo-300' : 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100'
            }`}
            title={isMuted ? t.soundOn : t.soundOff}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {/* Voice Narration Toggle */}
          <button
            onClick={toggleVoice}
            className={`p-2 rounded-2xl border-2 transition-all cursor-pointer hidden xl:flex ${
              isVoiceOn
                ? 'bg-emerald-100 dark:bg-emerald-950/70 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-400'
            }`}
            title={isVoiceOn ? t.voiceOn : t.voiceOff}
          >
            {isVoiceOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
          </button>

          {/* Settings Button */}
          <button
            onClick={() => {
              soundManager.playPop();
              onOpenSettings();
            }}
            className={`p-2 rounded-2xl border-2 transition-all cursor-pointer ${
              isDark 
                ? 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-orange-400' 
                : 'bg-orange-50 hover:bg-orange-100 border-orange-200 text-orange-600'
            }`}
            title={t.settingsTooltip}
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* Parent Zone Button */}
          <button
            onClick={() => {
              soundManager.playPop();
              onOpenParentCorner();
            }}
            className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold border-b-2 border-indigo-800 px-2.5 sm:px-3 py-1.5 rounded-2xl text-xs shadow-xs transition-all cursor-pointer"
            title={t.parentsCorner}
          >
            <Users className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">{t.parentsCorner}</span>
          </button>

        </div>
      </div>
    </header>
  );
};
