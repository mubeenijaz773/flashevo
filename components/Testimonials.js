import Image from 'next/image';
import { 
  LuStar, 
  LuBookOpen, 
  LuFlaskConical, 
  LuBook, 
  LuPercent, 
  LuStethoscope, 
  LuSettings 
} from 'react-icons/lu';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Fatima Khan',
      role: 'Matric Student, Lahore',
      avatar: 'https://ui-avatars.com/api/?name=Fatima+Khan&background=3B82F6&color=fff&size=80',
      quote:
        'I copied my WhatsApp biology group chat into Flashevo and got 15 perfect flashcards in literally 5 seconds! I used them for my matric board exam and scored a 90%. This tool is a lifesaver!',
      stars: 5,
      subject: 'Biology',
      icon: <LuBookOpen className="w-3.5 h-3.5" />,
    },
    {
      name: 'Ahmed Raza',
      role: 'HSSC Student, Karachi',
      avatar: 'https://ui-avatars.com/api/?name=Ahmed+Raza&background=10B981&color=fff&size=80',
      quote:
        'Our teacher sends notes on WhatsApp every day. I paste them into Flashevo and get ready-made study cards. It even works with Urdu text! My chemistry grades have improved so much this semester.',
      stars: 5,
      subject: 'Chemistry',
      icon: <LuFlaskConical className="w-3.5 h-3.5" />,
    },
    {
      name: 'Zara Malik',
      role: 'University Student, Islamabad',
      avatar: 'https://ui-avatars.com/api/?name=Zara+Malik&background=8B5CF6&color=fff&size=80',
      quote:
        'I tried every flashcard app but they all required manual input. Flashevo is the only one that actually reads my notes and creates questions automatically. Saved me 3+ hours of study prep every week!',
      stars: 5,
      subject: 'History',
      icon: <LuBook className="w-3.5 h-3.5" />,
    },
    {
      name: 'Bilal Sheikh',
      role: 'O-Level Student, Faisalabad',
      avatar: 'https://ui-avatars.com/api/?name=Bilal+Sheikh&background=F59E0B&color=fff&size=80',
      quote:
        'The PDF download feature is amazing. I print my flashcards and paste them on my wall. Flashevo understands difficult math concepts and breaks them down into simple questions. Highly recommended!',
      stars: 5,
      subject: 'Mathematics',
      icon: <LuPercent className="w-3.5 h-3.5" />,
    },
    {
      name: 'Sana Tariq',
      role: 'Medical Student, Rawalpindi',
      avatar: 'https://ui-avatars.com/api/?name=Sana+Tariq&background=EC4899&color=fff&size=80',
      quote:
        'As a medical student I have huge amounts of text to memorize. Flashevo helps me create flashcards from my lecture slides. The Hard difficulty mode is perfect for challenging myself before exams.',
      stars: 5,
      subject: 'Medicine',
      icon: <LuStethoscope className="w-3.5 h-3.5" />,
    },
    {
      name: 'Omar Hussain',
      role: 'Engineering Student, Lahore',
      avatar: 'https://ui-avatars.com/api/?name=Omar+Hussain&background=06B6D4&color=fff&size=80',
      quote:
        'I use it to study for my engineering exams. The AI actually creates conceptual questions, not just factual ones. This is so useful for understanding formulas and concepts deeply. My GPA went from 2.9 to 3.6!',
      stars: 5,
      subject: 'Engineering',
      icon: <LuSettings className="w-3.5 h-3.5" />,
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50/50 to-indigo-50/30 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-300 rounded-full text-sm font-semibold mb-4">
            <LuStar className="w-4 h-4 fill-current" /> Student Success Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
            Loved by{' '}
            <span className="bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
              50,000+ Students
            </span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            From Karachi to Islamabad, students across Pakistan and South Asia are using Flashevo to ace their
            exams.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 dark:border-slate-700"
            >
              {/* Stars */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(t.stars)].map((_, i) => (
                  <LuStar key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                ))}
                <span className="ml-2 text-xs font-bold text-gray-500 dark:text-gray-400 flex items-center gap-1">
                  {t.icon} {t.subject}
                </span>
              </div>

              {/* Quote */}
              <blockquote className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-5 italic">
                "{t.quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full border-2 border-blue-200 dark:border-blue-800"
                  loading="lazy"
                />
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white text-sm">{t.name}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
