import Link from 'next/link';
import { 
  LuBookOpen, 
  LuBrain, 
  LuGraduationCap, 
  LuSmartphone, 
  LuMicroscope, 
  LuPencil, 
  LuCalendar, 
  LuZap,
  LuArrowRight
} from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa';

export const metadata = {
  title: 'Study Tips & Flashcard Guides — Flashevo Blog',
  description:
    'Study tips, flashcard guides, and exam strategies for students. Learn how to study smarter with AI tools, active recall, spaced repetition, and more.',
  alternates: { canonical: '/blog' },
};

export const blogPosts = [
  {
    slug: '10-best-study-techniques-pakistani-students-2025',
    title: '10 Best Study Techniques for Pakistani Students in 2025',
    excerpt:
      'Learn the most effective study methods for Pakistani students. Best techniques for Matric, FSc, and university exams using AI flashcards and active recall.',
    date: 'February 28, 2025',
    category: 'Study Tips',
    readTime: '8 min read',
    icon: <LuBookOpen />,
    color: 'bg-blue-50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-800/30',
    tagColor: 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300',
  },
  {
    slug: 'how-to-use-whatsapp-for-studying',
    title: 'How to Make Flashcards from WhatsApp Notes in 2025',
    excerpt:
      'Turn your WhatsApp study group messages into flashcards. Learn how to extract key information and convert notes to flashcards free with AI.',
    date: 'February 22, 2025',
    category: 'WhatsApp Study',
    readTime: '6 min read',
    icon: <FaWhatsapp />,
    color: 'bg-green-50 dark:bg-green-900/20 border-green-100 dark:border-green-800/30',
    tagColor: 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300',
  },
  {
    slug: 'complete-guide-active-recall-study-method',
    title: 'Active Recall Study Method — Complete Guide for Students',
    excerpt:
      'Active recall is the #1 study method for long-term memory. This guide explains how to use flashcards to implement active recall and get better grades.',
    date: 'February 15, 2025',
    category: 'Study Science',
    readTime: '10 min read',
    icon: <LuBrain />,
    color: 'bg-purple-50 dark:bg-purple-900/20 border-purple-100 dark:border-purple-800/30',
    tagColor: 'bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300',
  },
  {
    slug: 'how-to-prepare-matric-exams-with-ai-tools',
    title: 'How to Study for Matric Exams Using AI Flashcards',
    excerpt:
      'Complete study plan for Pakistani Matric students. Use AI flashcards for Biology, Chemistry, Math, and Urdu to rank high in your board exams.',
    date: 'February 8, 2025',
    category: 'Exam Prep',
    readTime: '12 min read',
    icon: <LuGraduationCap />,
    color: 'bg-orange-50 dark:bg-orange-900/20 border-orange-100 dark:border-orange-800/30',
    tagColor: 'bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300',
  },
  {
    slug: 'best-free-study-apps-students-pakistan',
    title: 'Best Free Study Tools for Matric Students in Pakistan',
    excerpt:
      'Curated list of free study apps for Pakistani students. Includes AI flashcard makers, past paper apps, and video platforms for Matric and FSc prep.',
    date: 'January 30, 2025',
    category: 'App Reviews',
    readTime: '7 min read',
    icon: <LuSmartphone />,
    color: 'bg-teal-50 dark:bg-teal-900/20 border-teal-100 dark:border-teal-800/30',
    tagColor: 'bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300',
  },
  {
    slug: 'spaced-repetition-double-memory-retention',
    title: 'How Spaced Repetition Can Double Your Memory Retention',
    excerpt:
      'Learn the science behind spaced repetition — the technique used by medical students and language learners worldwide. Find out how to combine it with flashcards for maximum retention.',
    date: 'January 22, 2025',
    category: 'Study Science',
    readTime: '9 min read',
    icon: <LuMicroscope />,
    color: 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-100 dark:border-indigo-800/30',
    tagColor: 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300',
  },
];

export default function BlogPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Flashevo Blog',
    description: 'Study tips, flashcard guides, and exam strategies for students.',
    url: 'https://flashevo.com/blog',
    publisher: {
      '@id': 'https://flashevo.com/#organization',
    },
    blogPost: blogPosts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      datePublished: new Date(post.date).toISOString().split('T')[0],
      url: `https://flashevo.com/blog/${post.slug}`,
    })),
  };

  return (
    <main className="min-h-screen bg-white dark:bg-slate-900 pt-24 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-full text-sm font-semibold mb-4 flex items-center gap-2 w-fit mx-auto">
            <LuPencil className="w-4 h-4" /> Study Smart
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
            Study Tips & Flashcard Guides
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
            Expert advice, study strategies, and AI learning guides for students who want to get better grades
            with less effort.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className={`block group rounded-2xl border p-6 ${post.color} hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
            >
              <div className="text-4xl mb-4 text-gray-700 dark:text-white">{post.icon}</div>
              <div className="flex items-center gap-2 mb-3">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${post.tagColor}`}>
                  {post.category}
                </span>
                <span className="text-xs text-gray-400 dark:text-gray-500">{post.readTime}</span>
              </div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                {post.title}
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-3 mb-4">
                {post.excerpt}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400 dark:text-gray-500 flex items-center gap-1">
                  <LuCalendar className="w-3 h-3" /> {post.date}
                </span>
                <span className="text-blue-600 dark:text-blue-400 text-sm font-medium group-hover:underline flex items-center gap-1">
                  Read more <LuArrowRight className="w-3 h-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-3">Apply What You Learn</h3>
          <p className="text-blue-100 mb-6">Use Flashevo to create flashcards from any study material — free!</p>
          <Link
            href="/generator"
            className="inline-flex items-center gap-2 px-8 py-3 bg-white text-blue-700 font-bold rounded-xl shadow-lg hover:bg-gray-50 transition-colors"
          >
            <LuZap className="w-5 h-5" /> Try the Flashcard Generator
          </Link>
        </div>
      </div>
    </main>
  );
}
