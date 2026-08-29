import React, { useState } from 'react';
import { RIDDLES_DATA, TALES_DATA } from '../../data/riddlesTalesData';
import { soundManager } from '../../utils/audio';
import { Volume2, Sparkles, CheckCircle2, RotateCcw, ArrowRight, ArrowLeft, BookOpen, HelpCircle, Star } from 'lucide-react';

interface RiddlesTalesProps {
  onWinStars: (count: number) => void;
}

type SubTab = 'riddles' | 'tales';

export const RiddlesTales: React.FC<RiddlesTalesProps> = ({ onWinStars }) => {
  const [subTab, setSubTab] = useState<SubTab>('riddles');

  // Riddles State
  const [riddleIndex, setRiddleIndex] = useState(0);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Tales State
  const [selectedTaleIndex, setSelectedTaleIndex] = useState(0);
  const [talePage, setTalePage] = useState(0);

  const currentRiddle = RIDDLES_DATA[riddleIndex % RIDDLES_DATA.length];
  const currentTale = TALES_DATA[selectedTaleIndex % TALES_DATA.length];

  const handleRevealAnswer = () => {
    if (!isAnswerRevealed) {
      soundManager.playCorrect();
      setIsAnswerRevealed(true);
      onWinStars(2);
      soundManager.speak(`Javob: ${currentRiddle.answer}. ${currentRiddle.funFact}`);
    }
  };

  const nextRiddle = () => {
    soundManager.playPop();
    setRiddleIndex(prev => (prev + 1) % RIDDLES_DATA.length);
    setIsAnswerRevealed(false);
    setShowHint(false);
  };

  const speakTalePage = () => {
    soundManager.playPop();
    const page = currentTale.pages[talePage];
    soundManager.speak(`${page.text} Xulosa: ${page.lesson}`);
  };

  return (
    <div className="max-w-4xl mx-auto p-3 sm:p-6 space-y-5">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-yellow-500 to-orange-500 rounded-3xl p-5 sm:p-7 text-white shadow-lg shadow-amber-500/20 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-3xl">📖</span>
            <h1 className="font-['Fredoka',sans-serif] text-2xl sm:text-3xl font-extrabold">
              Ertak va Topishmoqlar
            </h1>
          </div>
          <p className="text-amber-100 text-xs sm:text-sm font-semibold max-w-lg">
            Xalqona topishmoqlar orqali topqirlikni oshiring va ibratli ertaklarni tinglang!
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-white/20 p-1.5 rounded-2xl backdrop-blur-xs gap-1">
          <button
            onClick={() => {
              soundManager.playPop();
              setSubTab('riddles');
            }}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              subTab === 'riddles' ? 'bg-white text-amber-800 shadow-xs' : 'text-white hover:bg-white/10'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>Topishmoqlar</span>
          </button>

          <button
            onClick={() => {
              soundManager.playPop();
              setSubTab('tales');
            }}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              subTab === 'tales' ? 'bg-white text-amber-800 shadow-xs' : 'text-white hover:bg-white/10'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Ertaklar Olami</span>
          </button>
        </div>
      </div>

      {/* TOPISHMOQLAR */}
      {subTab === 'riddles' && (
        <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-amber-200 shadow-xl text-center max-w-2xl mx-auto">
          
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-6">
            <span>Topishmoq {riddleIndex + 1} / {RIDDLES_DATA.length}</span>
            <span className="text-amber-600 flex items-center gap-1">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              Yutuq: +2 Yulduz
            </span>
          </div>

          {/* Riddle Card */}
          <div className="bg-amber-50/70 border-2 border-amber-200 rounded-3xl p-6 sm:p-8 mb-6">
            <div className="text-4xl sm:text-5xl mb-4">🤔</div>
            <h2 className="font-['Fredoka',sans-serif] text-xl sm:text-2xl font-extrabold text-slate-800 mb-3 leading-relaxed">
              "{currentRiddle.riddle}"
            </h2>

            <button
              onClick={() => soundManager.speak(currentRiddle.riddle)}
              className="inline-flex items-center gap-1.5 text-xs text-amber-700 font-bold hover:underline cursor-pointer"
            >
              <Volume2 className="w-4 h-4" /> Topishmoqni eshitish
            </button>
          </div>

          {/* Hint button */}
          {!isAnswerRevealed && (
            <div className="mb-6 space-y-3">
              {showHint ? (
                <div className="bg-yellow-100 border border-yellow-300 text-yellow-900 text-xs sm:text-sm font-semibold p-3.5 rounded-2xl animate-in fade-in">
                  💡 Yordam: {currentRiddle.hint}
                </div>
              ) : (
                <button
                  onClick={() => {
                    soundManager.playPop();
                    setShowHint(true);
                  }}
                  className="text-xs text-amber-600 font-bold hover:underline cursor-pointer"
                >
                  💡 Yordamchi maslahatni ko'rish
                </button>
              )}

              <button
                onClick={handleRevealAnswer}
                className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold py-3.5 px-6 rounded-2xl shadow-md flex items-center justify-center gap-2 cursor-pointer transition-transform hover:scale-102"
              >
                <span>Javobni Ko'rsatish</span>
                <Sparkles className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* Answer Revealed Card */}
          {isAnswerRevealed && (
            <div className="space-y-5 animate-in zoom-in-95">
              <div className="bg-emerald-50 border-2 border-emerald-300 rounded-3xl p-6 text-center">
                <div className="text-6xl mb-2 animate-bounce">
                  {currentRiddle.emoji}
                </div>
                <div className="font-['Fredoka',sans-serif] text-2xl sm:text-3xl font-black text-emerald-900 mb-1">
                  Javob: {currentRiddle.answer}!
                </div>
                <p className="text-xs sm:text-sm font-semibold text-emerald-800 leading-relaxed max-w-md mx-auto">
                  ✨ {currentRiddle.funFact}
                </p>
              </div>

              <button
                onClick={nextRiddle}
                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold px-8 py-3.5 rounded-2xl shadow-md flex items-center justify-center gap-2 mx-auto cursor-pointer transition-transform hover:scale-105"
              >
                <span>Keyingi topishmoq</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}

        </div>
      )}

      {/* ERTAKLAR OLAMI */}
      {subTab === 'tales' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-amber-200 shadow-xl max-w-3xl mx-auto space-y-6">
          
          {/* Tale selector tabs */}
          <div className="flex gap-2 pb-2 border-b border-slate-100 overflow-x-auto">
            {TALES_DATA.map((t, idx) => (
              <button
                key={t.id}
                onClick={() => {
                  soundManager.playPop();
                  setSelectedTaleIndex(idx);
                  setTalePage(0);
                }}
                className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all cursor-pointer shrink-0 ${
                  selectedTaleIndex === idx
                    ? 'bg-amber-500 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>{t.icon}</span>
                <span>{t.title}</span>
              </button>
            ))}
          </div>

          {/* Active Tale View */}
          <div className="text-center space-y-6">
            
            {/* Title & Speech trigger */}
            <div>
              <h2 className="font-['Fredoka',sans-serif] text-2xl sm:text-3xl font-extrabold text-slate-800 mb-2">
                {currentTale.title}
              </h2>
              <button
                onClick={speakTalePage}
                className="inline-flex items-center gap-1.5 bg-amber-100 hover:bg-amber-200 text-amber-800 px-3.5 py-1.5 rounded-2xl text-xs font-bold transition-all cursor-pointer shadow-xs"
              >
                <Volume2 className="w-4 h-4" />
                <span>Ovozli eshitish (Ertakchi)</span>
              </button>
            </div>

            {/* Visual Story Stage */}
            <div className="bg-gradient-to-b from-amber-50 via-yellow-50 to-orange-50/40 border-2 border-amber-200 rounded-3xl p-6 sm:p-10 shadow-inner">
              <div className="text-6xl sm:text-7xl mb-6 tracking-widest animate-pulse">
                {currentTale.pages[talePage].emojiScene}
              </div>

              <p className="font-['Fredoka',sans-serif] text-lg sm:text-xl font-medium text-slate-800 leading-relaxed max-w-xl mx-auto mb-6">
                {currentTale.pages[talePage].text}
              </p>

              {/* Moral Lesson Pill */}
              <div className="inline-block bg-white/90 border border-amber-300 px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold text-amber-900 shadow-xs">
                💡 <strong>Xulosa:</strong> {currentTale.pages[talePage].lesson}
              </div>
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center justify-between max-w-md mx-auto pt-2">
              <button
                onClick={() => {
                  soundManager.playPop();
                  setTalePage(prev => Math.max(0, prev - 1));
                }}
                disabled={talePage === 0}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  talePage === 0
                    ? 'text-slate-300 cursor-not-allowed'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Oldingi bet</span>
              </button>

              <span className="text-xs font-bold text-slate-500">
                Sahifa {talePage + 1} / {currentTale.pages.length}
              </span>

              <button
                onClick={() => {
                  soundManager.playPop();
                  if (talePage + 1 < currentTale.pages.length) {
                    setTalePage(prev => prev + 1);
                  } else {
                    onWinStars(3);
                    soundManager.playFanfare();
                  }
                }}
                className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs"
              >
                <span>{talePage + 1 < currentTale.pages.length ? 'Keyingi bet' : 'Yakunlash (+3 ⭐)'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};
