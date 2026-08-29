import React, { useState } from 'react';
import { ChildProfile } from '../types';
import { Language, ThemeMode, TRANSLATIONS } from '../utils/i18n';
import { soundManager } from '../utils/audio';
import { Settings, Globe, Sun, Moon, Volume2, VolumeX, Mic, MicOff, RefreshCw, Check, X, Sparkles } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onSelectLanguage: (lang: Language) => void;
  theme: ThemeMode;
  onSelectTheme: (theme: ThemeMode) => void;
  profile: ChildProfile;
  onUpdateProfile: (updated: Partial<ChildProfile>) => void;
  onResetProgress: () => void;
}

const AVATARS = ['🦁', '🦊', '🐻', '🐰', '🐼', '🐱', '🐶', '🚀', '⭐', '🦄'];

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  language,
  onSelectLanguage,
  theme,
  onSelectTheme,
  profile,
  onUpdateProfile,
  onResetProgress,
}) => {
  if (!isOpen) return null;

  const t = TRANSLATIONS[language];
  const isDark = theme === 'dark';

  const [isMuted, setIsMuted] = useState(soundManager.getMuted());
  const [isVoiceOn, setIsVoiceOn] = useState(soundManager.getVoiceEnabled());
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [activeTab, setActiveTab] = useState<'general' | 'theme' | 'profile'>('general');

  const triggerToast = () => {
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  const handleLanguageChange = (lang: Language) => {
    soundManager.playPop();
    onSelectLanguage(lang);
    triggerToast();
    
    // Announce in chosen language
    const sample = TRANSLATIONS[lang].testVoiceSample;
    const langCode = lang === 'ru' ? 'ru-RU' : lang === 'en' ? 'en-US' : 'uz-UZ';
    soundManager.speak(sample, langCode);
  };

  const handleThemeChange = (newTheme: ThemeMode) => {
    soundManager.playPop();
    onSelectTheme(newTheme);
    triggerToast();
  };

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

  const handleTestVoice = () => {
    soundManager.playStar();
    const langCode = language === 'ru' ? 'ru-RU' : language === 'en' ? 'en-US' : 'uz-UZ';
    soundManager.speak(t.testVoiceSample, langCode);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className={`w-full max-w-2xl rounded-3xl shadow-2xl border-4 overflow-hidden transition-colors duration-200 flex flex-col max-h-[90vh] ${
          isDark 
            ? 'bg-slate-900 border-indigo-500/50 text-slate-100' 
            : 'bg-white border-indigo-200 text-slate-800'
        }`}
      >
        
        {/* Modal Top Header */}
        <div 
          className={`p-4 sm:p-6 flex items-center justify-between border-b-2 ${
            isDark ? 'bg-slate-800/80 border-slate-700' : 'bg-indigo-50/80 border-indigo-100'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-500 rounded-2xl flex items-center justify-center text-white text-xl sm:text-2xl shadow-md transform -rotate-3">
              <Settings className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <h2 className={`font-['Fredoka',sans-serif] text-xl sm:text-2xl font-black ${isDark ? 'text-white' : 'text-indigo-950'}`}>
                {t.settingsTitle}
              </h2>
              <p className={`text-xs sm:text-sm font-semibold ${isDark ? 'text-indigo-300' : 'text-indigo-700'}`}>
                {t.settingsDesc}
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              soundManager.playPop();
              onClose();
            }}
            className={`p-2 rounded-2xl border-2 cursor-pointer transition-transform hover:scale-105 ${
              isDark 
                ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700' 
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
            title={t.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Settings Navigation Tabs */}
        <div className={`flex border-b px-4 pt-2 gap-2 ${isDark ? 'border-slate-800 bg-slate-900' : 'border-indigo-100 bg-slate-50'}`}>
          <button
            onClick={() => {
              soundManager.playPop();
              setActiveTab('general');
            }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-t-2xl font-black text-xs sm:text-sm transition-all border-b-4 ${
              activeTab === 'general'
                ? isDark 
                  ? 'border-orange-500 text-orange-400 bg-slate-800' 
                  : 'border-orange-500 text-orange-600 bg-white'
                : isDark ? 'border-transparent text-slate-400 hover:text-slate-200' : 'border-transparent text-slate-500 hover:text-indigo-900'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>{t.languageSection.split(' ')[0]} & {t.audioSection.split(' ')[0]}</span>
          </button>

          <button
            onClick={() => {
              soundManager.playPop();
              setActiveTab('theme');
            }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-t-2xl font-black text-xs sm:text-sm transition-all border-b-4 ${
              activeTab === 'theme'
                ? isDark 
                  ? 'border-orange-500 text-orange-400 bg-slate-800' 
                  : 'border-orange-500 text-orange-600 bg-white'
                : isDark ? 'border-transparent text-slate-400 hover:text-slate-200' : 'border-transparent text-slate-500 hover:text-indigo-900'
            }`}
          >
            {isDark ? <Moon className="w-4 h-4 text-indigo-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
            <span>{t.themeSection}</span>
          </button>

          <button
            onClick={() => {
              soundManager.playPop();
              setActiveTab('profile');
            }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-t-2xl font-black text-xs sm:text-sm transition-all border-b-4 ${
              activeTab === 'profile'
                ? isDark 
                  ? 'border-orange-500 text-orange-400 bg-slate-800' 
                  : 'border-orange-500 text-orange-600 bg-white'
                : isDark ? 'border-transparent text-slate-400 hover:text-slate-200' : 'border-transparent text-slate-500 hover:text-indigo-900'
            }`}
          >
            <span>{profile.avatar}</span>
            <span>{t.childProfile}</span>
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* TAB 1: GENERAL (Language & Audio) */}
          {activeTab === 'general' && (
            <div className="space-y-6">
              
              {/* Language Selection */}
              <div>
                <label className={`block font-black text-sm mb-3 flex items-center gap-2 ${isDark ? 'text-indigo-300' : 'text-indigo-950'}`}>
                  <Globe className="w-4 h-4 text-orange-500" />
                  <span>{t.languageSection}</span>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  
                  {/* Uzbek */}
                  <button
                    onClick={() => handleLanguageChange('uz')}
                    className={`p-3.5 rounded-2xl border-2 flex items-center gap-3 transition-all cursor-pointer text-left ${
                      language === 'uz'
                        ? 'border-orange-500 bg-orange-500/10 text-orange-500 ring-2 ring-orange-500/30'
                        : isDark ? 'border-slate-700 bg-slate-800 hover:border-slate-600' : 'border-slate-200 bg-white hover:border-indigo-300'
                    }`}
                  >
                    <span className="text-3xl">🇺🇿</span>
                    <div>
                      <div className="font-black text-sm">O'zbekcha</div>
                      <div className={`text-[11px] font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        Lotin alifbosi
                      </div>
                    </div>
                    {language === 'uz' && <Check className="w-5 h-5 ml-auto text-orange-500 font-black" />}
                  </button>

                  {/* Russian */}
                  <button
                    onClick={() => handleLanguageChange('ru')}
                    className={`p-3.5 rounded-2xl border-2 flex items-center gap-3 transition-all cursor-pointer text-left ${
                      language === 'ru'
                        ? 'border-orange-500 bg-orange-500/10 text-orange-500 ring-2 ring-orange-500/30'
                        : isDark ? 'border-slate-700 bg-slate-800 hover:border-slate-600' : 'border-slate-200 bg-white hover:border-indigo-300'
                    }`}
                  >
                    <span className="text-3xl">🇷🇺</span>
                    <div>
                      <div className="font-black text-sm">Русский</div>
                      <div className={`text-[11px] font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        Русский язык
                      </div>
                    </div>
                    {language === 'ru' && <Check className="w-5 h-5 ml-auto text-orange-500 font-black" />}
                  </button>

                  {/* English */}
                  <button
                    onClick={() => handleLanguageChange('en')}
                    className={`p-3.5 rounded-2xl border-2 flex items-center gap-3 transition-all cursor-pointer text-left ${
                      language === 'en'
                        ? 'border-orange-500 bg-orange-500/10 text-orange-500 ring-2 ring-orange-500/30'
                        : isDark ? 'border-slate-700 bg-slate-800 hover:border-slate-600' : 'border-slate-200 bg-white hover:border-indigo-300'
                    }`}
                  >
                    <span className="text-3xl">🇬🇧</span>
                    <div>
                      <div className="font-black text-sm">English</div>
                      <div className={`text-[11px] font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        Kids phonics & ABC
                      </div>
                    </div>
                    {language === 'en' && <Check className="w-5 h-5 ml-auto text-orange-500 font-black" />}
                  </button>

                </div>
              </div>

              {/* Audio & Voice Narration Section */}
              <div className={`p-4 sm:p-5 rounded-2xl border-2 ${isDark ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-indigo-100'}`}>
                <h3 className={`font-black text-sm mb-3.5 flex items-center gap-2 ${isDark ? 'text-indigo-300' : 'text-indigo-950'}`}>
                  <Volume2 className="w-4 h-4 text-orange-500" />
                  <span>{t.audioSection}</span>
                </h3>

                <div className="space-y-3">
                  
                  {/* Sound FX Toggle */}
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/70 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center gap-2.5">
                      {isMuted ? <VolumeX className="w-5 h-5 text-slate-400" /> : <Volume2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />}
                      <span className="text-xs sm:text-sm font-bold">{t.soundEffects}</span>
                    </div>
                    <button
                      onClick={toggleSound}
                      className={`px-3 py-1.5 rounded-full text-xs font-black transition-all cursor-pointer ${
                        !isMuted 
                          ? 'bg-emerald-500 text-white shadow-xs' 
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                      }`}
                    >
                      {!isMuted ? 'ON' : 'OFF'}
                    </button>
                  </div>

                  {/* Voice Reading Toggle */}
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/70 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center gap-2.5">
                      {isVoiceOn ? <Mic className="w-5 h-5 text-emerald-600 dark:text-emerald-400" /> : <MicOff className="w-5 h-5 text-slate-400" />}
                      <span className="text-xs sm:text-sm font-bold">{t.voiceAssistant}</span>
                    </div>
                    <button
                      onClick={toggleVoice}
                      className={`px-3 py-1.5 rounded-full text-xs font-black transition-all cursor-pointer ${
                        isVoiceOn 
                          ? 'bg-emerald-500 text-white shadow-xs' 
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                      }`}
                    >
                      {isVoiceOn ? 'ON' : 'OFF'}
                    </button>
                  </div>

                  {/* Test Voice Button */}
                  <div className="pt-2">
                    <button
                      onClick={handleTestVoice}
                      className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs sm:text-sm transition-all shadow-xs cursor-pointer flex items-center justify-center gap-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>{t.testVoiceBtn}</span>
                    </button>
                  </div>

                </div>
              </div>

            </div>
          )}

          {/* TAB 2: THEME & BACKGROUND (Light / Dark) */}
          {activeTab === 'theme' && (
            <div className="space-y-6">
              <div>
                <label className={`block font-black text-sm mb-3 flex items-center gap-2 ${isDark ? 'text-indigo-300' : 'text-indigo-950'}`}>
                  <span>🎨</span>
                  <span>{t.themeSection}</span>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Light Mode Card (Oq fon) */}
                  <button
                    onClick={() => handleThemeChange('light')}
                    className={`p-5 rounded-3xl border-4 text-left transition-all cursor-pointer group relative overflow-hidden ${
                      theme === 'light'
                        ? 'border-orange-500 ring-4 ring-orange-500/20 bg-white text-slate-900 shadow-xl'
                        : 'border-slate-200 dark:border-slate-700 bg-white text-slate-800 hover:border-orange-300 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-amber-100 border-2 border-amber-300 text-amber-600 flex items-center justify-center text-2xl shadow-sm">
                        ☀️
                      </div>
                      {theme === 'light' && (
                        <span className="bg-orange-500 text-white font-black text-xs px-3 py-1 rounded-full shadow-xs">
                          Faol ✓
                        </span>
                      )}
                    </div>

                    <h4 className="font-['Fredoka',sans-serif] text-lg font-black text-indigo-950 mb-1">
                      {t.themeLight}
                    </h4>
                    <p className="text-xs font-semibold text-slate-500 mb-4">
                      {t.themeLightDesc}
                    </p>

                    {/* Preview Badge */}
                    <div className="bg-[#f0f4ff] rounded-2xl p-3 border border-indigo-100 flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg bg-orange-500 text-white flex items-center justify-center text-xs font-black">
                        NG
                      </div>
                      <div className="h-2 bg-indigo-200 rounded-full w-24"></div>
                    </div>
                  </button>

                  {/* Dark Mode Card (Qora fon) */}
                  <button
                    onClick={() => handleThemeChange('dark')}
                    className={`p-5 rounded-3xl border-4 text-left transition-all cursor-pointer group relative overflow-hidden ${
                      theme === 'dark'
                        ? 'border-orange-500 ring-4 ring-orange-500/20 bg-slate-900 text-white shadow-xl'
                        : 'border-slate-700 bg-slate-900 text-slate-200 hover:border-orange-400 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-indigo-900/80 border-2 border-indigo-500 text-indigo-300 flex items-center justify-center text-2xl shadow-sm">
                        🌙
                      </div>
                      {theme === 'dark' && (
                        <span className="bg-orange-500 text-white font-black text-xs px-3 py-1 rounded-full shadow-xs">
                          Faol ✓
                        </span>
                      )}
                    </div>

                    <h4 className="font-['Fredoka',sans-serif] text-lg font-black text-white mb-1">
                      {t.themeDark}
                    </h4>
                    <p className="text-xs font-semibold text-indigo-200 mb-4">
                      {t.themeDarkDesc}
                    </p>

                    {/* Dark Preview Badge */}
                    <div className="bg-slate-950 rounded-2xl p-3 border border-slate-800 flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg bg-orange-500 text-white flex items-center justify-center text-xs font-black">
                        NG
                      </div>
                      <div className="h-2 bg-indigo-800 rounded-full w-24"></div>
                    </div>
                  </button>

                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PROFILE (Name, age, avatars, reset) */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              
              {/* Age Selection */}
              <div>
                <label className={`block font-black text-sm mb-2 ${isDark ? 'text-indigo-300' : 'text-indigo-950'}`}>
                  {t.yourAge}
                </label>
                <div className="grid grid-cols-4 gap-2.5">
                  {[4, 5, 6, 7].map((a) => (
                    <button
                      key={a}
                      type="button"
                      onClick={() => {
                        soundManager.playPop();
                        onUpdateProfile({ age: a });
                      }}
                      className={`py-3 rounded-2xl text-sm font-black transition-all cursor-pointer ${
                        profile.age === a
                          ? 'bg-orange-500 text-white shadow-md border-b-4 border-orange-700'
                          : isDark ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-indigo-50 text-indigo-900 hover:bg-indigo-100'
                      }`}
                    >
                      {a} {t.yearsOld}
                    </button>
                  ))}
                </div>
              </div>

              {/* Avatar Picker */}
              <div>
                <label className={`block font-black text-sm mb-2 ${isDark ? 'text-indigo-300' : 'text-indigo-950'}`}>
                  {t.chooseHero}
                </label>
                <div className="grid grid-cols-5 gap-2.5">
                  {AVATARS.map((av) => (
                    <button
                      key={av}
                      type="button"
                      onClick={() => {
                        soundManager.playPop();
                        onUpdateProfile({ avatar: av });
                      }}
                      className={`text-3xl p-3 rounded-2xl border-2 transition-transform hover:scale-110 cursor-pointer ${
                        profile.avatar === av
                          ? 'border-orange-500 bg-orange-100 dark:bg-orange-950/40 shadow-sm'
                          : isDark ? 'border-slate-800 hover:bg-slate-800' : 'border-transparent hover:bg-indigo-50'
                      }`}
                    >
                      {av}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reset Section */}
              <div className={`p-4 sm:p-5 rounded-2xl border-2 ${isDark ? 'bg-rose-950/20 border-rose-900/40' : 'bg-rose-50 border-rose-200'}`}>
                <h4 className="font-black text-sm text-rose-600 dark:text-rose-400 mb-1 flex items-center gap-1.5">
                  <RefreshCw className="w-4 h-4" />
                  <span>{t.resetSection}</span>
                </h4>
                <p className={`text-xs mb-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {t.resetDesc}
                </p>

                {showResetConfirm ? (
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-rose-500">
                      {t.resetConfirm}
                    </p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          soundManager.playPop();
                          onResetProgress();
                          setShowResetConfirm(false);
                          triggerToast();
                        }}
                        className="bg-rose-600 hover:bg-rose-700 text-white font-black text-xs py-2 px-4 rounded-xl cursor-pointer"
                      >
                        Ha, tozalash
                      </button>
                      <button
                        onClick={() => setShowResetConfirm(false)}
                        className={`text-xs py-2 px-4 rounded-xl font-bold ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-200 text-slate-700'}`}
                      >
                        Bekor qilish
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => setShowResetConfirm(true)}
                    className="bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-300 dark:border-rose-800 font-bold text-xs py-2 px-4 rounded-xl cursor-pointer"
                  >
                    {t.resetBtn}
                  </button>
                )}
              </div>

            </div>
          )}

        </div>

        {/* Bottom Actions */}
        <div className={`p-4 sm:p-5 border-t flex items-center justify-between ${isDark ? 'border-slate-800 bg-slate-900' : 'border-indigo-100 bg-slate-50'}`}>
          <div className="flex items-center gap-2">
            {savedToast && (
              <span className="inline-flex items-center gap-1 text-xs font-black text-emerald-500 bg-emerald-100 dark:bg-emerald-950/40 px-3 py-1 rounded-full animate-in fade-in">
                <Check className="w-3.5 h-3.5" />
                <span>{t.savedNotification}</span>
              </span>
            )}
          </div>

          <button
            onClick={() => {
              soundManager.playPop();
              onClose();
            }}
            className="bg-orange-500 hover:bg-orange-600 text-white font-black py-2.5 px-6 rounded-2xl shadow-md border-b-4 border-orange-700 cursor-pointer text-sm"
          >
            {t.save}
          </button>
        </div>

      </div>
    </div>
  );
};
