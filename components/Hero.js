'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Hero() {
  const [inputText, setInputText] = useState('');
  const [typed, setTyped] = useState('');
  
  const placeholderTexts = [
    'WhatsApp chat messages...',
    'lecture notes...',
    'textbook paragraphs...',
    'any study material...',
  ];
  
  useEffect(() => {
    let i = 0;
    let j = 0;
    let currentText = '';
    let isDeleting = false;
    
    const type = () => {
      const fullText = placeholderTexts[i % placeholderTexts.length];
      if (!isDeleting) {
        currentText = fullText.slice(0, j + 1);
        j++;
        if (j === fullText.length) {
          isDeleting = true;
          setTimeout(type, 1500);
          return;
        }
      } else {
        currentText = fullText.slice(0, j - 1);
        j--;
        if (j === 0) {
          isDeleting = false;
          i++;
        }
      }
      setTyped(currentText);
      setTimeout(type, isDeleting ? 40 : 70);
    };
    
    const timeout = setTimeout(type, 800);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 dark:from-slate-900 dark:via-blue-950/20 dark:to-indigo-950/20 pt-24 pb-16 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-300/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left: Text content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium mb-6 border border-blue-200 dark:border-blue-800/50">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
              Powered by Neural Engine AI • Free Forever
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight mb-6">
              Turn Your Notes into{' '}
              <span className="relative">
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Flashcards
                </span>
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 300 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 9C72 3 150 1 299 9"
                    stroke="#3B82F6"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity="0.4"
                  />
                </svg>
              </span>
              {' '}in{' '}
              <span className="text-blue-600 dark:text-blue-400">10 Seconds</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Paste your <strong>WhatsApp chats</strong>, lecture notes, or textbook text — and our AI creates
              smart, personalized flashcards instantly. Study smarter, not harder.
            </p>

            {/* Quick input demo */}
            <div className="max-w-xl mx-auto lg:mx-0 mb-8">
              <div className="bg-white dark:bg-slate-800 rounded-2xl border-2 border-blue-200 dark:border-blue-800 shadow-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-red-400 rounded-full" />
                  <div className="w-3 h-3 bg-yellow-400 rounded-full" />
                  <div className="w-3 h-3 bg-green-400 rounded-full" />
                  <span className="text-xs text-gray-400 dark:text-gray-500 ml-2">Paste your text here...</span>
                </div>
                <p className="text-gray-400 dark:text-gray-500 text-sm font-mono min-h-[24px]">
                  {typed}<span className="animate-pulse text-blue-500">|</span>
                </p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="/generator"
                id="hero-cta-primary"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group"
              >
                <span className="text-2xl group-hover:scale-125 transition-transform">⚡</span>
                Try It Free Now
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="/how-it-works"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 text-gray-700 dark:text-gray-200 font-semibold text-lg rounded-2xl border border-gray-200 dark:border-slate-700 shadow-md transition-all duration-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                See How It Works
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="mt-8 flex flex-wrap items-center gap-4 justify-center lg:justify-start text-sm text-gray-500 dark:text-gray-400">
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                No signup required
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                100% Free
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Works with Urdu text
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                WhatsApp friendly
              </span>
            </div>
          </div>

          {/* Right: Visual Demo Cards */}
          <div className="flex-1 relative w-full max-w-lg mx-auto">
            <div className="relative">
              {/* Background card */}
              <div className="absolute top-6 left-6 right-0 h-full bg-blue-200/50 dark:bg-blue-900/30 rounded-3xl" />
              <div className="absolute top-3 left-3 right-0 h-full bg-blue-300/40 dark:bg-blue-800/30 rounded-3xl" />
              
              {/* Main card */}
              <div className="relative bg-white dark:bg-slate-800 rounded-3xl shadow-2xl p-8 border border-gray-100 dark:border-slate-700">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm font-semibold text-blue-600 bg-blue-50 dark:bg-blue-900/40 px-3 py-1 rounded-full">
                    📚 Biology — Card 3 of 10
                  </span>
                  <span className="text-xs text-gray-400">Click to flip</span>
                </div>
                
                <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-6 mb-4 text-white text-center min-h-[120px] flex items-center justify-center">
                  <p className="text-lg font-semibold leading-relaxed">
                    What is the process by which plants convert sunlight into energy?
                  </p>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                    <span>🔄</span>
                    <span>Click card to see answer</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="text-yellow-500 hover:text-yellow-400 transition-colors">⭐ Save</button>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg animate-bounce">
                ✨ AI Generated
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 text-gray-700 dark:text-gray-300 text-xs font-medium px-3 py-1.5 rounded-full shadow-lg">
                ⚡ Generated in 3 seconds
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
