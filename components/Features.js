import { 
  LuGlobe, 
  LuFileText, 
  LuBrain, 
  LuZap, 
  LuHistory, 
  LuSparkles 
} from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa';

export default function Features() {
  const features = [
    {
      icon: <FaWhatsapp className="w-6 h-6" />,
      title: 'Flashcard Generator from WhatsApp',
      description:
        'The first flashcard generator from WhatsApp. Copy and paste your study group chats directly. Our AI extracts key learning points from chat messages.',
      color: 'from-green-400 to-emerald-500',
      bg: 'bg-green-50 dark:bg-green-900/20',
      border: 'border-green-100 dark:border-green-800/30',
    },
    {
      icon: <LuGlobe className="w-6 h-6" />,
      title: 'Supports Any Language',
      description:
        'Works with English, Urdu, Arabic, Hindi, and 100+ languages. Perfect for students across Pakistan, India, and the Middle East.',
      color: 'from-blue-400 to-indigo-500',
      bg: 'bg-blue-50 dark:bg-blue-900/20',
      border: 'border-blue-100 dark:border-blue-800/30',
    },
    {
      icon: <LuFileText className="w-6 h-6" />,
      title: 'Export & Share Easily',
      description:
        'Download your flashcards as PDF, copy all Q&A pairs as text, or share your study set on WhatsApp with one tap.',
      color: 'from-purple-400 to-pink-500',
      bg: 'bg-purple-50 dark:bg-purple-900/20',
      border: 'border-purple-100 dark:border-purple-800/30',
    },
    {
      icon: <LuBrain className="w-6 h-6" />,
      title: 'AI Flashcards for Matric & FSc',
      description:
        'Built for the Pakistani curriculum. Our AI generator creates perfect flashcards for Matric board exams, FSc, MDCAT, and ECAT subjects.',
      color: 'from-orange-400 to-red-500',
      bg: 'bg-orange-50 dark:bg-orange-900/20',
      border: 'border-orange-100 dark:border-orange-800/30',
    },
    {
      icon: <LuZap className="w-6 h-6" />,
      title: 'Instant Generation',
      description:
        'Get 5–20 customized flashcards in under 10 seconds. No waiting, no complicated setup — just paste and generate.',
      color: 'from-yellow-400 to-amber-500',
      bg: 'bg-yellow-50 dark:bg-yellow-900/20',
      border: 'border-yellow-100 dark:border-yellow-800/30',
    },
    {
      icon: <LuHistory className="w-6 h-6" />,
      title: 'Auto-Save History',
      description:
        'Your last 5 flashcard sets are saved locally in your browser. Come back anytime and pick up where you left off.',
      color: 'from-teal-400 to-cyan-500',
      bg: 'bg-teal-50 dark:bg-teal-900/20',
      border: 'border-teal-100 dark:border-teal-800/30',
    },
  ];

  return (
    <section id="features" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-full text-sm font-semibold mb-4">
            <LuSparkles className="w-4 h-4" /> Why Flashevo?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
            Everything You Need to{' '}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Study Smarter
            </span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Flashevo is the only study tool built specifically for the way modern students actually study —
            through WhatsApp groups, shared notes, and quick revision sessions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`${feature.bg} ${feature.border} border rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group`}
            >
              <div
                className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center text-white mb-4 shadow-md group-hover:scale-110 transition-transform duration-300`}
              >
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
