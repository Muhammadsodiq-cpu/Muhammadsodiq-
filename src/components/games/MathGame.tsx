import React, { useState } from 'react';
import { MATH_CHALLENGES } from '../../data/mathData';
import { MathChallenge } from '../../types';
import { soundManager } from '../../utils/audio';
import { Volume2, Sparkles, CheckCircle2, RotateCcw, Plus, Minus, ArrowRight, Star, Train } from 'lucide-react';

interface MathGameProps {
  onWinStars: (count: number, badgeId?: string) => void;
}

type MathFilter = 'all' | 'count' | 'addition' | 'subtraction' | 'compare' | 'sequence';

export const MathGame: React.FC<MathGameProps> = ({ onWinStars }) => {
  const [filter, setFilter] = useState<MathFilter>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | string | null>(null);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [clickedItemIndex, setClickedItemIndex] = useState<number | null>(null);

  const filteredChallenges = React.useMemo(() => {
    if (filter === 'all') return MATH_CHALLENGES;
    return MATH_CHALLENGES.filter(c => c.type === filter);
  }, [filter]);

  const currentChallenge: MathChallenge = filteredChallenges[currentIndex % filteredChallenges.length];

  const handleSelectAnswer = (option: number | string) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(option);

    const isCorrect = option === currentChallenge.correctAnswer;
    setIsAnswerCorrect(isCorrect);

    if (isCorrect) {
      soundManager.playCorrect();
      setScore(prev => prev + 1);
      onWinStars(1);
    } else {
      soundManager.playWrong();
    }
  };

  const nextQuestion = () => {
    soundManager.playPop();
    if (currentIndex + 1 >= filteredChallenges.length) {
      onWinStars(3, 'badge_math_genius');
    }
    setCurrentIndex(prev => (prev + 1) % filteredChallenges.length);
    setSelectedAnswer(null);
    setIsAnswerCorrect(null);
    setClickedItemIndex(null);
  };

  const handleItemClick = (idx: number) => {
    soundManager.playPop();
    setClickedItemIndex(idx);
    soundManager.speak(`${idx + 1}`);
  };

  return (
    <div className="max-w-4xl mx-auto p-3 sm:p-6 space-y-5">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 rounded-3xl p-5 sm:p-7 text-white shadow-lg shadow-amber-500/20 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-3xl">🔢</span>
            <h1 className="font-['Fredoka',sans-serif] text-2xl sm:text-3xl font-extrabold">
              Qiziqarli Matematika
            </h1>
          </div>
          <p className="text-amber-100 text-xs sm:text-sm font-semibold max-w-lg">
            Sanamoq, qo'shish, ayirish va raqamlar sirini quvnoq mevalar hamda jonivorlar bilan o'rganamiz!
          </p>
        </div>

        {/* Filter Badges */}
        <div className="flex flex-wrap bg-white/20 p-1.5 rounded-2xl backdrop-blur-xs gap-1">
          {[
            { id: 'all', label: 'Barchasi', icon: '🌟' },
            { id: 'count', label: 'Sanoq', icon: '🍎' },
            { id: 'addition', label: 'Qo\'shish', icon: '➕' },
            { id: 'subtraction', label: 'Ayirish', icon: '➖' },
            { id: 'sequence', label: 'Poyezd', icon: '🚂' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                soundManager.playPop();
                setFilter(tab.id as MathFilter);
                setCurrentIndex(0);
                setSelectedAnswer(null);
                setIsAnswerCorrect(null);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filter === tab.id
                  ? 'bg-white text-amber-700 shadow-xs'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <span className="mr-1">{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Game Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-amber-200 shadow-lg text-center relative overflow-hidden">
        
        {/* Top Progress bar */}
        <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-6">
          <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full border border-amber-300">
            Savol {currentIndex + 1} / {filteredChallenges.length}
          </span>
          <div className="flex items-center gap-1.5 text-amber-700 font-extrabold">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span>To'plangan ball: {score}</span>
          </div>
        </div>

        {/* Question Prompt */}
        <div className="mb-6">
          <h2 className="font-['Fredoka',sans-serif] text-xl sm:text-2xl font-bold text-slate-800 mb-2">
            {currentChallenge.question}
          </h2>
          <button
            onClick={() => soundManager.speak(currentChallenge.question)}
            className="inline-flex items-center gap-1.5 text-xs text-amber-600 font-bold hover:underline cursor-pointer"
          >
            <Volume2 className="w-4 h-4" /> Savolni eshitish
          </button>
        </div>

        {/* Visual Game Stage (Dynamic based on type) */}
        <div className="bg-gradient-to-b from-amber-50/80 to-orange-50/50 border-2 border-amber-100 rounded-3xl p-6 sm:p-8 mb-8 min-h-[160px] flex items-center justify-center">
          
          {/* COUNTING MODE */}
          {currentChallenge.type === 'count' && currentChallenge.items && (
            <div className="space-y-2">
              <div className="text-xs text-slate-500 font-semibold mb-2">
                (Har birining ustiga bosib sanashingiz mumkin!)
              </div>
              <div className="flex flex-wrap justify-center gap-3 sm:gap-4 max-w-md mx-auto">
                {Array.from({ length: currentChallenge.items[0].count }).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleItemClick(idx)}
                    className={`text-4xl sm:text-5xl p-2.5 rounded-2xl bg-white border-2 transition-all transform hover:scale-115 active:scale-95 cursor-pointer shadow-xs ${
                      clickedItemIndex === idx ? 'border-amber-500 bg-yellow-100 scale-110' : 'border-amber-200'
                    }`}
                  >
                    {currentChallenge.items[0].icon}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ADDITION / SUBTRACTION MODE */}
          {(currentChallenge.type === 'addition' || currentChallenge.type === 'subtraction') && (
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6">
              {/* Group 1 */}
              <div className="bg-white border-2 border-amber-200 rounded-2xl p-3 sm:p-4 text-center shadow-xs">
                <div className="flex gap-1 justify-center text-3xl sm:text-4xl mb-1">
                  {Array.from({ length: currentChallenge.num1 || 0 }).map((_, i) => (
                    <span key={i}>{currentChallenge.items?.[0]?.icon || '🍎'}</span>
                  ))}
                </div>
                <span className="font-['Fredoka',sans-serif] font-bold text-xl text-slate-800">
                  {currentChallenge.num1}
                </span>
              </div>

              {/* Operator */}
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-amber-500 text-white font-black text-2xl flex items-center justify-center shadow-sm">
                {currentChallenge.operator}
              </div>

              {/* Group 2 */}
              <div className="bg-white border-2 border-amber-200 rounded-2xl p-3 sm:p-4 text-center shadow-xs">
                <div className="flex gap-1 justify-center text-3xl sm:text-4xl mb-1">
                  {Array.from({ length: currentChallenge.num2 || 0 }).map((_, i) => (
                    <span key={i}>{currentChallenge.items?.[1]?.icon || currentChallenge.items?.[0]?.icon || '🍎'}</span>
                  ))}
                </div>
                <span className="font-['Fredoka',sans-serif] font-bold text-xl text-slate-800">
                  {currentChallenge.num2}
                </span>
              </div>

              {/* Equals */}
              <div className="font-['Fredoka',sans-serif] font-black text-3xl text-slate-400">
                =
              </div>

              {/* Result Box */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-4 border-dashed border-amber-400 bg-white flex items-center justify-center font-['Fredoka',sans-serif] font-black text-3xl text-amber-600 shadow-inner">
                {selectedAnswer !== null ? selectedAnswer : '?'}
              </div>
            </div>
          )}

          {/* COMPARE MODE */}
          {currentChallenge.type === 'compare' && (
            <div className="flex items-center justify-center gap-4 sm:gap-8">
              <div className="bg-white border-2 border-amber-200 rounded-2xl p-4 text-center">
                <div className="text-3xl mb-1">{currentChallenge.items?.[0]?.icon}</div>
                <div className="font-bold text-xl text-slate-800">{currentChallenge.num1} ta</div>
              </div>
              <div className="text-2xl font-black text-amber-600">VS</div>
              <div className="bg-white border-2 border-amber-200 rounded-2xl p-4 text-center">
                <div className="text-3xl mb-1">{currentChallenge.items?.[1]?.icon}</div>
                <div className="font-bold text-xl text-slate-800">{currentChallenge.num2} ta</div>
              </div>
            </div>
          )}

          {/* SEQUENCE / TRAIN MODE */}
          {currentChallenge.type === 'sequence' && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              <div className="text-3xl sm:text-4xl mr-1">🚂</div>
              {['1', '2', '?', '4', '5'].map((num, i) => (
                <div
                  key={i}
                  className={`w-12 h-14 sm:w-14 sm:h-16 rounded-2xl border-2 flex items-center justify-center font-['Fredoka',sans-serif] font-black text-xl sm:text-2xl shadow-xs ${
                    num === '?'
                      ? 'border-dashed border-amber-400 bg-yellow-100 text-amber-700 animate-pulse'
                      : 'border-amber-300 bg-white text-slate-800'
                  }`}
                >
                  {num === '?' && selectedAnswer !== null ? selectedAnswer : num}
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Options Selection */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6 max-w-xl mx-auto">
          {currentChallenge.options.map((opt, idx) => {
            const isSelected = selectedAnswer === opt;
            const isCorrect = opt === currentChallenge.correctAnswer;

            let btnClass = 'bg-white border-2 border-slate-200 text-slate-800 hover:border-amber-400 hover:bg-amber-50';
            if (selectedAnswer !== null) {
              if (isCorrect) {
                btnClass = 'bg-emerald-500 border-2 border-emerald-600 text-white shadow-lg scale-105';
              } else if (isSelected) {
                btnClass = 'bg-rose-400 border-2 border-rose-500 text-white';
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelectAnswer(opt)}
                disabled={selectedAnswer !== null}
                className={`py-4 px-3 rounded-2xl font-['Fredoka',sans-serif] text-2xl sm:text-3xl font-black transition-all cursor-pointer shadow-xs ${btnClass}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {/* Feedback & Next Button */}
        {selectedAnswer !== null && (
          <div className="space-y-4 animate-in fade-in">
            <div className={`text-sm sm:text-base font-bold p-3 rounded-2xl max-w-md mx-auto ${
              isAnswerCorrect ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-amber-100 text-amber-800 border border-amber-300'
            }`}>
              {isAnswerCorrect ? '🎉 Ajoyib! To\'g\'ri javob!' : `💡 Maslahat: ${currentChallenge.hint}`}
            </div>

            <button
              onClick={nextQuestion}
              className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold px-8 py-3.5 rounded-2xl shadow-md flex items-center justify-center gap-2 mx-auto cursor-pointer transition-transform hover:scale-105"
            >
              <span>Keyingi topshiriq</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}

      </div>

    </div>
  );
};
