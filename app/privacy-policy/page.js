export const metadata = {
  title: 'Privacy Policy — Flashevo',
  description:
    'Flashevo Privacy Policy. Learn what data we collect, how we use it, and your rights regarding Google AdSense, Neural Engine AI, and cookies.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-slate-900 pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">Privacy Policy</h1>
          <p className="text-gray-500 dark:text-gray-400">Last updated: March 8, 2025</p>
        </div>

        <div className="prose prose-gray dark:prose-invert max-w-none space-y-8 text-gray-600 dark:text-gray-400">

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">1. Introduction</h2>
            <p>
              Welcome to Flashevo ("we," "our," or "us"). We are committed to protecting your privacy. This
              Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit
              our website at flashevo.com and use our AI flashcard generation service.
            </p>
            <p>
              Please read this Privacy Policy carefully. If you disagree with its terms, please discontinue using
              the site immediately.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">2. Information We Collect</h2>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">2.1 Information You Provide</h3>
            <p>
              <strong>Text Input:</strong> When you use the flashcard generator, you paste text into our tool.
              This text is sent to our Neural Engine AI for processing to generate flashcards. <strong>We do not
              store this text on our servers</strong> after processing. It is used solely to complete your
              flashcard generation request.
            </p>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">2.2 Automatically Collected Information</h3>
            <p>
              <strong>IP Address:</strong> We collect your IP address for rate limiting purposes only — to prevent
              abuse of our service (maximum 10 flashcard generations per IP per hour). This data is stored
              temporarily in server memory and is not saved to a database.
            </p>
            <p>
              <strong>Log Data:</strong> Our server may automatically collect standard log data including your
              browser type, operating system, referring URLs, and access times. This is standard web server
              behavior.
            </p>
            <p>
              <strong>Cookies and Local Storage:</strong> We use browser Local Storage (not cookies) to save your
              last 5 flashcard sets locally on your device. This data stays on your device and is never sent to
              our servers. You can clear it anytime by clearing your browser data.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">3. Third-Party Services</h2>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">3.1 Neural Engine AI</h3>
            <p>
              We use an advanced Neural Engine AI API to process your text and generate flashcards. Your text input is
              transmitted to secure AI servers for this processing. This use of data is governed by our AI provider's privacy standards.
              We recommend not pasting sensitive personal information into our generator.
            </p>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">3.2 Google AdSense</h3>
            <p>
              We use Google AdSense to display advertisements on our website. Google AdSense uses cookies to
              serve ads based on your prior visits to our website or other websites. Google's use of advertising
              cookies enables it and its partners to serve ads based on your visit to our site and/or other sites
              on the Internet.
            </p>
            <p>
              You may opt out of personalized advertising by visiting{' '}
              <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener" className="text-blue-600 dark:text-blue-400">
                Google Ads Settings
              </a>. Third-party vendors, including Google, use cookies to serve ads based on a user's prior
              visits. For more information about how Google uses data, see Google's{' '}
              <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener" className="text-blue-600 dark:text-blue-400">
                Privacy & Terms
              </a>.
            </p>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">3.3 Google Analytics</h3>
            <p>
              We use Google Analytics to understand how visitors use our website. Google Analytics collects
              information such as how often users visit, what pages they visit, and what other sites they used
              prior to coming to our site. We use this data only to improve our website. Google Analytics
              collects only the IP address assigned to you on the date you visit, not your name or any other
              identifying information.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">4. How We Use Your Information</h2>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>To provide the flashcard generation service</li>
              <li>To prevent abuse through rate limiting</li>
              <li>To improve and maintain the website</li>
              <li>To analyze usage patterns (via Google Analytics)</li>
              <li>To display relevant advertisements (via Google AdSense)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">5. Data Security</h2>
            <p>
              We implement administrative, technical, and physical security measures to protect your information.
              However, no method of transmission over the Internet or electronic storage is 100% secure. We
              cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">6. Children's Privacy</h2>
            <p>
              Our Service is intended for users aged 13 and older. We do not knowingly collect personal
              information from children under 13. If you are a parent and believe your child has provided us
              with personal information, please contact us immediately.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">7. Your Rights</h2>
            <p>Depending on your location, you may have the right to:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Access the personal information we hold about you</li>
              <li>Request deletion of your personal information</li>
              <li>Opt out of data collection for advertising purposes</li>
              <li>Request correction of inaccurate data</li>
            </ul>
            <p>To exercise these rights, contact us at: <a href="mailto:hello@flashevo.com" className="text-blue-600 dark:text-blue-400">hello@flashevo.com</a></p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">8. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting
              the new Privacy Policy on this page with an updated date. Your continued use of the service after
              changes are posted constitutes your acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">9. Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, please contact us:
            </p>
            <p>📧 Email: <a href="mailto:hello@flashevo.com" className="text-blue-600 dark:text-blue-400">hello@flashevo.com</a></p>
            <p>🌐 Website: <a href="https://flashevo.com" className="text-blue-600 dark:text-blue-400">flashevo.com</a></p>
          </section>
        </div>
      </div>
    </main>
  );
}
