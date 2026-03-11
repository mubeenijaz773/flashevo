import Link from 'next/link';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import AdSenseBanner from '@/components/AdSenseBanner';

export const metadata = {
  title: 'AI Flashcard Generator — Turn Notes & WhatsApp Chats into Flashcards | Flashevo',
  description:
    'Free AI flashcard generator for students. Paste WhatsApp chats, lecture notes, or any text and get smart study flashcards instantly. No signup required.',
  alternates: { canonical: '/' },
};

// JSON-LD Structured Data
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://flashevo.com/#website',
      url: 'https://flashevo.com',
      name: 'Flashevo',
      description: 'Turn Notes & WhatsApp Chats into Flashcards Instantly',
      publisher: { '@id': 'https://flashevo.com/#organization' },
    },
    {
      '@type': 'Organization',
      '@id': 'https://flashevo.com/#organization',
      name: 'Flashevo',
      url: 'https://flashevo.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://flashevo.com/favicon.ico',
      },
      sameAs: [
        'https://twitter.com/flashevo',
      ],
    },
    {
      '@type': 'WebApplication',
      '@id': 'https://flashevo.com/#webapp',
      name: 'Flashevo',
      url: 'https://flashevo.com',
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      description:
        'Free AI-powered flashcard generator that converts WhatsApp chats, lecture notes, and study material into interactive flashcards.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Is Flashevo free?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, Flashevo is 100% free with no signup required.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does it work with WhatsApp chats?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes! You can paste WhatsApp chat messages directly and get instant flashcards.',
          },
        },
      ],
    },
  ],
};

const stats = [
  { value: '50,000+', label: 'Students' },
  { value: '1M+', label: 'Flashcards Generated' },
  { value: '100%', label: 'Free Forever' },
  { value: '10 sec', label: 'Average Generation Time' },
];

const subjects = [
  { icon: '🧬', name: 'Biology', color: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' },
  { icon: '📜', name: 'History', color: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300' },
  { icon: '📝', name: 'English', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300' },
  { icon: '⚗️', name: 'Chemistry', color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300' },
  { icon: '📐', name: 'Mathematics', color: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300' },
  { icon: '🔭', name: 'Physics', color: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300' },
  { icon: '🌍', name: 'Geography', color: 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300' },
  { icon: '💻', name: 'Computer', color: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300' },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section */}
      <Hero />

      {/* Stats Bar */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {stats.map((stat, i) => (
              <div key={i} className="text-white">
                <div className="text-3xl sm:text-4xl font-extrabold">{stat.value}</div>
                <div className="text-blue-200 text-sm mt-1 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AdSense Slot 1 — After hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdSenseBanner slot="1234567890" format="auto" />
      </div>

      {/* Features */}
      <Features />

      {/* How It Works */}
      <HowItWorks />

      {/* Subject Examples */}
      <section className="py-16 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mb-4">
            AI Flashcards for Matric & FSc Students
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-10 max-w-xl mx-auto">
            The #1 study tool for students in Pakistan. Flashevo is optimized for Punjab, Sindh, Federal, and KPK board exam preparation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {subjects.map((subj, i) => (
              <Link
                key={i}
                href={`/generator?subject=${subj.name.toLowerCase()}`}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm ${subj.color} hover:scale-105 transition-transform duration-200 border border-transparent hover:border-current`}
              >
                <span className="text-xl">{subj.icon}</span>
                {subj.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AdSense Slot 2 — After features */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdSenseBanner slot="0987654321" format="auto" />
      </div>

      {/* Testimonials */}
      <Testimonials />

      {/* FAQ */}
      <FAQ limit={8} />

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-6 leading-tight">
            Ready to Study Smarter?
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Join 50,000+ students who are already using Flashevo to get better grades with less effort.
            Start generating flashcards in 10 seconds — completely free.
          </p>
          <Link
            href="/generator"
            id="final-cta-button"
            className="inline-flex items-center gap-3 px-12 py-5 bg-white hover:bg-gray-50 text-blue-700 font-bold text-xl rounded-2xl shadow-2xl hover:shadow-white/20 transition-all duration-300 hover:-translate-y-1 group"
          >
            <span className="text-2xl group-hover:scale-125 transition-transform">⚡</span>
            Start Generating Flashcards Now
          </Link>
          <p className="text-blue-200 text-sm mt-6">No signup • 100% free • Works instantly</p>
        </div>
      </section>
    </>
  );
}
