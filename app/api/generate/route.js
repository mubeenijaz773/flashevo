import { NextResponse } from 'next/server';
import { callAIEngine } from '@/lib/ai-engine';

// Simple in-memory rate limiting store (resets on server restart)
const rateLimitStore = new Map();

function getRateLimitKey(ip) {
  return `rate_${ip}`;
}

function checkRateLimit(ip) {
  const key = getRateLimitKey(ip);
  const now = Date.now();
  const windowMs = 60 * 60 * 1000; // 1 hour
  const maxRequests = 10;

  const record = rateLimitStore.get(key);

  if (!record || now - record.windowStart > windowMs) {
    rateLimitStore.set(key, { count: 1, windowStart: now });
    return { allowed: true, remaining: maxRequests - 1 };
  }

  if (record.count >= maxRequests) {
    const resetIn = Math.ceil((record.windowStart + windowMs - now) / 1000 / 60);
    return { allowed: false, resetIn, remaining: 0 };
  }

  record.count++;
  return { allowed: true, remaining: maxRequests - record.count };
}

export async function POST(request) {
  try {
    // Get IP for rate limiting
    const forwarded = request.headers.get('x-forwarded-for');
    const ip = forwarded ? forwarded.split(',')[0].trim() : 'unknown';

    // Rate limit check
    const rl = checkRateLimit(ip);
    if (!rl.allowed) {
      return NextResponse.json(
        {
          error: `Rate limit exceeded. You can make 10 requests per hour. Reset in ${rl.resetIn} minutes.`,
          code: 'RATE_LIMIT_EXCEEDED',
        },
        { status: 429, headers: { 'X-RateLimit-Remaining': '0' } }
      );
    }

    // Parse request body
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
    }

    const { text, count = 10, difficulty = 'Medium', subject = 'General' } = body;

    // Validate inputs
    if (!text || typeof text !== 'string') {
      return NextResponse.json({ error: 'Text input is required.' }, { status: 400 });
    }

    if (text.trim().length < 50) {
      return NextResponse.json(
        { error: 'Please provide at least 50 characters of study material for better flashcards.' },
        { status: 400 }
      );
    }

    if (text.length > 15000) {
      return NextResponse.json(
        { error: 'Text is too long. Please limit to 15,000 characters.' },
        { status: 400 }
      );
    }

    const validCounts = [5, 10, 15, 20];
    const parsedCount = parseInt(count, 10);
    if (!validCounts.includes(parsedCount)) {
      return NextResponse.json({ error: 'Count must be 5, 10, 15, or 20.' }, { status: 400 });
    }

    // Build the prompt
    const prompt = `You are a study flashcard expert. Read the following text carefully and create ${parsedCount} high-quality study flashcards.

Subject: ${subject}
Difficulty: ${difficulty}

Rules:
1. Each flashcard must have a clear Question and a concise Answer
2. Questions should test understanding, not just memory
3. Keep answers under 3 sentences
4. Make it suitable for students aged 14-25
5. Return ONLY a valid JSON array, no markdown, no code blocks, no other text

Format:
[
  {"question": "What is...?", "answer": "It is..."},
  {"question": "Why does...?", "answer": "Because..."}
]

Text to convert:
${text.trim()}`;

    // Call AI Engine API
    const responseText = await callAIEngine(prompt);

    // Extract JSON from response — handle code blocks if present
    let jsonText = responseText.trim();
    // Remove markdown code blocks if Gemini wraps in them
    jsonText = jsonText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();

    // Find the JSON array boundaries
    const startIdx = jsonText.indexOf('[');
    const endIdx = jsonText.lastIndexOf(']');
    if (startIdx === -1 || endIdx === -1) {
      throw new Error('AI did not return a valid JSON array.');
    }
    jsonText = jsonText.slice(startIdx, endIdx + 1);

    // Parse the JSON
    let flashcards;
    try {
      flashcards = JSON.parse(jsonText);
    } catch {
      throw new Error('Failed to parse AI response as JSON. Please try again.');
    }

    // Validate flashcards structure
    if (!Array.isArray(flashcards)) {
      throw new Error('AI returned invalid flashcard format.');
    }

    // Clean and validate each card
    const validCards = flashcards
      .filter((card) => card && typeof card.question === 'string' && typeof card.answer === 'string')
      .map((card) => ({
        question: card.question.trim(),
        answer: card.answer.trim(),
      }))
      .filter((card) => card.question.length > 0 && card.answer.length > 0);

    if (validCards.length === 0) {
      throw new Error('No valid flashcards could be generated from the provided text.');
    }

    return NextResponse.json(
      { flashcards: validCards, count: validCards.length },
      { headers: { 'X-RateLimit-Remaining': String(rl.remaining) } }
    );
  } catch (error) {
    console.error('[API /generate] Error:', error.message);

    // Check for Gemini-specific errors
    if (error.message.includes('GEMINI_API_KEY')) {
      return NextResponse.json(
        { error: 'Server configuration error. API key not set.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: error.message || 'An unexpected error occurred. Please try again.' },
      { status: error.message.includes('AI Engine error') ? 503 : 500 }
    );
  }
}
