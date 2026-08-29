import React, { useState } from 'react';
import { SCHOOL_QUIZ_QUESTIONS } from '../../data/quizzesData';
import { QuizQuestion } from '../../types';
import { soundManager } from '../../utils/audio';
import { Volume2, Sparkles, CheckCircle2, RotateCcw, Award, Star, ArrowRight, BookOpen, Heart } from 'lucide-react';

interface SchoolQuizProps {
  childName: string;
  childAge: number;
  onWinStars: (count: number, badgeId?: string) => void;
  onOpenCertificate: (score: number, total: number) => void;
}

export const SchoolQuiz: React.FC<SchoolQuizProps> = ({
  childName,
  childAge,
  onWinStars,
  onOpenCertificate
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQ: QuizQuestion = SCHOOL_QUIZ_QUESTIONS[currentIdx % SCHOOL_QUIZ_QUESTIONS.length];

  const handleSelectOption = (optId: string, isCorrect: boolean) => {
    if (selectedOptionId !== null) return;
    setSelectedOptionId(optId);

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
    if (currentIdx + 1 >= SCHOOL_QUIZ_QUESTIONS.length) {
      setIsFinished(true);
      onWinStars(10, 'badge_school_ready');
    } else {
      setCurrentIdx(prev => prev + 1);
      setSelectedOptionId(null);
    }
  };

  const restartQuiz = () => {
    soundManager.playPop();
    setCurrentIdx(0);
    setSelectedOptionId(null);
    setScore(0);
    setIsFinished(false);
  };

  return (
    <div className="max-w-3xl mx-auto p-3 sm:p-6 space-y-5">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-700 rounded-3xl p-5 sm:p-7 text-white shadow-lg shadow-blue-500/20 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-3xl">🎓</span>
            <h1 className="font-['Fredoka',sans-serif] text-2xl sm:text-3xl font-extrabold">
              Maktabga Tayyorgarlik Sinovi
            </h1>
          </div>
          <p className="text-blue-100 text-xs sm:text-sm font-semibold max-w-lg">
            Diqqat, alifbo, hisob va tabiat bo'yicha 10 ta maxsus test. Sinov yakunida rasmiy diplom oling!
          </p>
        </div>

        <div className="bg-white/20 px-4 py-2 rounded-2xl backdrop-blur-xs text-center">
          <div className="text-[11px] font-bold text-blue-100">Savollar soni</div>
          <div className="font-black text-xl">10 ta</div>
        </div>
      </div>

      {/* Main Quiz Box */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-blue-200 shadow-xl relative">
        
        {!isFinished ? (
          <div>
            
            {/* Top Info & Progress Bar */}
            <div className="space-y-2 mb-6">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-200">
                  Bo'lim: {currentQ.categoryLabel}
                </span>
                <span className="text-amber-600 flex items-center gap-1 font-extrabold">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  To'g'ri: {score} / {SCHOOL_QUIZ_QUESTIONS.length}
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-300"
                  style={{ width: `${((currentIdx + 1) / SCHOOL_QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question Card */}
            <div className="bg-gradient-to-b from-blue-50/70 to-slate-50 border-2 border-blue-100 rounded-3xl p-6 text-center mb-6">
              {currentQ.imageEmoji && (
                <div className="text-6xl sm:text-7xl mb-3 animate-bounce">
                  {currentQ.imageEmoji}
                </div>
              )}
              <h2 className="font-['Fredoka',sans-serif] text-xl sm:text-2xl font-bold text-slate-800 mb-2 leading-snug">
                {currentQ.question}
              </h2>
              <button
                onClick={() => soundManager.speak(currentQ.audioPrompt)}
                className="inline-flex items-center gap-1.5 text-xs text-blue-600 font-bold hover:underline cursor-pointer"
              >
                <Volume2 className="w-4 h-4" /> Savolni ovozda tinglash
              </button>
            </div>

            {/* Options List */}
            <div className="space-y-3 mb-6">
              {currentQ.options.map((opt) => {
                const isSelected = selectedOptionId === opt.id;
                const isCorrect = opt.isCorrect;

                let optStyle = 'bg-white border-2 border-slate-200 text-slate-800 hover:border-blue-300 hover:bg-blue-50';
                if (selectedOptionId !== null) {
                  if (isCorrect) {
                    optStyle = 'bg-emerald-500 border-emerald-600 text-white shadow-md scale-101';
                  } else if (isSelected) {
                    optStyle = 'bg-rose-400 border-rose-500 text-white';
                  }
                }

                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectOption(opt.id, opt.isCorrect)}
                    disabled={selectedOptionId !== null}
                    className={`w-full p-4 rounded-2xl font-bold text-left text-sm sm:text-base flex items-center justify-between gap-3 transition-all cursor-pointer ${optStyle}`}
                  >
                    <div className="flex items-center gap-3">
                      {opt.emoji && <span className="text-2xl">{opt.emoji}</span>}
                      <span>{opt.text}</span>
                    </div>
                    {selectedOptionId !== null && isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-white shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation and Next Button */}
            {selectedOptionId !== null && (
              <div className="space-y-4 animate-in fade-in">
                <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 text-xs sm:text-sm font-semibold text-slate-700 text-center">
                  💡 {currentQ.explanation}
                </div>

                <button
                  onClick={nextQuestion}
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-extrabold py-3.5 px-6 rounded-2xl shadow-md flex items-center justify-center gap-2 cursor-pointer transition-transform hover:scale-101"
                >
                  <span>Keyingi savol ({currentIdx + 2} / {SCHOOL_QUIZ_QUESTIONS.length})</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            )}

          </div>
        ) : (
          /* Finished Test Screen */
          <div className="py-6 text-center animate-in zoom-in-95">
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-amber-400 to-yellow-300 flex items-center justify-center text-5xl shadow-xl shadow-amber-300/40 mx-auto mb-4 animate-bounce">
              🎓
            </div>

            <h2 className="font-['Fredoka',sans-serif] text-3xl font-black text-slate-900 mb-2">
              Tabriklaymiz, {childName || 'Bolajon'}!
            </h2>
            <p className="text-slate-600 font-semibold mb-6 max-w-md mx-auto leading-relaxed">
              Siz maktabga tayyorgarlik testini muvaffaqiyatli yakunladingiz! Natijangiz: <strong>10 ta savoldan {score} ta to'g'ri</strong>.
            </p>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-3 max-w-md mx-auto">
              <button
                onClick={() => {
                  soundManager.playFanfare();
                  onOpenCertificate(score, SCHOOL_QUIZ_QUESTIONS.length);
                }}
                className="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold py-3.5 px-6 rounded-2xl shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-transform hover:scale-102"
              >
                <Award className="w-5 h-5" />
                <span>Diplomni Ko'rish va Chop Etish</span>
              </button>

              <button
                onClick={restartQuiz}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3.5 px-5 rounded-2xl flex items-center justify-center gap-1.5 cursor-pointer transition-all"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Qaytadan topshirish</span>
              </button>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
