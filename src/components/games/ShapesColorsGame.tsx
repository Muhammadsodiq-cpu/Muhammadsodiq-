import React, { useState } from 'react';
import { SHAPES_DATA, COLORS_DATA, PATTERN_CHALLENGES } from '../../data/shapesColorsData';
import { ShapeItem, ColorItem } from '../../types';
import { soundManager } from '../../utils/audio';
import { Volume2, Sparkles, CheckCircle2, RotateCcw, ArrowRight, Star, Palette, Shapes } from 'lucide-react';

interface ShapesColorsGameProps {
  onWinStars: (count: number, badgeId?: string) => void;
}

type ModeType = 'shapes' | 'colors' | 'patterns';

export const ShapesColorsGame: React.FC<ShapesColorsGameProps> = ({ onWinStars }) => {
  const [activeMode, setActiveMode] = useState<ModeType>('shapes');
  const [selectedShape, setSelectedShape] = useState<ShapeItem>(SHAPES_DATA[0]);
  
  // Color sorting state
  const [colorStep, setColorStep] = useState(0);
  const [colorScore, setColorScore] = useState(0);
  const [selectedBasket, setSelectedBasket] = useState<string | null>(null);

  // Pattern sequence state
  const [patternIndex, setPatternIndex] = useState(0);
  const [selectedPatternOpt, setSelectedPatternOpt] = useState<string | null>(null);
  const [isPatternCorrect, setIsPatternCorrect] = useState<boolean | null>(null);

  const speakShape = (shape: ShapeItem) => {
    soundManager.playPop();
    soundManager.speak(`${shape.name}. ${shape.description}`);
  };

  const speakColor = (color: ColorItem) => {
    soundManager.playPop();
    soundManager.speak(`${color.name} rang.`);
  };

  // Color matching current item
  const colorItemsList = [
    { name: 'Qizil Olma', emoji: '🍎', colorId: 'col-red', targetName: 'Qizil' },
    { name: 'Ko\'k Kitob', emoji: '📘', colorId: 'col-blue', targetName: 'Ko\'k' },
    { name: 'Yashil Yaproq', emoji: '🍃', colorId: 'col-green', targetName: 'Yashil' },
    { name: 'Sariq Quyosh', emoji: '☀️', colorId: 'col-yellow', targetName: 'Sariq' },
    { name: 'To\'q sariq Sabzi', emoji: '🥕', colorId: 'col-orange', targetName: 'To\'q sariq' },
    { name: 'Binafsha Uzum', emoji: '🍇', colorId: 'col-purple', targetName: 'Binafsha' }
  ];

  const currentColorItem = colorItemsList[colorStep % colorItemsList.length];

  const handleColorDrop = (basket: ColorItem) => {
    if (selectedBasket !== null) return;
    setSelectedBasket(basket.id);

    if (basket.id === currentColorItem.colorId) {
      soundManager.playCorrect();
      setColorScore(prev => prev + 1);
      onWinStars(1);
    } else {
      soundManager.playWrong();
    }

    setTimeout(() => {
      setSelectedBasket(null);
      if (colorStep + 1 >= colorItemsList.length) {
        onWinStars(4, 'badge_shapes_artist');
      }
      setColorStep(prev => (prev + 1) % colorItemsList.length);
    }, 1200);
  };

  // Pattern handling
  const currentPattern = PATTERN_CHALLENGES[patternIndex % PATTERN_CHALLENGES.length];

  const handlePatternChoice = (choice: string) => {
    if (selectedPatternOpt !== null) return;
    setSelectedPatternOpt(choice);

    const isCorrect = choice === currentPattern.correct;
    setIsPatternCorrect(isCorrect);

    if (isCorrect) {
      soundManager.playCorrect();
      onWinStars(1);
    } else {
      soundManager.playWrong();
    }
  };

  const nextPattern = () => {
    soundManager.playPop();
    if (patternIndex + 1 >= PATTERN_CHALLENGES.length) {
      onWinStars(3, 'badge_shapes_artist');
    }
    setPatternIndex(prev => (prev + 1) % PATTERN_CHALLENGES.length);
    setSelectedPatternOpt(null);
    setIsPatternCorrect(null);
  };

  return (
    <div className="max-w-5xl mx-auto p-3 sm:p-6 space-y-5">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 rounded-3xl p-5 sm:p-7 text-white shadow-lg shadow-emerald-500/20 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-3xl">🎨</span>
            <h1 className="font-['Fredoka',sans-serif] text-2xl sm:text-3xl font-extrabold">
              Shakllar va Ranglar
            </h1>
          </div>
          <p className="text-emerald-100 text-xs sm:text-sm font-semibold max-w-lg">
            Geometrik shakllarni ajratish, yorqin ranglarni saralash va mantiqiy naqshlarni davom ettirish!
          </p>
        </div>

        {/* Submode Switcher */}
        <div className="flex bg-white/20 p-1.5 rounded-2xl backdrop-blur-xs gap-1">
          <button
            onClick={() => {
              soundManager.playPop();
              setActiveMode('shapes');
            }}
            className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeMode === 'shapes' ? 'bg-white text-emerald-700 shadow-xs' : 'text-white hover:bg-white/10'
            }`}
          >
            <Shapes className="w-4 h-4" />
            <span>Shakllar</span>
          </button>

          <button
            onClick={() => {
              soundManager.playPop();
              setActiveMode('colors');
            }}
            className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeMode === 'colors' ? 'bg-white text-emerald-700 shadow-xs' : 'text-white hover:bg-white/10'
            }`}
          >
            <Palette className="w-4 h-4" />
            <span>Ranglarni Saralash</span>
          </button>

          <button
            onClick={() => {
              soundManager.playPop();
              setActiveMode('patterns');
            }}
            className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeMode === 'patterns' ? 'bg-white text-emerald-700 shadow-xs' : 'text-white hover:bg-white/10'
            }`}
          >
            <span>🧩</span>
            <span>Mantiqiy Naqsh</span>
          </button>
        </div>
      </div>

      {/* MODE 1: SHAPES EXPLORATION */}
      {activeMode === 'shapes' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          
          {/* Active Shape Card */}
          <div className="md:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border-2 border-emerald-200 shadow-md text-center flex flex-col items-center">
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 mb-4">
              Geometrik Shakl
            </span>

            {/* Shape Visual */}
            <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl bg-emerald-50 border-2 border-emerald-100 flex items-center justify-center text-7xl sm:text-8xl shadow-inner mb-4 animate-in zoom-in-90">
              {selectedShape.emoji}
            </div>

            <h2 className="font-['Fredoka',sans-serif] text-2xl sm:text-3xl font-extrabold text-slate-800 mb-2">
              {selectedShape.name}
            </h2>

            <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed mb-5">
              {selectedShape.description}
            </p>

            <button
              onClick={() => speakShape(selectedShape)}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-2xl shadow-xs flex items-center justify-center gap-2 cursor-pointer transition-transform hover:scale-102"
            >
              <Volume2 className="w-4 h-4" />
              <span>Ovozli tushuntirishni eshitish</span>
            </button>
          </div>

          {/* Shapes Grid */}
          <div className="md:col-span-7 bg-white rounded-3xl p-5 sm:p-6 border-2 border-slate-100 shadow-md">
            <h3 className="font-bold text-slate-700 text-base mb-3">
              Barcha Geometrik Shakllar
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {SHAPES_DATA.map((s) => {
                const isSelected = selectedShape.id === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => {
                      setSelectedShape(s);
                      speakShape(s);
                    }}
                    className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center justify-center cursor-pointer group hover:scale-105 ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50 shadow-md ring-2 ring-emerald-200'
                        : 'border-slate-100 hover:border-emerald-200 hover:bg-slate-50'
                    }`}
                  >
                    <span className="text-4xl mb-1">{s.emoji}</span>
                    <span className="font-['Fredoka',sans-serif] text-xs sm:text-sm font-bold text-slate-800 group-hover:text-emerald-700">
                      {s.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* MODE 2: COLOR SORTING BASKETS */}
      {activeMode === 'colors' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-emerald-200 shadow-lg text-center max-w-3xl mx-auto">
          
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-6">
            <span>Bosqich: {colorStep + 1} / {colorItemsList.length}</span>
            <span className="text-amber-600 flex items-center gap-1">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              Ball: {colorScore}
            </span>
          </div>

          {/* Current Object to Sort */}
          <div className="bg-amber-50/60 border-2 border-dashed border-amber-300 rounded-3xl p-6 max-w-sm mx-auto mb-8">
            <div className="text-6xl sm:text-7xl mb-2 animate-bounce">
              {currentColorItem.emoji}
            </div>
            <div className="font-['Fredoka',sans-serif] text-xl sm:text-2xl font-black text-slate-800">
              {currentColorItem.name}
            </div>
            <div className="text-xs text-slate-500 font-semibold mt-1">
              Ushbu narsa qaysi rangdagi savatchaga mos keladi?
            </div>
          </div>

          {/* Color Baskets Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 max-w-2xl mx-auto">
            {COLORS_DATA.map((basket) => {
              const isSelected = selectedBasket === basket.id;
              const isCorrect = basket.id === currentColorItem.colorId;

              let cardStyle = 'bg-white border-2 border-slate-200 hover:border-emerald-400 hover:shadow-md';
              if (selectedBasket !== null) {
                if (isCorrect) {
                  cardStyle = 'bg-emerald-500 text-white border-emerald-600 shadow-lg scale-105';
                } else if (isSelected) {
                  cardStyle = 'bg-rose-400 text-white border-rose-500';
                }
              }

              return (
                <button
                  key={basket.id}
                  onClick={() => handleColorDrop(basket)}
                  disabled={selectedBasket !== null}
                  className={`p-4 rounded-2xl font-bold transition-all flex flex-col items-center justify-center cursor-pointer ${cardStyle}`}
                >
                  <div
                    className="w-10 h-10 rounded-full mb-2 shadow-inner border-2 border-white"
                    style={{ backgroundColor: basket.hex }}
                  />
                  <span className="font-['Fredoka',sans-serif] text-base">{basket.name} Savatchasi</span>
                </button>
              );
            })}
          </div>

        </div>
      )}

      {/* MODE 3: PATTERN COMPLETION */}
      {activeMode === 'patterns' && (
        <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-emerald-200 shadow-lg text-center max-w-2xl mx-auto">
          
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-6">
            <span>Naqsh {patternIndex + 1} / {PATTERN_CHALLENGES.length}</span>
            <span className="text-amber-600 flex items-center gap-1">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              Yulduzlar: {patternIndex + 1}
            </span>
          </div>

          <h2 className="font-['Fredoka',sans-serif] text-xl sm:text-2xl font-bold text-slate-800 mb-2">
            So'roq belgisi (?) o'rniga qaysi belgi kelishi kerak?
          </h2>
          <p className="text-xs text-slate-500 font-semibold mb-6">
            Ketma-ketlik va naqsh mantiqini diqqat bilan toping!
          </p>

          {/* Sequence Display */}
          <div className="bg-emerald-50/70 border-2 border-emerald-200 rounded-3xl p-6 sm:p-8 flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-8">
            {currentPattern.sequence.map((item, idx) => (
              <div
                key={idx}
                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center text-3xl sm:text-4xl shadow-xs border-2 ${
                  item === '❓'
                    ? 'bg-yellow-100 border-dashed border-amber-400 text-amber-700 animate-pulse'
                    : 'bg-white border-emerald-100'
                }`}
              >
                {item === '❓' && selectedPatternOpt !== null ? selectedPatternOpt : item}
              </div>
            ))}
          </div>

          {/* Choices */}
          <div className="grid grid-cols-4 gap-3 max-w-md mx-auto mb-6">
            {currentPattern.options.map((opt, idx) => {
              const isChosen = selectedPatternOpt === opt;
              const isRight = opt === currentPattern.correct;

              let btnClass = 'bg-white border-2 border-slate-200 text-slate-800 hover:border-emerald-400';
              if (selectedPatternOpt !== null) {
                if (isRight) {
                  btnClass = 'bg-emerald-500 border-emerald-600 text-white shadow-lg scale-105';
                } else if (isChosen) {
                  btnClass = 'bg-rose-400 border-rose-500 text-white';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handlePatternChoice(opt)}
                  disabled={selectedPatternOpt !== null}
                  className={`p-4 rounded-2xl text-3xl sm:text-4xl font-bold transition-all cursor-pointer ${btnClass}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {/* Feedback & Next */}
          {selectedPatternOpt !== null && (
            <div className="space-y-4 animate-in fade-in">
              <div className={`text-sm sm:text-base font-bold p-3 rounded-2xl max-w-md mx-auto ${
                isPatternCorrect ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-amber-100 text-amber-800 border border-amber-300'
              }`}>
                {isPatternCorrect ? '🎉 Ajoyib topqirlik! Barakalla!' : `💡 Maslahat: ${currentPattern.hint}`}
              </div>

              <button
                onClick={nextPattern}
                className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-extrabold px-8 py-3.5 rounded-2xl shadow-md flex items-center justify-center gap-2 mx-auto cursor-pointer transition-transform hover:scale-105"
              >
                <span>Keyingi naqsh</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
