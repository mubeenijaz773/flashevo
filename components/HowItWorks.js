import Link from 'next/link';
import { 
  LuClipboardList, 
  LuSettings, 
  LuZap, 
  LuBookOpen, 
  LuRocket, 
  LuArrowRight 
} from 'react-icons/lu';

export default function HowItWorks() {
  const steps = [
    {
      step: '01',
      icon: <LuClipboardList className="w-8 h-8" />,
      title: 'Paste Your Text',
      description:
        'Copy any text — WhatsApp chat, lecture notes, textbook paragraph, or class handout — and paste it into the generator.',
      color: 'bg-blue-500',
      light: 'bg-blue-50 dark:bg-blue-900/20',
    },
    {
      step: '02',
      icon: <LuSettings className="w-8 h-8" />,
      title: 'Choose Your Settings',
      description:
        'Select how many flashcards you want (5–20), the difficulty level (Easy/Medium/Hard), and the subject area.',
      color: 'bg-indigo-500',
      light: 'bg-indigo-50 dark:bg-indigo-900/20',
    },
    {
      step: '03',
      icon: <LuZap className="w-8 h-8" />,
      title: 'Click Generate',
      description:
        'Our AI (powered by Neural Engine AI) reads your text, identifies key concepts, and creates perfectly structured Q&A flashcards.',
      color: 'bg-purple-500',
      light: 'bg-purple-50 dark:bg-purple-900/20',
    },
    {
      step: '04',
      icon: <LuBookOpen className="w-8 h-8" />,
      title: 'Study Your Flashcards',
      description:
        'Click any card to flip it and reveal the answer. Save your favorites, share on WhatsApp, or download as PDF.',
      color: 'bg-green-500',
      light: 'bg-green-50 dark:bg-green-900/20',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50/30 dark:from-slate-800 dark:to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-semibold mb-4">
            <LuRocket className="w-4 h-4" /> Super Simple Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
            How It Works in{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              4 Easy Steps
            </span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            From paste to study-ready flashcards in under 30 seconds. No registration, no credit card, no limits.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-20 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-blue-300 via-indigo-300 to-green-300 dark:from-blue-700 dark:via-indigo-700 dark:to-green-700" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center group">
                <div className="relative mb-6">
                  <div
                    className={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center text-white shadow-lg mb-2 group-hover:scale-110 transition-transform duration-300`}
                  >
                    {step.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-7 h-7 bg-white dark:bg-slate-800 border-2 border-gray-200 dark:border-slate-600 rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-gray-600 dark:text-gray-400">{step.step}</span>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed max-w-xs">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <Link
            href="/generator"
            className="inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
          >
            <LuZap className="w-6 h-6" />
            Start Generating Now — It's Free
            <LuArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
