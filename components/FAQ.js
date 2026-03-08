'use client';

import { useState } from 'react';

const faqs = [
  {
    q: 'Is Flashevo completely free to use?',
    a: 'Yes! Flashevo is 100% free forever. You can generate as many flashcard sets as you need with no signup, no subscription, and no hidden fees. We use Neural Engine AI which provides a generous free tier.',
  },
  {
    q: 'Does it work with Urdu text?',
    a: 'Absolutely! Flashevo works with Urdu, Arabic, Hindi, English, and 100+ other languages. Our AI (Neural Engine) understands multilingual text perfectly, so you can paste Urdu notes and get flashcards in Urdu.',
  },
  {
    q: 'Can I use my WhatsApp group chat notes?',
    a: 'Yes, this is one of our most popular features! Simply open your WhatsApp study group, copy the important messages, paste them into Flashevo, and generate flashcards. The AI understands conversational text and extracts key study points.',
  },
  {
    q: 'How many flashcards does it generate per session?',
    a: 'You can choose between 5, 10, 15, or 20 flashcards per generation. We recommend 10 cards for most study sessions. For longer texts like full chapters, you can generate in multiple sessions.',
  },
  {
    q: 'Is my text/data private and secure?',
    a: 'We take privacy seriously. Your text is sent to Neural Engine AI for processing only — we do not store your input text on our servers. We use IP-based rate limiting only for abuse prevention. Please do not paste sensitive personal information.',
  },
  {
    q: 'How long should my input text be?',
    a: 'The minimum is 50 characters. For best results, paste 200–2000 words of study material. Shorter texts produce fewer meaningful questions, while very long texts might exceed token limits. A full textbook page works perfectly.',
  },
  {
    q: 'What subjects does Flashevo support?',
    a: 'All subjects! You can select from Biology, History, Mathematics, English, Chemistry, or General. You can also set it to Custom for any other subject. The AI adjusts its question style based on the subject you select.',
  },
  {
    q: 'Can I save and download my flashcards?',
    a: 'Yes! You can: 1) Download as PDF for offline study, 2) Copy all Q&A pairs as text, 3) Share your flashcard set link on WhatsApp, or 4) They auto-save in your browser so you can access your last 5 sets anytime.',
  },
  {
    q: 'What is the difference between Easy, Medium, and Hard difficulty?',
    a: 'Easy mode generates simple recall questions ("What is...?"). Medium creates application questions ("Why does...?", "How does...?"). Hard mode generates analysis and synthesis questions requiring deeper understanding, perfect for competitive exams.',
  },
  {
    q: 'Does it work for Matric and FSc exams in Pakistan?',
    a: 'Definitely! Flashevo was designed with Pakistani students in mind. Paste your Punjab Textbook Board content, past paper solutions, or WhatsApp notes from your academy, and get exam-ready flashcards perfectly matched to your board syllabus.',
  },
];

export default function FAQ({ limit }) {
  const [openIndex, setOpenIndex] = useState(null);
  const displayFaqs = limit ? faqs.slice(0, limit) : faqs;

  return (
    <section className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 rounded-full text-sm font-semibold mb-4">
            ❓ Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
            Frequently Asked{' '}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Everything you need to know about FlashGen AI. Can't find your answer?{' '}
            <a href="mailto:hello@flashevo.com" className="text-blue-600 dark:text-blue-400 hover:underline">
              Email us.
            </a>
          </p>
        </div>

        <div className="space-y-3">
          {displayFaqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 dark:border-slate-700 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between px-6 py-4 text-left bg-gray-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors duration-200"
              >
                <span className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base pr-4">
                  {faq.q}
                </span>
                <div
                  className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${
                    openIndex === index
                      ? 'bg-blue-500 text-white rotate-180'
                      : 'bg-gray-200 dark:bg-slate-600 text-gray-600 dark:text-gray-400'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 bg-white dark:bg-slate-900 animate-fade-in">
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm sm:text-base">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
