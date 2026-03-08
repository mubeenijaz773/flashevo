import Link from 'next/link';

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
      'Discover the most effective study methods tailored for Pakistani students preparing for Matric, FSc, and university exams. From active recall to AI flashcards.',
    date: 'February 28, 2025',
    category: 'Study Tips',
    readTime: '8 min read',
    emoji: '📚',
    color: 'bg-blue-50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-800/30',
    tagColor: 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300',
  },
  {
    slug: 'how-to-use-whatsapp-for-studying',
    title: 'How to Use WhatsApp for Studying (And Turn Chats into Flashcards)',
    excerpt:
      'Your WhatsApp study group is a goldmine of knowledge. Learn how to organize your chats, extract key information, and convert them into smart flashcards with AI.',
    date: 'February 22, 2025',
    category: 'WhatsApp Study',
    readTime: '6 min read',
    emoji: '💬',
    color: 'bg-green-50 dark:bg-green-900/20 border-green-100 dark:border-green-800/30',
    tagColor: 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300',
  },
  {
    slug: 'complete-guide-active-recall-study-method',
    title: 'Complete Guide to Active Recall: The #1 Study Method',
    excerpt:
      'Active recall is scientifically proven to be the most effective way to study. This complete guide explains how it works and how to use flashcards to implement it.',
    date: 'February 15, 2025',
    category: 'Study Science',
    readTime: '10 min read',
    emoji: '🧠',
    color: 'bg-purple-50 dark:bg-purple-900/20 border-purple-100 dark:border-purple-800/30',
    tagColor: 'bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300',
  },
  {
    slug: 'how-to-prepare-matric-exams-with-ai-tools',
    title: 'How to Prepare for Matric Exams with AI Tools',
    excerpt:
      'A comprehensive guide for Pakistani Matric students on using AI tools like FlashGen AI to prepare smarter. Includes subject-specific tips for Biology, Chemistry, Math, and Urdu.',
    date: 'February 8, 2025',
    category: 'Exam Prep',
    readTime: '12 min read',
    emoji: '🎓',
    color: 'bg-orange-50 dark:bg-orange-900/20 border-orange-100 dark:border-orange-800/30',
    tagColor: 'bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300',
  },
  {
    slug: 'best-free-study-apps-students-pakistan',
    title: 'Best Free Study Apps for Students in Pakistan',
    excerpt:
      'A curated list of the best free study apps available to Pakistani students in 2025, including AI tools, past paper apps, video learning platforms, and more.',
    date: 'January 30, 2025',
    category: 'App Reviews',
    readTime: '7 min read',
    emoji: '📱',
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
    emoji: '🔬',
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
          <span className="inline-block px-4 py-1.5 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-full text-sm font-semibold mb-4">
            ✍️ Study Smart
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
              <div className="text-4xl mb-4">{post.emoji}</div>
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
                <span className="text-xs text-gray-400 dark:text-gray-500">📅 {post.date}</span>
                <span className="text-blue-600 dark:text-blue-400 text-sm font-medium group-hover:underline">
                  Read more →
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
            ⚡ Try the Flashcard Generator
          </Link>
        </div>
      </div>
    </main>
  );
}
