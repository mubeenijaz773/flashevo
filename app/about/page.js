import Link from 'next/link';
import AdSenseBanner from '@/components/AdSenseBanner';
import { 
  LuDna, 
  LuFlaskConical, 
  LuRuler, 
  LuScroll, 
  LuGlobe, 
  LuPenLine, 
  LuMonitor, 
  LuStethoscope, 
  LuSettings, 
  LuChartBar, 
  LuPalette,
  LuCpu,
  LuZap,
  LuLock,
  LuMail,
  LuHand
} from 'react-icons/lu';

export const metadata = {
  title: 'About Flashevo — Free AI Study Tool for Students',
  description:
    'Learn about Flashevo — built for students who want to study smarter using AI-powered flashcards from their WhatsApp chats and lecture notes.',
  alternates: { canonical: '/about' },
};

const subjects = [
  { icon: <LuDna className="w-3.5 h-3.5" />, name: 'Biology' },
  { icon: <LuFlaskConical className="w-3.5 h-3.5" />, name: 'Chemistry' },
  { icon: <LuRuler className="w-3.5 h-3.5" />, name: 'Mathematics' },
  { icon: <LuRuler className="w-3.5 h-3.5" />, name: 'Physics' },
  { icon: <LuScroll className="w-3.5 h-3.5" />, name: 'History' },
  { icon: <LuGlobe className="w-3.5 h-3.5" />, name: 'Geography' },
  { icon: <LuPenLine className="w-3.5 h-3.5" />, name: 'English' },
  { icon: <LuMonitor className="w-3.5 h-3.5" />, name: 'Computer Science' },
  { icon: <LuStethoscope className="w-3.5 h-3.5" />, name: 'Medicine' },
  { icon: <LuSettings className="w-3.5 h-3.5" />, name: 'Engineering' },
  { icon: <LuChartBar className="w-3.5 h-3.5" />, name: 'Economics' },
  { icon: <LuPalette className="w-3.5 h-3.5" />, name: 'Art' },
];

export default function AboutPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    mainEntity: {
      '@id': 'https://flashevo.com/#organization',
    },
    description: 'Learn about Flashevo, an AI-powered study tool for students.',
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://flashevo.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'About',
          item: 'https://flashevo.com/about',
        },
      ],
    },
  };

  return (
    <main className="min-h-screen bg-white dark:bg-slate-900 pt-24 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-full text-sm font-semibold mb-4">
            <LuHand className="w-4 h-4" /> Our Story
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
            About Flashevo
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Built by students, for students — because studying should be smarter, not harder.
          </p>
        </div>

        <AdSenseBanner slot="4444555566" format="auto" />

        {/* Mission */}
        <article className="prose prose-lg dark:prose-invert max-w-none">
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Mission</h2>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-6 border border-blue-100 dark:border-blue-800/30">
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                <strong>Flashevo exists to make quality education accessible to every student in the world</strong> —
                regardless of their resources, language, or location. We believe that the way you study matters more
                than how long you study, and we've built a tool that puts the power of AI directly in your hands.
              </p>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Why We Built This</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
              It started with a simple problem that millions of students face every day: you have tons of notes — 
              from your WhatsApp study groups, lecture recordings, textbook screenshots — but turning them into 
              something you can actually study from is time-consuming and boring.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
              Students in Pakistan, India, Bangladesh, and across South Asia particularly rely on WhatsApp for 
              sharing study notes. Teachers send notes on WhatsApp. Study groups discuss topics on WhatsApp. 
              But no existing tool could just take that chat and turn it into flashcards.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              So we built Flashevo. We used advanced Neural Engine AI models — which are genuinely among the 
              best language models in the world — to read your study material and create smart, exam-ready 
              flashcards automatically. The entire thing is free because we believe education shouldn't cost extra.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Subjects We Support</h2>
            <div className="flex flex-wrap gap-3">
              {subjects.map((subj, i) => (
                <span
                  key={i}
                  className="px-4 py-2 bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 rounded-xl text-sm font-medium border border-gray-200 dark:border-slate-700 flex items-center gap-2"
                >
                  <span className="text-blue-500">{subj.icon}</span>
                  {subj.name}
                </span>
              ))}
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Technology</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: <LuCpu className="w-6 h-6" />, title: 'Neural Engine AI', desc: 'Powered by a state-of-the-art Neural Engine for fast, accurate flashcard generation.' },
                { icon: <LuZap className="w-6 h-6" />, title: 'Next.js 14', desc: 'Built with the latest version of Next.js for lightning-fast performance and great SEO.' },
                { icon: <LuLock className="w-6 h-6" />, title: 'Privacy First', desc: 'Your text is never stored on our servers. We only use it to generate flashcards and then discard it.' },
                { icon: <LuGlobe className="w-6 h-6" />, title: 'Multi-language', desc: 'Supports 100+ languages including Urdu, Arabic, Hindi, and all major world languages.' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700">
                  <span className="text-blue-500">{item.icon}</span>
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white text-sm">{item.title}</div>
                    <div className="text-gray-500 dark:text-gray-400 text-xs mt-1 leading-relaxed">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Contact Us</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              We love hearing from our users! Whether you have feedback, a bug report, or just want to share 
              your success story, reach out:
            </p>
            <p className="mt-3 text-gray-600 dark:text-gray-400 flex items-center gap-2">
              <LuMail className="w-4 h-4 text-blue-500" /> Email:{' '}
              <a href="mailto:hello@flashevo.com" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
                hello@flashevo.com
              </a>
            </p>
          </section>
        </article>

        {/* CTA */}
        <div className="mt-12 text-center bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-3">Ready to Study Smarter?</h3>
          <p className="text-blue-100 mb-6">Join 50,000+ students using Flashevo to ace their exams.</p>
          <Link
            href="/generator"
            className="inline-flex items-center gap-2 px-8 py-3 bg-white text-blue-700 font-bold rounded-xl shadow-lg hover:bg-gray-50 transition-colors"
          >
            <LuZap className="w-5 h-5" /> Try Flashevo Free
          </Link>
        </div>
      </div>
    </main>
  );
}
