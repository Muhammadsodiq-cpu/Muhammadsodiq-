import React, { useState, useRef, useEffect, useMemo } from 'react';
import { ALPHABET_DATA } from '../../data/alphabetData';
import { LetterItem } from '../../types';
import { Language, ThemeMode, TRANSLATIONS, ALPHABET_RU, ALPHABET_EN } from '../../utils/i18n';
import { soundManager } from '../../utils/audio';
import { Volume2, Sparkles, CheckCircle2, RotateCcw, Pencil, BookOpen, Search, Star, Award } from 'lucide-react';

interface AlphabetGameProps {
  onWinStars: (count: number, badgeId?: string) => void;
  language: Language;
  theme: ThemeMode;
}

type AlphabetMode = 'learn' | 'quiz' | 'trace';

export const AlphabetGame: React.FC<AlphabetGameProps> = ({ 
  onWinStars,
  language,
  theme,
}) => {
  const t = TRANSLATIONS[language];
  const isDark = theme === 'dark';

  // Choose dataset based on language
  const currentAlphabet: LetterItem[] = useMemo(() => {
    if (language === 'ru') {
      return ALPHABET_RU.map(item => ({
        ...item,
        strokes: ['Сверху вниз', 'Плавная линия']
      }));
    }
    if (language === 'en') {
      return ALPHABET_EN.map(item => ({
        ...item,
        strokes: ['Top to bottom stroke', 'Curve to the right']
      }));
    }
    return ALPHABET_DATA;
  }, [language]);

  const [mode, setMode] = useState<AlphabetMode>('learn');
  const [selectedLetter, setSelectedLetter] = useState<LetterItem>(currentAlphabet[0]);

  // Keep selectedLetter synced when language changes
  useEffect(() => {
    setSelectedLetter(currentAlphabet[0]);
  }, [currentAlphabet]);
  
  // Quiz state
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isQuizFinished, setIsQuizFinished] = useState(false);

  // Tracing Canvas state
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);

  // Tracing setup
  useEffect(() => {
    if (mode === 'trace' && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // Draw faint guide letter in background
        ctx.font = 'bold 160px "Fredoka", sans-serif';
        ctx.fillStyle = isDark ? '#334155' : '#f1f5f9';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(selectedLetter.upper, canvas.width / 2, canvas.height / 2 + 10);
      }
      setHasDrawn(false);
    }
  }, [mode, selectedLetter, isDark]);

  const speakLetter = (letter: LetterItem) => {
    soundManager.playPop();
    const langCode = language === 'ru' ? 'ru-RU' : language === 'en' ? 'en-US' : 'uz-UZ';
    soundManager.speak(letter.audioText || `${letter.upper}. ${letter.word}.`, langCode);
  };

  // Generate 3 options for Quiz
  const currentQuizLetter = currentAlphabet[quizIndex % currentAlphabet.length];
  const wrongLetters = currentAlphabet.filter(l => l.id !== currentQuizLetter.id);
  const shuffledOptions = useMemo(() => {
    const wrong1 = wrongLetters[(quizIndex * 3 + 1) % wrongLetters.length];
    const wrong2 = wrongLetters[(quizIndex * 5 + 2) % wrongLetters.length];
    const options = [currentQuizLetter, wrong1, wrong2];
    return options.sort(() => (quizIndex % 2 === 0 ? 0.5 - Math.random() : -0.5));
  }, [quizIndex, currentQuizLetter, wrongLetters]);

  const handleQuizAnswer = (letter: LetterItem) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(letter.id);

    if (letter.id === currentQuizLetter.id) {
      soundManager.playCorrect();
      setQuizScore(prev => prev + 1);
      onWinStars(1);
    } else {
      soundManager.playWrong();
    }

    setTimeout(() => {
      if (quizIndex + 1 >= 5) {
        setIsQuizFinished(true);
        onWinStars(5, 'badge_alphabet_master');
      } else {
        setQuizIndex(prev => prev + 1);
        setSelectedAnswer(null);
      }
    }, 1200);
  };

  const resetQuiz = () => {
    setQuizIndex(0);
    setQuizScore(0);
    setSelectedAnswer(null);
    setIsQuizFinished(false);
  };

  // Canvas drawing handlers
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    const x = (clientX - rect.left) * (canvas.width / rect.width);
    const y = (clientY - rect.top) * (canvas.height / rect.height);

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#f59e0b';
    setIsDrawing(true);
    setHasDrawn(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    const x = (clientX - rect.left) * (canvas.width / rect.width);
    const y = (clientY - rect.top) * (canvas.height / rect.height);

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearTracingCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = 'bold 160px "Fredoka", sans-serif';
    ctx.fillStyle = isDark ? '#334155' : '#f1f5f9';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(selectedLetter.upper, canvas.width / 2, canvas.height / 2 + 10);
    setHasDrawn(false);
  };

  return (
    <div className="max-w-6xl mx-auto p-3 sm:p-6 space-y-5">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 rounded-3xl p-5 sm:p-7 text-white shadow-lg border-b-8 border-rose-700 relative overflow-hidden flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-3xl">🔤</span>
            <h1 className="font-['Fredoka',sans-serif] text-2xl sm:text-3xl font-extrabold">
              {t.tabAlphabet}
            </h1>
          </div>
          <p className="text-rose-100 text-xs sm:text-sm font-semibold max-w-lg">
            {language === 'ru' 
              ? 'Изучайте русский алфавит, слушайте звуки и учитесь красиво писать буквы!'
              : language === 'en'
              ? 'Learn the English alphabet, explore phonics and practice letter tracing!'
              : 'O\'zbek alifbosi harflarini o\'rganing, tovushlarini tinglang va yozishni mashq qiling!'}
          </p>
        </div>

        {/* Mode Selector Tabs */}
        <div className="flex bg-white/20 p-1.5 rounded-2xl backdrop-blur-xs gap-1">
          <button
            onClick={() => {
              soundManager.playPop();
              setMode('learn');
            }}
            className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              mode === 'learn'
                ? 'bg-white text-rose-600 shadow-xs'
                : 'text-white hover:bg-white/10'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>{language === 'ru' ? 'Изучение' : language === 'en' ? 'Learn' : 'O\'rganish'}</span>
          </button>

          <button
            onClick={() => {
              soundManager.playPop();
              setMode('quiz');
              resetQuiz();
            }}
            className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              mode === 'quiz'
                ? 'bg-white text-rose-600 shadow-xs'
                : 'text-white hover:bg-white/10'
            }`}
          >
            <Search className="w-4 h-4" />
            <span>{language === 'ru' ? 'Поиск буквы' : language === 'en' ? 'Letter Quiz' : 'Harf Qidiruvi'}</span>
          </button>

          <button
            onClick={() => {
              soundManager.playPop();
              setMode('trace');
            }}
            className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              mode === 'trace'
                ? 'bg-white text-rose-600 shadow-xs'
                : 'text-white hover:bg-white/10'
            }`}
          >
            <Pencil className="w-4 h-4" />
            <span>{t.practiceTrace}</span>
          </button>
        </div>
      </div>

      {/* MODE 1: LEARN (Harflar Galereyasi) */}
      {mode === 'learn' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          
          {/* Big Interactive Spotlight Card (Left/Top) */}
          <div className={`lg:col-span-5 rounded-3xl p-6 sm:p-8 border-2 shadow-md text-center flex flex-col items-center ${
            isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-rose-200 text-slate-800'
          }`}>
            
            <div className="w-full flex justify-between items-center mb-4">
              <span className="text-xs font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 px-3 py-1 rounded-full border border-rose-200 dark:border-rose-800">
                {language === 'ru' ? 'Выбранная буква' : language === 'en' ? 'Selected Letter' : 'Tanlangan Harf'}
              </span>
              <button
                onClick={() => speakLetter(selectedLetter)}
                className="flex items-center gap-1.5 bg-rose-100 hover:bg-rose-200 dark:bg-rose-950/80 dark:hover:bg-rose-900 text-rose-700 dark:text-rose-300 px-3.5 py-1.5 rounded-2xl text-xs font-bold transition-all cursor-pointer shadow-xs"
              >
                <Volume2 className="w-4 h-4" />
                <span>{t.listenSound}</span>
              </button>
            </div>

            {/* Big Letter Card */}
            <div className={`w-32 h-32 sm:w-40 sm:h-40 rounded-3xl bg-gradient-to-tr ${selectedLetter.color} text-white flex items-center justify-center font-['Fredoka',sans-serif] text-7xl sm:text-8xl font-black shadow-xl mb-4 animate-in zoom-in-90 duration-200`}>
              {selectedLetter.upper}
            </div>

            {/* Word & Illustration */}
            <div className={`border rounded-2xl p-4 w-full mb-4 ${
              isDark ? 'bg-slate-900/80 border-slate-700' : 'bg-rose-50/70 border-rose-200'
            }`}>
              <div className="text-5xl sm:text-6xl mb-2 animate-bounce">
                {selectedLetter.emoji}
              </div>
              <div className="font-['Fredoka',sans-serif] text-2xl sm:text-3xl font-extrabold">
                <span className="text-rose-500">{selectedLetter.upper}</span>
                <span> — {selectedLetter.word}</span>
              </div>
              <div className={`text-xs font-semibold mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {language === 'ru' ? 'Строчная:' : language === 'en' ? 'Lowercase:' : 'Kichik ko\'rinishi:'}{' '}
                <span className="font-bold text-sm">{selectedLetter.lower}</span>
              </div>
            </div>

            {/* Quick Practice button */}
            <button
              onClick={() => {
                soundManager.playPop();
                setMode('trace');
              }}
              className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-bold py-3 px-4 rounded-2xl shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-transform hover:scale-102"
            >
              <Pencil className="w-4 h-4" />
              <span>"{selectedLetter.upper}" {t.practiceTrace}</span>
            </button>
          </div>

          {/* Alphabet Grid Gallery (Right/Bottom) */}
          <div className={`lg:col-span-7 rounded-3xl p-5 sm:p-6 border-2 shadow-md ${
            isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-100 text-slate-800'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <h2 className={`font-bold text-base sm:text-lg ${isDark ? 'text-white' : 'text-slate-700'}`}>
                {language === 'ru' ? `Все буквы (${currentAlphabet.length})` : language === 'en' ? `All Letters (${currentAlphabet.length})` : `Barcha Harflar (${currentAlphabet.length} ta)`}
              </h2>
              <span className="text-xs text-slate-400 font-semibold">
                👆 {language === 'ru' ? 'Нажмите на букву' : language === 'en' ? 'Tap any letter' : 'Harf ustiga bosing'}
              </span>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5 max-h-[480px] overflow-y-auto pr-1">
              {currentAlphabet.map((item) => {
                const isSelected = selectedLetter.id === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedLetter(item);
                      speakLetter(item);
                    }}
                    className={`p-3 rounded-2xl border-2 transition-all flex flex-col items-center justify-center cursor-pointer group hover:scale-105 ${
                      isSelected
                        ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/60 shadow-md ring-2 ring-rose-300'
                        : isDark ? 'border-slate-700 bg-slate-900/60 hover:border-rose-500' : 'border-slate-100 hover:border-rose-200 hover:bg-slate-50'
                    }`}
                  >
                    <span className="font-['Fredoka',sans-serif] text-2xl sm:text-3xl font-extrabold group-hover:text-rose-500">
                      {item.upper}
                    </span>
                    <span className="text-lg mt-0.5">{item.emoji}</span>
                    <span className="text-[10px] font-bold text-slate-400 mt-0.5 group-hover:text-rose-500 truncate max-w-[50px]">
                      {item.word}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* MODE 2: HARF QIDIRUVI QUIZ */}
      {mode === 'quiz' && (
        <div className={`rounded-3xl p-6 sm:p-10 border-2 shadow-lg text-center max-w-2xl mx-auto ${
          isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-rose-200 text-slate-800'
        }`}>
          {!isQuizFinished ? (
            <div>
              {/* Progress */}
              <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-6">
                <span>{quizIndex + 1} / 5</span>
                <span className="text-amber-500 flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  {t.score}: {quizScore}
                </span>
              </div>

              {/* Question card */}
              <div className={`border-2 rounded-3xl p-6 mb-6 ${
                isDark ? 'bg-slate-900 border-slate-700' : 'bg-rose-50/70 border-rose-100'
              }`}>
                <div className="text-6xl sm:text-7xl mb-3 animate-bounce">
                  {currentQuizLetter.emoji}
                </div>
                <h3 className="font-['Fredoka',sans-serif] text-xl sm:text-2xl font-bold mb-1">
                  {language === 'ru' 
                    ? `С какой буквы начинается слово "${currentQuizLetter.word}"?`
                    : language === 'en'
                    ? `Which letter does "${currentQuizLetter.word}" start with?`
                    : `"${currentQuizLetter.word}" qaysi harf bilan boshlanadi?`}
                </h3>
                <button
                  onClick={() => {
                    const prompt = language === 'ru' 
                      ? `С какой буквы начинается слово ${currentQuizLetter.word}?` 
                      : language === 'en'
                      ? `Which letter does ${currentQuizLetter.word} start with?`
                      : `${currentQuizLetter.word} qaysi harf bilan boshlanadi?`;
                    const langCode = language === 'ru' ? 'ru-RU' : language === 'en' ? 'en-US' : 'uz-UZ';
                    soundManager.speak(prompt, langCode);
                  }}
                  className="inline-flex items-center gap-1 text-xs text-rose-500 font-bold hover:underline mt-1 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" /> {t.listenSound}
                </button>
              </div>

              {/* Options */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
                {shuffledOptions.map((opt) => {
                  const isChosen = selectedAnswer === opt.id;
                  const isCorrect = opt.id === currentQuizLetter.id;

                  let btnStyle = isDark 
                    ? 'bg-slate-900 border-2 border-slate-700 text-white hover:border-rose-400' 
                    : 'bg-white border-2 border-slate-200 text-slate-800 hover:border-rose-300 hover:bg-rose-50';

                  if (selectedAnswer !== null) {
                    if (isCorrect) {
                      btnStyle = 'bg-emerald-500 border-2 border-emerald-600 text-white shadow-lg scale-105';
                    } else if (isChosen) {
                      btnStyle = 'bg-rose-500 border-2 border-rose-600 text-white';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleQuizAnswer(opt)}
                      disabled={selectedAnswer !== null}
                      className={`p-5 sm:p-6 rounded-3xl font-['Fredoka',sans-serif] text-4xl sm:text-5xl font-black transition-all cursor-pointer ${btnStyle}`}
                    >
                      {opt.upper}
                    </button>
                  );
                })}
              </div>

              {selectedAnswer !== null && (
                <div className="text-sm font-bold animate-in fade-in">
                  {selectedAnswer === currentQuizLetter.id ? (
                    <span className="text-emerald-500 flex items-center justify-center gap-1.5">
                      <CheckCircle2 className="w-5 h-5" /> {t.correct}
                    </span>
                  ) : (
                    <span className="text-rose-500">
                      {t.tryAgain} {currentQuizLetter.upper}
                    </span>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="py-6">
              <div className="text-6xl mb-3">🎉</div>
              <h2 className="font-['Fredoka',sans-serif] text-2xl sm:text-3xl font-extrabold mb-2">
                {t.congrats}
              </h2>
              <p className={`font-semibold mb-6 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                {language === 'ru' 
                  ? `Вы ответили правильно на ${quizScore} из 5 вопросов и получили +5 звёзд!`
                  : language === 'en'
                  ? `You got ${quizScore} out of 5 correct and earned +5 golden stars!`
                  : `Siz 5 ta savoldan ${quizScore} tasiga to'g'ri javob berdingiz va 5 ta oltin yulduz oldingiz!`}
              </p>
              <div className="flex justify-center gap-3">
                <button
                  onClick={resetQuiz}
                  className="bg-rose-500 hover:bg-rose-600 text-white font-bold px-6 py-3 rounded-2xl flex items-center gap-2 cursor-pointer shadow-md"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{t.restart}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODE 3: TRACE (Yozishni Mashq Qilish) */}
      {mode === 'trace' && (
        <div className={`rounded-3xl p-6 sm:p-8 border-2 shadow-lg max-w-2xl mx-auto text-center ${
          isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-rose-200 text-slate-800'
        }`}>
          
          <div className="flex items-center justify-between mb-4">
            <div className="text-left">
              <h3 className="font-['Fredoka',sans-serif] text-xl font-bold">
                "{selectedLetter.upper}" {t.practiceTrace}
              </h3>
              <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {language === 'ru' 
                  ? 'Ведите пальцем или мышкой по контуру буквы!' 
                  : language === 'en' 
                  ? 'Trace along the letter outline using your finger or mouse!' 
                  : 'Chiziqlar bo\'ylab barmog\'ingiz yoki sichqoncha bilan chizing!'}
              </p>
            </div>

            <button
              onClick={clearTracingCanvas}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                isDark ? 'bg-slate-700 hover:bg-slate-600 text-slate-200' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.clear}</span>
            </button>
          </div>

          {/* Canvas Box */}
          <div className="relative inline-block border-4 border-dashed border-amber-400 rounded-3xl bg-amber-500/10 p-2 shadow-inner mb-4">
            <canvas
              ref={canvasRef}
              width={340}
              height={300}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
              className={`touch-none rounded-2xl cursor-crosshair shadow-xs ${isDark ? 'bg-slate-900' : 'bg-white'}`}
            />
          </div>

          {/* Letter change shortcuts */}
          <div className="flex items-center justify-center gap-2 mb-4 overflow-x-auto py-1">
            {currentAlphabet.slice(0, 10).map((l) => (
              <button
                key={l.id}
                onClick={() => {
                  setSelectedLetter(l);
                  soundManager.playPop();
                }}
                className={`w-9 h-9 rounded-xl font-['Fredoka',sans-serif] font-bold text-sm transition-all cursor-pointer ${
                  selectedLetter.id === l.id
                    ? 'bg-rose-500 text-white shadow-xs'
                    : isDark ? 'bg-slate-700 text-slate-200' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {l.upper}
              </button>
            ))}
          </div>

          {/* Finish tracing button */}
          {hasDrawn && (
            <button
              onClick={() => {
                soundManager.playCorrect();
                onWinStars(2, 'badge_alphabet_master');
                clearTracingCanvas();
              }}
              className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-extrabold px-6 py-3 rounded-2xl shadow-md flex items-center justify-center gap-2 mx-auto cursor-pointer animate-bounce"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>{t.correct} (+2 ⭐)</span>
            </button>
          )}

        </div>
      )}

    </div>
  );
};
