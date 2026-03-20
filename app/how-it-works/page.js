import Link from 'next/link';
import AdSenseBanner from '@/components/AdSenseBanner';
import FAQ from '@/components/FAQ';
import { 
  LuBookOpen, 
  LuGraduationCap, 
  LuRocket, 
  LuClipboardList, 
  LuSettings, 
  LuZap, 
  LuRefreshCw, 
  LuStar, 
  LuCheck 
} from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa';

export const metadata = {
  title: 'How Flashevo Works — Step-by-Step Guide',
  description:
    'Learn exactly how to use Flashevo to convert WhatsApp chats and lecture notes into study flashcards. Detailed guide with tips for best results.',
  alternates: { canonical: '/how-it-works' },
};

const tipsData = [
  {
    icon: <FaWhatsapp className="w-8 h-8" />,
    title: 'WhatsApp Chat Tips',
    tips: [
      'Open your study group and copy the text from recent discussions',
      'You can copy multiple messages at once — just select and copy',
      'Remove personal messages (names, greetings) for cleaner results',
      'Works best with factual content, not casual chit-chat',
    ],
  },
  {
    icon: <LuBookOpen className="w-8 h-8" />,
    title: 'Textbook Notes Tips',
    tips: [
      'Use one chapter or section at a time (500–1000 words ideal)',
      'Include definitions, key terms, and important facts',
      'Highlight or mark text before copying for topic-specific cards',
      'Paraphrase complex paragraphs before pasting for better questions',
    ],
  },
  {
    icon: <LuGraduationCap className="w-8 h-8" />,
    title: 'Exam Prep Tips',
    tips: [
      'Use Hard difficulty for challenging yourself before exams',
      'Generate multiple sets on different topics and mix them up',
      'Save your flashcard sets using the Save button for later review',
      'Print and cut out cards for offline physical study sessions',
    ],
  },
];

export default function HowItWorksPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to use Flashevo',
    description: 'A step-by-step guide to generating study flashcards from text and WhatsApp chats.',
    step: [
      {
        '@type': 'HowToStep',
        name: 'Find Study Material',
        text: 'Copy text from WhatsApp study groups, lecture notes, or textbooks.',
        url: 'https://flashevo.com/how-it-works#step-1',
      },
      {
        '@type': 'HowToStep',
        name: 'Paste in Generator',
        text: 'Paste the copied text into the Flashevo generator text area.',
        url: 'https://flashevo.com/how-it-works#step-2',
      },
      {
        '@type': 'HowToStep',
        name: 'Configure Settings',
        text: 'Choose the number of cards, difficulty level, and subject.',
        url: 'https://flashevo.com/how-it-works#step-3',
      },
      {
        '@type': 'HowToStep',
        name: 'Generate and Study',
        text: 'Click generate and start studying with your new interactive flashcards.',
        url: 'https://flashevo.com/how-it-works#step-4',
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white dark:bg-slate-900 pt-24 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-semibold mb-4">
            <LuRocket className="w-4 h-4" /> Complete Guide
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
            How Flashevo Works
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            From paste to study-ready flashcards in seconds. Here's exactly what happens when you use Flashevo.
          </p>
        </div>

        {/* Step by Step */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">The Complete Process</h2>
          <div className="space-y-6">
            {[
              {
                step: 1,
                icon: <LuClipboardList className="w-5 h-5" />,
                title: 'Step 1: Find Your Study Material',
                color: 'bg-blue-500',
                content: `Start by finding the text you want to convert into flashcards. This could be:
                
• **WhatsApp group chat messages** from your study group or teacher
• **Lecture notes** from your notebook, scanned and converted to text
• **Textbook paragraphs** — a page or section from any textbook
• **PDF notes** — copy text from any PDF document
• **Past paper answers** — model answers from past exam papers
• **YouTube video transcripts** — paste from auto-generated captions

The key is to use educational content with facts, definitions, concepts, or explanations. The more structured and informative the text, the better your flashcards will be.`,
              },
              {
                step: 2,
                icon: <LuClipboardList className="w-5 h-5" />,
                title: 'Step 2: Paste in the Generator',
                color: 'bg-indigo-500',
                content: `Go to the Flashevo Generator page and paste your text in the large text area. The minimum is 50 characters, but we recommend 200–1000 words for the best results.

You'll see a character counter at the bottom right of the text area so you know exactly how much text you've pasted.`,
              },
              {
                step: 3,
                icon: <LuSettings className="w-5 h-5" />,
                title: 'Step 3: Configure Your Settings',
                color: 'bg-purple-500',
                content: `Choose your preferences:

**Number of Cards:** Select 5, 10, 15, or 20. We recommend 10 for most study sessions. For comprehensive topic coverage, use 15–20.

**Difficulty Level:**
- *Easy* — Simple recall questions like "What is...?" Perfect for beginners.
- *Medium* — Application and understanding questions like "Why does...?" or "How does...?" Best for regular study.
- *Hard* — Analysis and synthesis questions requiring deep understanding. Perfect for A-levels, university, and competitive exams.

**Subject:** Selecting the right subject helps the AI create more appropriate questions for that field.`,
              },
              {
                step: 4,
                icon: <LuZap className="w-5 h-5" />,
                title: 'Step 4: Generate and Study',
                color: 'bg-green-500',
                content: `Click "Generate Flashcards" and watch the magic happen! Our AI sends your text to our Neural Engine, which analyzes the content and creates structured Q&A pairs.

**While studying:**
- Click any card to flip it and reveal the answer
- Use the Save button to mark cards you want to review again
- Use the Redo button to regenerate a specific card if you don't like it

**After studying:**
- Download as PDF for offline study
- Copy All to paste in a notes app or WhatsApp
- Share on WhatsApp with one click
- Print and cut out for physical flashcards`,
              },
            ].map((step, i) => (
              <div key={i} className="flex gap-4 sm:gap-6">
                <div className={`flex-shrink-0 w-12 h-12 ${step.color} rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg`}>
                  {step.step}
                </div>
                <div className="flex-1 bg-gray-50 dark:bg-slate-800 rounded-2xl p-6 border border-gray-100 dark:border-slate-700">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-blue-500">{step.icon}</span>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">{step.title}</h3>
                  </div>
                  <div className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed whitespace-pre-line">
                    {step.content}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tips Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Tips for Best Results
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tipsData.map((tip, i) => (
              <div key={i} className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-5 shadow-sm">
                <div className="text-blue-500 mb-3">{tip.icon}</div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-3">{tip.title}</h3>
                <ul className="space-y-2">
                  {tip.tips.map((t, j) => (
                    <li key={j} className="text-xs text-gray-600 dark:text-gray-400 flex items-start gap-2">
                      <LuCheck className="text-green-500 mt-0.5 flex-shrink-0 w-3 h-3" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <AdSenseBanner slot="7777888899" format="auto" />

        {/* FAQ */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Common Questions
          </h2>
          <FAQ limit={6} />
        </section>

        {/* CTA */}
        <div className="text-center bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-3">Ready to Try It?</h3>
          <p className="text-blue-100 mb-6 max-w-lg mx-auto">
            Now that you know how it works, give it a try. Paste any text and get flashcards in 10 seconds — free!
          </p>
          <Link
            href="/generator"
            className="inline-flex items-center gap-2 px-10 py-4 bg-white text-blue-700 font-bold text-lg rounded-2xl shadow-xl hover:bg-gray-50 transition-colors"
          >
            <LuZap className="w-5 h-5" /> Start Generating Now
          </Link>
        </div>
      </div>
    </main>
  );
}
