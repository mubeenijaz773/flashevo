export const metadata = {
  title: 'AI Flashcard Generator — Turn WhatsApp Chats & Notes into Cards',
  description:
    'Transform your study notes and WhatsApp group chats into interactive flashcards using AI. High-intent generator for Matric, FSc, and university students.',
  alternates: { canonical: '/generator' },
};

export default function GeneratorLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "Flashevo AI Flashcard Generator",
    "description": "Turn notes and WhatsApp chats into flashcards using AI",
    "url": "https://flashevo.com/generator",
    "applicationCategory": "EducationApplication",
    "isAccessibleForFree": true,
    "offers": {"@type": "Offer", "price": "0"}
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
