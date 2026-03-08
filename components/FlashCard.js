'use client';

import { useState, useEffect } from 'react';

export default function FlashCard({ card, index, onSave, onRegenerate }) {
  const [flipped, setFlipped] = useState(false);
  const [saved, setSaved] = useState(false);
  const [isShuffling, setIsShuffling] = useState(false);

  const handleSave = (e) => {
    e.stopPropagation();
    setSaved(!saved);
    onSave && onSave(card, index);
  };

  const handleRegenerate = (e) => {
    e.stopPropagation();
    setIsShuffling(true);
    setFlipped(false);
    
    // Simulate a brief shuffle effect before callback
    setTimeout(() => {
      onRegenerate && onRegenerate(index);
      setIsShuffling(false);
    }, 400);
  };

  const handleFlip = () => {
    if (!isShuffling) {
      setFlipped(!flipped);
    }
  };

  return (
    <div
      className={`flashcard-container group relative ${flipped ? 'flipped' : ''} ${isShuffling ? 'animate-shuffle' : ''}`}
      style={{ height: '240px' }}
      onClick={handleFlip}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleFlip()}
      aria-label={`Flashcard ${index + 1}: Click to flip`}
    >
      <div className="flashcard-inner h-full w-full">
        {/* Front — Question */}
        <div className="flashcard-front glass-effect bg-white/90 dark:bg-gradient-to-br dark:from-blue-600/90 dark:to-indigo-700/90 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.3)] border border-blue-100 dark:border-white/20 flex flex-col p-6 overflow-hidden">
          {/* Decorative Corner */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 dark:bg-white/10 blur-2xl rounded-full -mr-12 -mt-12 group-hover:bg-blue-500/10 dark:group-hover:bg-white/20 transition-colors" />
          
          {/* Header */}
          <div className="flex items-center justify-between mb-4 relative z-10">
            <span className="flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 dark:bg-white/10 rounded-full text-[10px] font-bold text-blue-600 dark:text-blue-100 uppercase tracking-widest border border-blue-100 dark:border-white/10">
              <span className="w-1.5 h-1.5 bg-blue-500 dark:bg-blue-400 rounded-full animate-pulse" />
              Question {index + 1}
            </span>
            <div className="flex items-center gap-2 opacity-40 dark:opacity-60 group-hover:opacity-100 transition-opacity">
               <span className="text-[10px] text-gray-500 dark:text-blue-200">TAP TO REVEAL</span>
               <svg className="w-4 h-4 text-gray-400 dark:text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
              </svg>
            </div>
          </div>

          {/* Question Text */}
          <div className="flex-1 flex items-center justify-center relative z-10">
            <p className="text-gray-800 dark:text-white text-base sm:text-lg font-bold text-center leading-relaxed">
              {card.question}
            </p>
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-white/10 relative z-10" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={handleSave}
              className={`flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-xl transition-all duration-300 transform active:scale-95 ${
                saved
                  ? 'bg-yellow-400 text-yellow-900 shadow-lg shadow-yellow-500/20'
                  : 'bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-white hover:bg-gray-200 dark:hover:bg-white/20'
              }`}
            >
              {saved ? '★ Saved' : '☆ Save'}
            </button>
            <button
              onClick={handleRegenerate}
              className="flex items-center gap-1.5 text-xs font-bold px-4 py-2 bg-blue-50 dark:bg-indigo-500/30 text-blue-600 dark:text-white hover:bg-blue-100 dark:hover:bg-indigo-500/50 rounded-xl transition-all duration-300 transform active:rotate-12"
            >
              <svg className={`w-3.5 h-3.5 ${isShuffling ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Redo
            </button>
          </div>
        </div>

        {/* Back — Answer */}
        <div className="flashcard-back glass-effect bg-white/95 dark:bg-gradient-to-br dark:from-emerald-600/95 dark:to-teal-700/95 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.3)] border border-emerald-100 dark:border-white/20 flex flex-col p-6 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <span className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 dark:bg-white/10 rounded-full text-[10px] font-bold text-emerald-600 dark:text-emerald-100 uppercase tracking-widest border border-emerald-100 dark:border-white/10">
              <span className="w-1.5 h-1.5 bg-emerald-500 dark:bg-emerald-400 rounded-full" />
              Answer
            </span>
          </div>

          {/* Answer Text */}
          <div className="flex-1 flex items-center justify-center">
            <p className="text-gray-800 dark:text-white text-base sm:text-lg font-semibold text-center leading-relaxed">
              {card.answer}
            </p>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-center mt-4 pt-4 border-t border-gray-100 dark:border-white/10">
            <div className="flex items-center gap-2 text-gray-400 dark:text-emerald-100/60 text-[10px] font-bold tracking-widest">
              <span>TAP TO HIDE</span>
              <span>•</span>
              <span>I GOT IT</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
