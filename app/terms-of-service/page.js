export const metadata = {
  title: 'Terms of Service — Flashevo',
  description:
    'Flashevo Terms of Service. Read our acceptable use policy, disclaimer of AI accuracy, and terms governing your use of Flashevo.',
  alternates: { canonical: '/terms-of-service' },
};

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-white dark:bg-slate-900 pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">Terms of Service</h1>
          <p className="text-gray-500 dark:text-gray-400">Last updated: March 8, 2025</p>
        </div>

        <div className="prose prose-gray dark:prose-invert max-w-none space-y-8 text-gray-600 dark:text-gray-400">

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">1. Agreement to Terms</h2>
            <p>
              By accessing or using Flashevo at flashevo.com ("Service"), you agree to be bound by these
              Terms of Service ("Terms"). If you do not agree to these Terms, please do not use the Service.
              These Terms apply to all visitors, users, and others who access or use the Service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">2. Description of Service</h2>
            <p>
              Flashevo is a free, web-based tool that uses artificial intelligence (Neural Engine AI) to
              generate educational flashcards from text input provided by users. The Service is provided free of
              charge and is intended for educational purposes only.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">3. Acceptable Use Policy</h2>
            <p>You agree to use the Service only for lawful purposes. You must NOT use the Service to:</p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>Generate content that is illegal, harmful, threatening, abusive, or discriminatory</li>
              <li>Paste and process confidential, proprietary, or personally identifiable information of others</li>
              <li>Attempt to bypass, disable, or interfere with rate limiting or security features</li>
              <li>Scrape, crawl, or use automated tools to generate flashcards at scale</li>
              <li>Use the Service for commercial gain in ways that are competitive with Flashevo</li>
              <li>Impersonate any person or entity or falsely claim affiliation with any person or entity</li>
              <li>Violate any applicable local, national, or international laws or regulations</li>
              <li>Upload or transmit viruses, malware, or any other harmful code</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">4. No Storage of User Data</h2>
            <p>
              <strong>We do not store your input text.</strong> Text you paste into the generator is sent to
              our Neural Engine AI for processing and is not retained on our servers. The generated flashcards are
              returned to your browser only. Browser-based history (your last 5 sets) is stored locally on your
              device using browser Local Storage and is never transmitted to our servers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">5. Educational Use Only</h2>
            <p>
              The Service is designed and intended for educational purposes, specifically to help students create
              study flashcards. While you may use the Service for personal, non-commercial educational activities,
              you may not resell, sublicense, or commercially exploit the generated content.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">6. Disclaimer of AI Accuracy</h2>
            <p>
              <strong>IMPORTANT:</strong> Flashevo uses artificial intelligence to generate flashcards. While
              we strive to provide high-quality output, we make no representations or warranties, express or
              implied, about the accuracy, completeness, or reliability of AI-generated flashcard content.
            </p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>The AI may occasionally generate incorrect, incomplete, or misleading information</li>
              <li>Always verify important facts from authoritative sources (textbooks, teachers, official resources)</li>
              <li>Do not rely solely on Flashevo flashcards for critical academic decisions</li>
              <li>The quality of output depends on the quality and length of your input text</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">7. Intellectual Property</h2>
            <p>
              The Flashevo website, including its design, code, branding, and non-AI-generated content, is
              owned by Flashevo and protected by copyright and intellectual property laws. You may not copy,
              reproduce, or distribute our website content without permission.
            </p>
            <p>
              Flashcards generated from YOUR text input are considered your content. We claim no ownership over
              the AI-generated flashcards derived from text you provide.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">8. Rate Limiting</h2>
            <p>
              To ensure fair access for all users and prevent abuse, we implement rate limiting: a maximum of
              10 flashcard generation requests per IP address per hour. Attempting to circumvent rate limiting
              through VPNs, proxies, or other means may result in your access being blocked.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">9. Service Availability</h2>
            <p>
              We strive to maintain high availability but cannot guarantee uninterrupted access. The Service may
              be temporarily unavailable due to maintenance, updates, high load, or AI
              API limitations. We are not liable for any downtime or service interruptions.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">10. Limitation of Liability</h2>
            <p>
              TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, FLASHEVO SHALL NOT BE LIABLE FOR ANY
              INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING WITHOUT LIMITATION,
              LOSS OF PROFITS, DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES, RESULTING FROM YOUR USE OF OR
              INABILITY TO USE THE SERVICE.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">11. Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms at any time. We will notify users of significant changes
              by updating the date at the top of this page. Your continued use of the Service after changes
              constitutes acceptance of the new Terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">12. Contact</h2>
            <p>Questions about these Terms? Contact us:</p>
            <p>📧 Email: <a href="mailto:hello@flashevo.com" className="text-blue-600 dark:text-blue-400">hello@flashevo.com</a></p>
            <p>🌐 Website: <a href="https://flashevo.com" className="text-blue-600 dark:text-blue-400">flashevo.com</a></p>
          </section>
        </div>
      </div>
    </main>
  );
}
