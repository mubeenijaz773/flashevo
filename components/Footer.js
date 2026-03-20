import Link from 'next/link';
import { LuZap, LuMail, LuHeart, LuCircleCheck, LuCpu } from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 dark:bg-slate-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center shadow">
                <LuZap className="text-white w-5 h-5" />
              </div>
              <span className="font-extrabold text-xl text-white">
                Flashevo
              </span>
            </Link>
            <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
              The smartest way to create study flashcards. Paste any text — WhatsApp chats, lecture notes, textbook
              paragraphs — and get AI-generated flashcards in seconds. 100% free.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a
                href="https://wa.me/923064729693?text=Hi%20Flashevo%20Team!"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-green-600 hover:bg-green-500 rounded-full flex items-center justify-center transition-colors"
                aria-label="Contact us on WhatsApp"
              >
                <FaWhatsapp className="w-5 h-5 text-white" />
              </a>
              <a
                href="mailto:hello@flashevo.com"
                className="w-9 h-9 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center transition-colors"
                aria-label="Email us"
              >
                <LuMail className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { href: '/', label: 'Home' },
                { href: '/generator', label: 'Flashcard Generator', icon: LuZap },
                { href: '/how-it-works', label: 'How It Works' },
                { href: '/blog', label: 'Blog' },
                { href: '/about', label: 'About Us' },
                { href: '/contact', label: 'Contact Us' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-blue-400 transition-colors duration-200 flex items-center gap-2"
                  >
                    {link.icon && <link.icon className="w-3.5 h-3.5" />}
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Legal</h3>
            <ul className="space-y-3">
              {[
                { href: '/privacy-policy', label: 'Privacy Policy' },
                { href: '/terms-of-service', label: 'Terms of Service' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-blue-400 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 p-3 bg-gray-800 rounded-xl">
              <p className="text-xs text-gray-500 leading-relaxed flex items-center gap-2">
                <LuMail className="w-3.5 h-3.5 text-blue-400" />
                <a href="mailto:hello@flashevo.com" className="text-blue-400 hover:text-blue-300">
                  hello@flashevo.com
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500 flex items-center gap-1.5 flex-wrap justify-center sm:justify-start">
            © {currentYear} Flashevo. All rights reserved. Made with <LuHeart className="inline w-3 h-3 text-red-500" /> for students everywhere.
          </p>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-green-900/30 text-green-400 border border-green-800/50">
              <LuCircleCheck className="w-3 h-3" />
              100% Free Forever
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-blue-900/30 text-blue-400 border border-blue-800/50">
              <LuCpu className="w-3 h-3" />
              Powered by AI
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
