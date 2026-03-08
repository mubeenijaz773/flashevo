# Flashevo 🚀

> Free AI-powered flashcard generator. Paste WhatsApp chats, lecture notes, or any text → get smart study flashcards in 10 seconds.

**Live URL:** [flashevo.com](https://flashevo.com) *(after deployment)*

---

## 🛠️ Quick Start

### 1. Prerequisites
- Node.js 18+ installed
- Free Neural Engine AI key from [Google AI Studio](https://aistudio.google.com/)

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Add your API keys to `.env.local`:
```
GEMINI_API_KEY=your_gemini_api_key_here
NEXT_PUBLIC_ADSENSE_ID=ca-pub-xxxxxxxxxxxxxxxxx
NEXT_PUBLIC_SITE_URL=https://flashevo.com
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

**Get your free AI Engine API key:**
1. Go to [https://aistudio.google.com/](https://aistudio.google.com/)
2. Sign in with your Google account
3. Click "Get API key" → "Create API key"
4. Copy and paste into `.env.local`

### 4. Run Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

---

## 🚀 Deploy to Vercel (Recommended)

### Option A: Vercel CLI
```bash
npm i -g vercel
vercel --prod
```

### Option B: GitHub + Vercel (Highly Recommended)
1. Push this code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "New Project" → Import your GitHub repo
4. Add environment variables in Vercel settings:
   - `GEMINI_API_KEY`
   - `NEXT_PUBLIC_ADSENSE_ID`
   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID`
5. Click Deploy!

---

## 💰 Google AdSense Setup

1. Go to [https://adsense.google.com/](https://adsense.google.com/)
2. Sign up for an AdSense account
3. Add your website URL (`flashevo.com`)
4. Get your Publisher ID (format: `ca-pub-xxxxxxxxxxxxxxxxx`)
5. Add it to `.env.local` as `NEXT_PUBLIC_ADSENSE_ID`
6. Ad slots are already placed on all key pages — just add your Publisher ID!

**Ad slots placed on:**
- Homepage: After hero + after features (2 slots)
- Generator page: Between input and results
- Blog posts: Top, middle, and bottom (3 slots per post)
- How It Works: Bottom of page
- About: Top of page

---

## 📁 Project Structure

```
flashgen-ai/
├── app/
│   ├── layout.js           ← Root layout (SEO, fonts, AdSense, GA)
│   ├── page.js             ← Homepage
│   ├── generator/page.js   ← Main flashcard tool (core feature)
│   ├── about/page.js
│   ├── how-it-works/page.js
│   ├── blog/page.js        ← Blog listing
│   ├── blog/[slug]/page.js ← Individual blog posts
│   ├── privacy-policy/page.js
│   ├── terms-of-service/page.js
│   └── api/generate/route.js ← AI Engine API endpoint
├── components/
│   ├── Navbar.js           ← Responsive nav with dark mode
│   ├── Footer.js           ← Footer with WhatsApp share
│   ├── Hero.js             ← Animated hero with typewriter
│   ├── Features.js         ← 6-feature grid
│   ├── HowItWorks.js       ← 4-step process
│   ├── Testimonials.js     ← 6 student testimonials
│   ├── FAQ.js              ← Accordion FAQ (10 questions)
│   ├── FlashCard.js        ← 3D flip animation card
│   ├── FlashCardGrid.js    ← Responsive card grid
│   └── AdSenseBanner.js    ← Google AdSense component
├── lib/
│   └── ai-engine.js        ← AI Engine helper
└── public/
    ├── robots.txt
    └── sitemap.xml
```

---

## ✨ Features

- **AI Flashcard Generation** via Neural Engine AI (free tier)
- **WhatsApp Chat Support** — paste chats directly
- **Multi-language** — works with Urdu, Arabic, English, and 100+ languages
- **Dark Mode** — with localStorage persistence
- **Rate Limiting** — 10 requests per IP per hour
- **localStorage History** — saves last 5 flashcard sets
- **Export Options** — Download as TXT, Copy All, Print
- **WhatsApp Sharing** — one-click share of flashcard sets
- **Flip Animation** — CSS 3D card flip
- **Skeleton Loaders** — while cards generate
- **Progress Tracker** — shows generation progress
- **SEO Optimized** — metadata, OG tags, JSON-LD, sitemap
- **AdSense Ready** — ad slots on all key pages

---

## 🔧 Tech Stack

| Technology | Purpose |
|-----------|---------|
| Next.js 14 (App Router) | Framework |
| Tailwind CSS | Styling |
| Neural Engine AI | AI API (free tier) |
| Vercel | Deployment |
| Google AdSense | Monetization |
| Google Analytics | Analytics |

---

## 📝 Environment Variables Reference

| Variable | Required | Description |
|---------|----------|-------------|
| `GEMINI_API_KEY` | ✅ Yes | Google Gemini API key (server-side) |
| `NEXT_PUBLIC_ADSENSE_ID` | ⚠️ For monetization | Google AdSense Publisher ID |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Your site URL for canonical tags |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional | Google Analytics 4 Measurement ID |

---

## 📞 Support

- 📧 Email: [hello@flashevo.com](mailto:hello@flashevo.com)
- 🌐 Website: [flashevo.com](https://flashevo.com)

---

Made with ❤️ for students everywhere. **100% Free Forever.**
