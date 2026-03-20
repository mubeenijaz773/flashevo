'use client';

import { useState, useEffect } from 'react';
import { LuX, LuTrophy, LuMousePointer2, LuCircleCheck, LuCircleX } from 'react-icons/lu';

export default function StudyMode({ cards, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [stats, setStats] = useState({ easy: 0, hard: 0 });
  const [isFinished, setIsFinished] = useState(false);

  const currentCard = cards[currentIndex];

  const handleNext = (difficulty) => {
    if (difficulty === 'easy') setStats(s => ({ ...s, easy: s.easy + 1 }));
    else if (difficulty === 'hard') setStats(s => ({ ...s, hard: s.hard + 1 }));

    if (currentIndex < cards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/90 backdrop-blur-sm p-4">
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 max-w-md w-full text-center shadow-2xl scale-in">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
              <LuTrophy className="text-5xl text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Study Session Complete!</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">You've mastered {cards.length} flashcards.</p>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-2xl border border-green-100 dark:border-green-800/30">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.easy}</div>
              <div className="text-xs text-green-700 dark:text-green-500 uppercase font-semibold">Easy</div>
            </div>
            <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-2xl border border-amber-100 dark:border-amber-800/30">
              <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">{stats.hard}</div>
              <div className="text-xs text-amber-700 dark:text-amber-500 uppercase font-semibold">Hard</div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-all shadow-lg hover:shadow-blue-500/25"
          >
            Finish Study Session
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-900/90 backdrop-blur-md p-4 animate-in fade-in duration-300">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="text-white">
            <h2 className="text-xl font-bold">Study Mode</h2>
            <p className="text-blue-300 text-sm">Card {currentIndex + 1} of {cards.length}</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
          >
            <LuX className="w-6 h-6" />
          </button>
        </div>

        {/* Progress bar */}
        <div className="w-full h-1.5 bg-white/10 rounded-full mb-12 overflow-hidden">
          <div 
            className="h-full bg-blue-500 transition-all duration-500 ease-out"
            style={{ width: `${((currentIndex + 1) / cards.length) * 100}%` }}
          />
        </div>

        {/* Card Component */}
        <div 
          className="perspective-1000 w-full h-[400px] cursor-pointer group"
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <div className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
            {/* Front */}
            <div className="absolute inset-0 backface-hidden bg-white dark:bg-slate-800 rounded-3xl p-10 flex flex-col items-center justify-center text-center shadow-2xl border border-white/10">
              <span className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-6">Question</span>
              <p className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white leading-tight">
                {currentCard.question}
              </p>
              <div className="mt-12 text-gray-400 flex items-center gap-2 animate-bounce">
                <LuMousePointer2 className="w-4 h-4" />
                <span className="text-sm">Click to see answer</span>
              </div>
            </div>

            {/* Back */}
            <div className="absolute inset-0 backface-hidden rotate-y-180 bg-blue-600 dark:bg-indigo-600 rounded-3xl p-10 flex flex-col items-center justify-center text-center shadow-2xl border border-white/20">
              <span className="text-xs font-bold text-blue-100 uppercase tracking-widest mb-6">Answer</span>
              <p className="text-xl sm:text-2xl font-medium text-white leading-relaxed">
                {currentCard.answer}
              </p>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="mt-12 flex items-center justify-center gap-6">
          {isFlipped ? (
            <div className="flex gap-4 w-full max-w-sm animate-in slide-in-from-bottom-4">
              <button
                onClick={(e) => { e.stopPropagation(); handleNext('hard'); }}
                className="flex-1 py-4 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-2xl shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <LuCircleX className="w-5 h-5" /> Hard
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); handleNext('easy'); }}
                className="flex-1 py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-2xl shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <LuCircleCheck className="w-5 h-5" /> Easy
              </button>
            </div>
          ) : (
            <div className="text-white/40 text-sm font-medium">
              Flip the card to rate difficulty
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
        @keyframes scale-in {
          0% { transform: scale(0.9); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .scale-in { animation: scale-in 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); }
      `}</style>
    </div>
  );
}
