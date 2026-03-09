'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import FlashCardGrid from '@/components/FlashCardGrid';
import AdSenseBanner from '@/components/AdSenseBanner';

const STORAGE_KEY = 'flashevo_history';

function GeneratorContent() {
  const searchParams = useSearchParams();
  const subjectParam = searchParams.get('subject') || 'General';

  const [text, setText] = useState('');
  const [count, setCount] = useState(10);
  const [difficulty, setDifficulty] = useState('Medium');
  const [subject, setSubject] = useState(
    ['general','biology','history','math','english','chemistry'].includes(subjectParam.toLowerCase())
      ? subjectParam.charAt(0).toUpperCase() + subjectParam.slice(1).toLowerCase()
      : 'General'
  );
  const [flashcards, setFlashcards] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [progress, setProgress] = useState(0);
  const [history, setHistory] = useState([]);
  const [activeHistoryTab, setActiveHistoryTab] = useState(null);
  const [charCount, setCharCount] = useState(0);
  const resultsRef = useRef(null);

  // Load history from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setHistory(JSON.parse(stored));
    } catch {}
  }, []);

  const saveToHistory = (cards, meta) => {
    const newEntry = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      subject: meta.subject,
      count: cards.length,
      cards,
      preview: cards[0]?.question?.slice(0, 60) + '...',
    };
    const updated = [newEntry, ...history].slice(0, 5);
    setHistory(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {}
  };

  const handleGenerate = async () => {
    if (!text.trim()) {
      setError('Please paste some text to generate flashcards from.');
      return;
    }
    if (text.trim().length < 50) {
      setError('Please provide at least 50 characters of study material.');
      return;
    }

    setError('');
    setFlashcards([]);
    setIsLoading(true);
    setProgress(0);

    // Simulate progress
    const progressInterval = setInterval(() => {
      setProgress((p) => Math.min(p + Math.random() * 15, 90));
    }, 400);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, count, difficulty, subject }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate flashcards.');
      }

      setProgress(100);
      setFlashcards(data.flashcards);
      saveToHistory(data.flashcards, { subject });

      // Scroll to results
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 300);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      clearInterval(progressInterval);
      setIsLoading(false);
    }
  };

  const handleCopyAll = () => {
    const text = flashcards
      .map((card, i) => `Q${i + 1}: ${card.question}\nA${i + 1}: ${card.answer}`)
      .join('\n\n');
    navigator.clipboard.writeText(text).then(() => {
      alert('All flashcards copied to clipboard!');
    });
  };

  const handleDownloadPDF = () => {
    const content = flashcards
      .map((card, i) => `Q${i + 1}: ${card.question}\n\nA${i + 1}: ${card.answer}`)
      .join('\n\n---\n\n');
    const blob = new Blob(
      [`Flashevo — Flashcard Set\nSubject: ${subject} | Difficulty: ${difficulty}\nGenerated: ${new Date().toLocaleDateString()}\n\n${'='.repeat(50)}\n\n${content}`],
      { type: 'text/plain' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `flashcards-${subject.toLowerCase()}-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleWhatsAppShare = () => {
    const preview = flashcards
      .slice(0, 3)
      .map((card, i) => `Q${i + 1}: ${card.question}`)
      .join('\n');
    const message = `📚 Check out these AI flashcards I made with Flashevo!\n\n${preview}\n\n...and ${flashcards.length - 3} more!\n\n🔗 Create your own FREE: https://flashevo.com`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleRegenerate = (index) => {
    // Reset that specific card to trigger re-render
    const updated = [...flashcards];
    const card = updated[index];
    updated.splice(index, 1, { ...card, _key: Date.now() });
    setFlashcards(updated);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-10">
          <span className="inline-block px-4 py-1.5 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-full text-sm font-semibold mb-4">
            🤖 Powered by Neural Engine AI
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-3">
            AI Flashcard Generator
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
            Paste your WhatsApp chats, lecture notes, textbook paragraphs, or any study material and get
            smart flashcards in seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Input Panel */}
          <div className="lg:col-span-2 space-y-5">
            {/* Text Input */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 p-6">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                📋 Your Study Material
              </label>
              <div className="relative">
                <textarea
                  id="study-text-input"
                  value={text}
                  onChange={(e) => {
                    setText(e.target.value);
                    setCharCount(e.target.value.length);
                    setError('');
                  }}
                  placeholder="Paste your WhatsApp chat, lecture notes, textbook paragraph, or any study material here...

Example:
Photosynthesis is the process used by plants and other organisms to convert light energy into chemical energy...

Or paste your WhatsApp group chat:
Ahmed: Pakistan was founded in 1947
Sara: The capital is Islamabad
Teacher: Remember the first governor-general was Muhammad Ali Jinnah"
                  className="w-full h-52 resize-none rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-white text-sm p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-gray-400 dark:placeholder-gray-600"
                />
                <div className="absolute bottom-3 right-4 text-xs text-gray-400 dark:text-gray-600">
                  {charCount.toLocaleString()} / 15,000 chars
                </div>
              </div>
              {charCount > 0 && charCount < 50 && (
                <p className="text-xs text-amber-600 dark:text-amber-400 mt-2 flex items-center gap-1">
                  <span>⚠️</span> Need at least 50 characters ({50 - charCount} more)
                </p>
              )}
            </div>

            {/* Options Row */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 p-6">
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">⚙️ Generation Settings</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5">
                    Number of Cards
                  </label>
                  <select
                    id="card-count-select"
                    value={count}
                    onChange={(e) => setCount(Number(e.target.value))}
                    className="w-full rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-white text-sm px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value={5}>5 cards</option>
                    <option value={10}>10 cards (recommended)</option>
                    <option value={15}>15 cards</option>
                    <option value={20}>20 cards</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5">
                    Difficulty Level
                  </label>
                  <select
                    id="difficulty-select"
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-white text-sm px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Easy">Easy — Recall</option>
                    <option value="Medium">Medium — Understanding</option>
                    <option value="Hard">Hard — Analysis</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5">
                    Subject
                  </label>
                  <select
                    id="subject-select"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-white text-sm px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="General">General</option>
                    <option value="Biology">Biology</option>
                    <option value="History">History</option>
                    <option value="Math">Mathematics</option>
                    <option value="English">English</option>
                    <option value="Chemistry">Chemistry</option>
                    <option value="Physics">Physics</option>
                    <option value="Custom">Custom</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 flex items-start gap-3">
                <span className="text-2xl">😕</span>
                <div className="flex-1">
                  <p className="text-sm font-medium text-red-700 dark:text-red-400">Oops! Something went wrong</p>
                  <p className="text-sm text-red-600 dark:text-red-300 mt-1">{error}</p>
                  {error.includes('demand') || error.includes('overloaded') ? (
                    <button 
                      onClick={handleGenerate}
                      className="mt-3 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                    >
                      <span className="text-lg">🔄</span> Try generating again
                    </button>
                  ) : null}
                </div>
              </div>
            )}

            {/* Generate Button */}
            <button
              id="generate-button"
              onClick={handleGenerate}
              disabled={isLoading || charCount < 50}
              className="w-full py-4 px-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white font-bold text-lg rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-3"
            >
              {isLoading ? (
                <>
                  <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>AI is reading your notes...</span>
                </>
              ) : (
                <>
                  <span className="text-2xl">⚡</span>
                  Generate Flashcards
                </>
              )}
            </button>

            {/* Progress bar */}
            {isLoading && (
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                  <span>Generating card {Math.min(Math.ceil((progress / 100) * count), count)} of {count}...</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <div className="h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            {/* AdSense between input and results */}
            <AdSenseBanner slot="1111222233" format="rectangle" />
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Tips Card */}
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800/50 rounded-2xl p-5">
              <h3 className="font-semibold text-blue-800 dark:text-blue-300 mb-3 flex items-center gap-2">
                <span>💡</span> Tips for Best Results
              </h3>
              <ul className="space-y-2 text-sm text-blue-700 dark:text-blue-400">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5">✓</span>
                  Paste 200–1000 words for best results
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5">✓</span>
                  WhatsApp group chats work perfectly
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5">✓</span>
                  Select the correct subject for better questions
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5">✓</span>
                  Use Hard mode for competitive exam prep
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5">✓</span>
                  Works with Urdu, Arabic, and English
                </li>
              </ul>
            </div>

            {/* History */}
            {history.length > 0 && (
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-5">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <span>🕐</span> Recent Sets
                </h3>
                <div className="space-y-2">
                  {history.map((h) => (
                    <button
                      key={h.id}
                      onClick={() => {
                        setFlashcards(h.cards);
                        setActiveHistoryTab(h.id);
                        resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className={`w-full text-left p-3 rounded-xl border text-xs transition-all ${
                        activeHistoryTab === h.id
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                          : 'border-gray-100 dark:border-slate-700 hover:border-gray-300 dark:hover:border-slate-600'
                      }`}
                    >
                      <div className="font-medium text-gray-900 dark:text-white mb-1">
                        {h.subject} — {h.count} cards
                      </div>
                      <div className="text-gray-500 dark:text-gray-400 truncate">{h.preview}</div>
                      <div className="text-gray-400 dark:text-gray-500 mt-1">📅 {h.date}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Stats */}
            {flashcards.length > 0 && (
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800/50 rounded-2xl p-5">
                <h3 className="font-semibold text-green-800 dark:text-green-300 mb-3">📊 Session Stats</h3>
                <div className="space-y-2 text-sm text-green-700 dark:text-green-400">
                  <div className="flex justify-between">
                    <span>Cards generated</span>
                    <span className="font-bold">{flashcards.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Subject</span>
                    <span className="font-bold">{subject}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Difficulty</span>
                    <span className="font-bold">{difficulty}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Section */}
        {(flashcards.length > 0 || isLoading) && (
          <div ref={resultsRef} className="mt-10 space-y-6">
            {/* Action buttons */}
            {flashcards.length > 0 && !isLoading && (
              <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700">
                <h2 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  🎉 Your Flashcards ({flashcards.length})
                </h2>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={handleWhatsAppShare}
                    className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold rounded-xl transition-colors"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Share on WhatsApp
                  </button>
                  <button
                    onClick={handleCopyAll}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-xl transition-colors"
                  >
                    📋 Copy All
                  </button>
                  <button
                    onClick={handleDownloadPDF}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-xl transition-colors"
                  >
                    ⬇️ Download
                  </button>
                  <button
                    onClick={handlePrint}
                    className="no-print flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-xl transition-colors"
                  >
                    🖨️ Print
                  </button>
                </div>
              </div>
            )}

            {/* Flashcard Grid */}
            <FlashCardGrid
              cards={flashcards}
              isLoading={isLoading}
              count={count}
              onSave={(card, index) => console.log('Saved card:', index)}
              onRegenerate={handleRegenerate}
            />
          </div>
        )}

        {/* Empty state */}
        {!isLoading && flashcards.length === 0 && (
          <div className="mt-16 text-center">
            <div className="text-7xl mb-4">📚</div>
            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Your flashcards will appear here
            </h3>
            <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
              Paste your study material above and click "Generate Flashcards" to get started. It's free and takes
              only seconds!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function GeneratorPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /></div>}>
      <GeneratorContent />
    </Suspense>
  );
}
