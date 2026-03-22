import './globals.css';
import Script from 'next/script';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: {
    default: 'AI Flashcard Generator — Turn Notes into Flashcards | Flashevo',
    template: '%s | Flashevo',
  },
  description:
    'Free AI flashcard generator for students. Paste WhatsApp chats or notes and get smart study flashcards instantly. Perfect for Matric, FSc, and MDCAT prep.',
  keywords: [
    'AI flashcard generator',
    'flashcard maker from notes',
    'WhatsApp notes to flashcards',
    'study flashcards',
    'make flashcards from text',
    'free flashcard generator',
    'AI study tool Pakistan',
    'flashcard maker for matric students',
    'AI flashcards for FSc students',
  ],
  authors: [{ name: 'Flashevo Team' }],
  creator: 'Flashevo',
  publisher: 'Flashevo',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://flashevo.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://flashevo.com',
    siteName: 'Flashevo',
    title: 'Flashevo — Turn Notes & WhatsApp Chats into Flashcards Instantly',
    description:
      'Free AI flashcard generator. Paste your WhatsApp chat, lecture notes, or any text and get smart study flashcards in seconds.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Flashevo — AI Flashcard Generator',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Flashevo — Turn Notes & WhatsApp Chats into Flashcards Instantly',
    description:
      'Free AI flashcard generator. Paste your WhatsApp chat, lecture notes, or any text and get smart study flashcards in seconds.',
    images: ['/og-image.png'],
    creator: '@flashevo',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || 'your-google-verification-code',
  },
  other: {
    "google-adsense-account": "ca-pub-5139086903878164"
  }
};

export default function RootLayout({ children }) {
  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_ID || 'ca-pub-xxxxxxxxxxxxxxxxx';
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-XXXXXXXXXX';

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <link rel="canonical" href="https://flashevo.com" />
        <link rel="icon" href="/favicon.ico" />

        {/* Google AdSense */}
        <Script
          id="adsense-init"
          strategy="afterInteractive"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`}
          crossOrigin="anonymous"
        />

        {/* Google Analytics */}
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        />
        <Script id="google-analytics-inline" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${gaId}');
          `}
        </Script>

        {/* Dark mode initialization script to prevent FOUC */}
        <Script id="dark-mode-init" strategy="beforeInteractive">
          {`
            (function() {
              try {
                var mode = localStorage.getItem('theme');
                if (mode === 'dark' || (!mode && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                }
              } catch(e) {}
            })();
          `}
        </Script>
      </head>
      <body className="bg-white dark:bg-slate-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
