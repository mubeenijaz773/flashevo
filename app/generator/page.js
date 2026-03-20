'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Script from 'next/script';
import { 
  LuZap, 
  LuClipboardList, 
  LuPaperclip, 
  LuTriangleAlert, 
  LuSettings, 
  LuCircleAlert, 
  LuRefreshCw, 
  LuLightbulb, 
  LuCheck, 
  LuHistory, 
  LuChartBar, 
  LuPartyPopper, 
  LuBookOpen, 
  LuCopy, 
  LuDownload, 
  LuPrinter, 
  LuLibrary,
  LuCpu
} from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa';
import FlashCardGrid from '@/components/FlashCardGrid';
import AdSenseBanner from '@/components/AdSenseBanner';
import StudyMode from '@/components/StudyMode';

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
  const [isStudyModeOpen, setIsStudyModeOpen] = useState(false);
  const [isFileLoading, setIsFileLoading] = useState(false);
  const resultsRef = useRef(null);
  const fileInputRef = useRef(null);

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
      preview: (cards[0]?.question?.slice(0, 60) || "") + '...',
    };
    const updated = [newEntry, ...history].slice(0, 5);
    setHistory(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {}
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsFileLoading(true);
    setError('');

    try {
      if (file.type === 'text/plain') {
        const content = await file.text();
        setText(content);
        setCharCount(content.length);
      } else if (file.type === 'application/pdf') {
        // PDF.js extraction
        if (!window.pdfjsLib) {
          throw new Error('PDF library is still loading. Please try again in a second.');
        }

        const arrayBuffer = await file.arrayBuffer();
        const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        let fullText = '';
        
        for (let i = 1; i <= Math.min(pdf.numPages, 10); i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          const strings = content.items.map(item => item.str);
          fullText += strings.join(' ') + '\n';
        }

        if (pdf.numPages > 10) {
          alert('Note: Only the first 10 pages were processed.');
        }

        setText(fullText);
        setCharCount(fullText.length);
      } else {
        throw new Error('Unsupported file type. Please upload a .txt or .pdf file.');
      }
    } catch (err) {
      setError(err.message || 'Error processing file.');
    } finally {
      setIsFileLoading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleGenerate = async (retryCount = 0) => {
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
    if (retryCount === 0) setProgress(0);

    // Simulate progress
    const progressInterval = setInterval(() => {
      setProgress((p) => Math.min(p + Math.random() * (retryCount > 0 ? 5 : 15), 90));
    }, 400);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, count, difficulty, subject }),
      });

      const data = await response.json();

      if (!response.ok) {
        // If it's a 503 or 429 and we haven't retried too many times on frontend
        if ((response.status === 503 || response.status === 429) && retryCount < 2) {
          clearInterval(progressInterval);
          setIsLoading(true); // Stay in loading state
          const delay = 3000 * (retryCount + 1);
          console.log(`Frontend retry ${retryCount + 1} in ${delay}ms...`);
          setTimeout(() => handleGenerate(retryCount + 1), delay);
          return;
        }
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
      if (retryCount === 0 || !isLoading) {
        // Only set loading to false if we are not in a recursive retry
         setIsLoading(false);
      }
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
    <>
      <Script 
        src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.min.js" 
        onLoad={() => {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.worker.min.js';
        }}
      />

      {isStudyModeOpen && (
        <StudyMode cards={flashcards} onClose={() => setIsStudyModeOpen(false)} />
      )}

      <div className="min-h-screen bg-gray-50 dark:bg-slate-900 pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-full text-sm font-semibold mb-4">
              <LuCpu className="w-4 h-4" />
              Powered by AI
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-3">
              AI Flashcard Generator
            </h1>
            <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
              Paste your WhatsApp chats, lecture notes, or upload a <strong className="text-blue-600 dark:text-blue-400">PDF/TXT</strong> file to get smart flashcards in seconds.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Input Panel */}
            <div className="lg:col-span-2 space-y-5">
              {/* Text Input */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 p-6">
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    <LuClipboardList className="w-4 h-4 text-blue-500" />
                    Your Study Material
                  </label>
                  <label className="cursor-pointer group flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg text-xs font-bold hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-all">
                    {isFileLoading ? (
                      <span className="w-3 h-3 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <LuPaperclip className="w-3.5 h-3.5" />
                    )}
                    {isFileLoading ? 'Extracting...' : 'Upload PDF/TXT'}
                    <input
                      ref={fileInputRef}
                      type="file"
                      className="hidden"
                      accept=".pdf,.txt"
                      onChange={handleFileUpload}
                      disabled={isFileLoading}
                    />
                  </label>
                </div>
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
                  <LuAlertTriangle className="w-3.5 h-3.5" /> Need at least 50 characters ({50 - charCount} more)
                </p>
              )}
            </div>

            {/* Options Row */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 p-6">
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4 flex items-center gap-2">
                <LuSettings className="w-4 h-4 text-blue-500" />
                Generation Settings
              </h3>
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
                <LuCircleAlert className="w-5 h-5 text-red-500 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-red-700 dark:text-red-400">Oops! Something went wrong</p>
                  <p className="text-sm text-red-600 dark:text-red-300 mt-1">{error}</p>
                  {error.includes('demand') || error.includes('overloaded') ? (
                    <button 
                      onClick={handleGenerate}
                      className="mt-3 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                    >
                      <LuRefreshCw className="w-3.5 h-3.5" /> Try generating again
                    </button>
                  ) : null}
                </div>
              </div>
            )}

            {/* Generate Button */}
            <button
              id="generate-button"
              onClick={() => handleGenerate()}
              disabled={isLoading || charCount < 50}
              className="w-full py-4 px-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white font-bold text-lg rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-3"
            >
              {isLoading ? (
                <>
                  <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>{progress > 90 ? "AI is busy, retrying..." : "AI is reading your notes..."}</span>
                </>
              ) : (
                <>
                  <LuZap className="w-5 h-5" />
                  Generate Flashcards
                </>
              )}
            </button>

            {/* Progress bar */}
            {isLoading && (
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                  <span>
                    {progress > 90 
                      ? "Hang tight! Model is at high capacity, retrying for you..." 
                      : `Generating card ${Math.min(Math.ceil((progress / 100) * count), count)} of ${count}...`}
                  </span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <div className="h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${progress > 90 ? 'bg-amber-500 animate-pulse' : 'bg-gradient-to-r from-blue-500 to-indigo-500'}`}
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
              <h3 className="font-semibold text-blue-800 dark:text-blue-300 mb-3 flex items-center gap-2 text-sm uppercase tracking-wider">
                <LuLightbulb className="w-4 h-4" /> Tips for Best Results
              </h3>
              <ul className="space-y-2 text-sm text-blue-700 dark:text-blue-400">
                <li className="flex items-start gap-2">
                  <LuCheck className="mt-1 w-3.5 h-3.5 flex-shrink-0" />
                  Paste 200–1000 words for best results
                </li>
                <li className="flex items-start gap-2">
                  <LuCheck className="mt-1 w-3.5 h-3.5 flex-shrink-0" />
                  WhatsApp group chats work perfectly
                </li>
                <li className="flex items-start gap-2">
                  <LuCheck className="mt-1 w-3.5 h-3.5 flex-shrink-0" />
                  Select the correct subject for better questions
                </li>
                <li className="flex items-start gap-2">
                  <LuCheck className="mt-1 w-3.5 h-3.5 flex-shrink-0" />
                  Use Hard mode for competitive exam prep
                </li>
                <li className="flex items-start gap-2">
                  <LuCheck className="mt-1 w-3.5 h-3.5 flex-shrink-0" />
                  Works with Urdu, Arabic, and English
                </li>
              </ul>
            </div>

            {/* History */}
            {history.length > 0 && (
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-5">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2 text-sm uppercase tracking-wider">
                  <LuHistory className="w-4 h-4" /> Recent Sets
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
                      <div className="text-gray-400 dark:text-gray-500 mt-1 flex items-center gap-1">📅 {h.date}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Stats */}
            {flashcards.length > 0 && (
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800/50 rounded-2xl p-5">
                <h3 className="font-semibold text-green-800 dark:text-green-300 mb-3 flex items-center gap-2 text-sm uppercase tracking-wider">
                  <LuChartBar className="w-4 h-4" /> Session Stats
                </h3>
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
                  <LuPartyPopper className="w-5 h-5 text-amber-500" />
                  Your Flashcards ({flashcards.length})
                </h2>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setIsStudyModeOpen(true)}
                    className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-sm font-bold rounded-xl transition-all shadow-md hover:shadow-blue-500/20 hover:-translate-y-0.5"
                  >
                    <LuBookOpen className="w-4 h-4" />
                    Start Study Mode
                  </button>
                  <button
                    onClick={handleWhatsAppShare}
                    className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                    Share on WhatsApp
                  </button>
                  <button
                    onClick={handleCopyAll}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-xl transition-colors"
                  >
                    <LuCopy className="w-4 h-4" /> Copy All
                  </button>
                  <button
                    onClick={handleDownloadPDF}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-xl transition-colors"
                  >
                    <LuDownload className="w-4 h-4" /> Download
                  </button>
                  <button
                    onClick={handlePrint}
                    className="no-print flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-xl transition-colors"
                  >
                    <LuPrinter className="w-4 h-4" /> Print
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
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 dark:bg-slate-800 rounded-2xl mb-6">
              <LuLibrary className="w-10 h-10 text-gray-400" />
            </div>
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
  </>
);
}

export default function GeneratorPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /></div>}>
      <GeneratorContent />
    </Suspense>
  );
}
