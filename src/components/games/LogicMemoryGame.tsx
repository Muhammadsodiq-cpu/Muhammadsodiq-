import React, { useState, useEffect } from 'react';
import { MEMORY_CARD_SETS, LOGIC_CHALLENGES } from '../../data/logicData';
import { LogicChallenge } from '../../types';
import { soundManager } from '../../utils/audio';
import { Volume2, Sparkles, CheckCircle2, RotateCcw, Brain, Layers, HelpCircle, Star, ArrowRight } from 'lucide-react';

interface LogicMemoryGameProps {
  onWinStars: (count: number, badgeId?: string) => void;
}

type LogicMode = 'memory' | 'odd-one' | 'who-what';

interface MemoryCard {
  uniqueId: string;
  itemId: string;
  name: string;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export const LogicMemoryGame: React.FC<LogicMemoryGameProps> = ({ onWinStars }) => {
  const [activeMode, setActiveMode] = useState<LogicMode>('memory');

  // Memory Game State
  const [cardSetType, setCardSetType] = useState<'animals' | 'fruits' | 'school'>('animals');
  const [cards, setCards] = useState<MemoryCard[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isMemoryWon, setIsMemoryWon] = useState(false);

  // Logic Puzzles State
  const [oddIndex, setOddIndex] = useState(0);
  const [selectedOddOpt, setSelectedOddOpt] = useState<string | null>(null);

  // Init Memory Game cards
  const initMemoryGame = (setType: 'animals' | 'fruits' | 'school' = cardSetType) => {
    const rawItems = MEMORY_CARD_SETS[setType];
    // Create pairs (6 items = 12 cards)
    const paired: MemoryCard[] = [];
    rawItems.forEach((item) => {
      paired.push({
        uniqueId: `${item.id}-a`,
        itemId: item.id,
        name: item.name,
        emoji: item.emoji,
        isFlipped: false,
        isMatched: false
      });
      paired.push({
        uniqueId: `${item.id}-b`,
        itemId: item.id,
        name: item.name,
        emoji: item.emoji,
        isFlipped: false,
        isMatched: false
      });
    });

    // Shuffle
    const shuffled = paired.sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setFlippedCards([]);
    setMoves(0);
    setIsMemoryWon(false);
  };

  useEffect(() => {
    initMemoryGame(cardSetType);
  }, [cardSetType]);

  const handleCardClick = (index: number) => {
    if (cards[index].isFlipped || cards[index].isMatched || flippedCards.length >= 2) {
      return;
    }

    soundManager.playCardFlip();
    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedCards, index];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(prev => prev + 1);
      const [idx1, idx2] = newFlipped;

      if (cards[idx1].itemId === cards[idx2].itemId) {
        // MATCH!
        setTimeout(() => {
          soundManager.playCorrect();
          const matchedCards = [...cards];
          matchedCards[idx1].isMatched = true;
          matchedCards[idx2].isMatched = true;
          setCards(matchedCards);
          setFlippedCards([]);

          // Check if all matched
          if (matchedCards.every(c => c.isMatched)) {
            setIsMemoryWon(true);
            onWinStars(5, 'badge_memory_champion');
          }
        }, 500);
      } else {
        // NO MATCH -> Flip back
        setTimeout(() => {
          soundManager.playWrong();
          const resetCards = [...cards];
          resetCards[idx1].isFlipped = false;
          resetCards[idx2].isFlipped = false;
          setCards(resetCards);
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  // Odd One Out / Who What handler
  const currentLogicList = React.useMemo(() => {
    if (activeMode === 'odd-one') {
      return LOGIC_CHALLENGES.filter(c => c.type === 'odd-one-out');
    }
    return LOGIC_CHALLENGES.filter(c => c.type === 'food-match' || c.type === 'home-match');
  }, [activeMode]);

  const currentLogic = currentLogicList[oddIndex % currentLogicList.length] || LOGIC_CHALLENGES[0];

  const handleLogicSelect = (optionId: string, isCorrect: boolean) => {
    if (selectedOddOpt !== null) return;
    setSelectedOddOpt(optionId);

    if (isCorrect) {
      soundManager.playCorrect();
      onWinStars(1);
    } else {
      soundManager.playWrong();
    }
  };

  const nextLogicPuzzle = () => {
    soundManager.playPop();
    if (oddIndex + 1 >= currentLogicList.length) {
      onWinStars(3, 'badge_memory_champion');
    }
    setOddIndex(prev => (prev + 1) % currentLogicList.length);
    setSelectedOddOpt(null);
  };

  return (
    <div className="max-w-5xl mx-auto p-3 sm:p-6 space-y-5">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-purple-500 via-indigo-500 to-purple-600 rounded-3xl p-5 sm:p-7 text-white shadow-lg shadow-purple-500/20 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-3xl">🧠</span>
            <h1 className="font-['Fredoka',sans-serif] text-2xl sm:text-3xl font-extrabold">
              Mantiq va Xotira
            </h1>
          </div>
          <p className="text-purple-100 text-xs sm:text-sm font-semibold max-w-lg">
            Xotira kartalarini topish, ortiqchasini ajratish va mantiqiy bog'liqliklarni o'rganish!
          </p>
        </div>

        {/* Mode switcher */}
        <div className="flex bg-white/20 p-1.5 rounded-2xl backdrop-blur-xs gap-1">
          <button
            onClick={() => {
              soundManager.playPop();
              setActiveMode('memory');
            }}
            className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeMode === 'memory' ? 'bg-white text-purple-700 shadow-xs' : 'text-white hover:bg-white/10'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Xotira Kartalari</span>
          </button>

          <button
            onClick={() => {
              soundManager.playPop();
              setActiveMode('odd-one');
              setOddIndex(0);
              setSelectedOddOpt(null);
            }}
            className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeMode === 'odd-one' ? 'bg-white text-purple-700 shadow-xs' : 'text-white hover:bg-white/10'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>Ortiqchasini Top</span>
          </button>

          <button
            onClick={() => {
              soundManager.playPop();
              setActiveMode('who-what');
              setOddIndex(0);
              setSelectedOddOpt(null);
            }}
            className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeMode === 'who-what' ? 'bg-white text-purple-700 shadow-xs' : 'text-white hover:bg-white/10'
            }`}
          >
            <span>🐾</span>
            <span>Kim nima yeydi?</span>
          </button>
        </div>
      </div>

      {/* MODE 1: MEMORY CARDS */}
      {activeMode === 'memory' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-purple-200 shadow-lg text-center">
          
          {/* Card Set Selector & Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-100">
            <div className="flex gap-2">
              {[
                { id: 'animals', label: 'Hayvonlar 🦁' },
                { id: 'fruits', label: 'Mevalar 🍎' },
                { id: 'school', label: 'Maktab 📚' }
              ].map((set) => (
                <button
                  key={set.id}
                  onClick={() => {
                    soundManager.playPop();
                    setCardSetType(set.id as 'animals' | 'fruits' | 'school');
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    cardSetType === set.id
                      ? 'bg-purple-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {set.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4 text-xs font-bold text-slate-600">
              <span>Urinishlar: <strong className="text-purple-700">{moves}</strong></span>
              <button
                onClick={() => initMemoryGame()}
                className="flex items-center gap-1 text-purple-600 hover:text-purple-800 cursor-pointer font-bold"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Qaytadan boshlash</span>
              </button>
            </div>
          </div>

          {!isMemoryWon ? (
            /* Cards Grid */
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 sm:gap-4 max-w-2xl mx-auto">
              {cards.map((card, idx) => {
                const isOpen = card.isFlipped || card.isMatched;
                return (
                  <button
                    key={card.uniqueId}
                    onClick={() => handleCardClick(idx)}
                    disabled={card.isMatched}
                    className={`aspect-square rounded-2xl border-2 font-bold text-3xl sm:text-4xl transition-all duration-300 transform flex flex-col items-center justify-center cursor-pointer ${
                      isOpen
                        ? 'bg-purple-50 border-purple-400 rotate-0 shadow-md scale-100'
                        : 'bg-gradient-to-tr from-purple-500 to-indigo-600 border-purple-400 text-white shadow-xs hover:scale-105'
                    } ${card.isMatched ? 'opacity-85 border-emerald-400 bg-emerald-50' : ''}`}
                  >
                    {isOpen ? (
                      <div className="flex flex-col items-center animate-in zoom-in-75 duration-150">
                        <span>{card.emoji}</span>
                        <span className="text-[10px] font-bold text-purple-900 mt-1 max-w-[60px] truncate">
                          {card.name}
                        </span>
                      </div>
                    ) : (
                      <span className="text-xl sm:text-2xl opacity-70">❓</span>
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="py-8 animate-in zoom-in-90 text-center">
              <div className="text-6xl mb-3">🎉</div>
              <h2 className="font-['Fredoka',sans-serif] text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
                Barcha Juftliklarni Topdingiz!
              </h2>
              <p className="text-slate-600 font-semibold mb-6">
                Siz {moves} ta urinishda xotira jumboqini yechdingiz va 5 ta oltin yulduz oldingiz!
              </p>
              <button
                onClick={() => initMemoryGame()}
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-6 py-3 rounded-2xl flex items-center gap-2 mx-auto cursor-pointer shadow-md"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Yana bir bor o'ynash</span>
              </button>
            </div>
          )}

        </div>
      )}

      {/* MODE 2 & 3: LOGIC PUZZLES (Ortiqchasini top & Who what) */}
      {(activeMode === 'odd-one' || activeMode === 'who-what') && (
        <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-purple-200 shadow-lg text-center max-w-2xl mx-auto">
          
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-6">
            <span>Savol {oddIndex + 1} / {currentLogicList.length}</span>
            <span className="text-amber-600 flex items-center gap-1">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              Yulduzlar: {oddIndex + 1}
            </span>
          </div>

          <div className="bg-purple-50/70 border-2 border-purple-100 rounded-3xl p-6 mb-6">
            <h2 className="font-['Fredoka',sans-serif] text-xl sm:text-2xl font-bold text-slate-800 mb-2">
              {currentLogic.prompt}
            </h2>
            <button
              onClick={() => soundManager.speak(currentLogic.prompt)}
              className="inline-flex items-center gap-1 text-xs text-purple-600 font-bold hover:underline cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" /> Savolni eshitish
            </button>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6">
            {currentLogic.options.map((opt) => {
              const isSelected = selectedOddOpt === opt.id;
              const isCorrect = opt.isCorrect;

              let btnStyle = 'bg-white border-2 border-slate-200 text-slate-800 hover:border-purple-300 hover:bg-purple-50';
              if (selectedOddOpt !== null) {
                if (isCorrect) {
                  btnStyle = 'bg-emerald-500 border-emerald-600 text-white shadow-lg scale-102';
                } else if (isSelected) {
                  btnStyle = 'bg-rose-400 border-rose-500 text-white';
                }
              }

              return (
                <button
                  key={opt.id}
                  onClick={() => handleLogicSelect(opt.id, opt.isCorrect)}
                  disabled={selectedOddOpt !== null}
                  className={`p-5 rounded-2xl transition-all flex flex-col items-center justify-center cursor-pointer ${btnStyle}`}
                >
                  <span className="text-4xl sm:text-5xl mb-2">{opt.emoji}</span>
                  <span className="font-['Fredoka',sans-serif] text-base sm:text-lg font-bold">
                    {opt.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Explanation & Next */}
          {selectedOddOpt !== null && (
            <div className="space-y-4 animate-in fade-in">
              <div className="bg-purple-50 border border-purple-200 p-4 rounded-2xl text-xs sm:text-sm font-semibold text-slate-700">
                {currentLogic.options.find(o => o.id === selectedOddOpt)?.reason}
              </div>

              <button
                onClick={nextLogicPuzzle}
                className="bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-extrabold px-8 py-3.5 rounded-2xl shadow-md flex items-center justify-center gap-2 mx-auto cursor-pointer transition-transform hover:scale-105"
              >
                <span>Keyingi jumboq</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
