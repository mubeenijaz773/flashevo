import { GoogleGenerativeAI } from '@google/generative-ai';

const sleep = (ms) => new Promise((resolve) => resolve(setTimeout(resolve, ms)));


const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Initialize the Google Generative AI with your API key
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

/**
 * Calls the Neural Engine AI API and returns the text response.
 * @param {string} prompt - The prompt to send to the model
 * @returns {Promise<string>} - The text response
 */
export async function callAIEngine(prompt) {
  if (!GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is not set in environment variables.');
  }

  const maxRetries = 5;
  let lastError = null;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      // For text-only input, use the stable gemini-flash-latest alias
      const model = genAI.getGenerativeModel({
        model: 'gemini-flash-latest',
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 4096,
        },
      });

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      if (!text) {
        throw new Error('Empty response from Gemini API.');
      }

      return text;
    } catch (error) {
      lastError = error;
      const errorMessage = error.message || '';
      const isRetryable =
        errorMessage.includes('503') ||
        errorMessage.includes('429') ||
        errorMessage.includes('Service Unavailable') ||
        errorMessage.includes('high demand') ||
        errorMessage.includes('overloaded');

      if (isRetryable && attempt < maxRetries) {
        // Exponential backoff: 2s, 4s, 8s, 16s, 32s + jitter
        const delay = Math.pow(2, attempt + 1) * 1000 + Math.random() * 1000;
        console.warn(`AI Engine attempt ${attempt + 1} failed (Retryable). Retrying in ${Math.round(delay)}ms...`, errorMessage);
        await sleep(delay);
        continue;
      }

      console.error('Neural Engine Error after max retries:', error);
      
      // Clean up the error message for the UI
      let friendlyMessage = errorMessage;
      let errorCode = 'AI_ENGINE_ERROR';

      if (friendlyMessage.includes('503') || friendlyMessage.includes('Service Unavailable') || friendlyMessage.includes('overloaded')) {
        friendlyMessage = 'The AI engine is currently experiencing very high demand. This usually resolves in a few seconds.';
        errorCode = 'AI_OVERLOADED';
      } else if (friendlyMessage.includes('429')) {
        friendlyMessage = 'Too many requests. Please wait a moment before trying again.';
        errorCode = 'AI_RATE_LIMIT';
      } else if (friendlyMessage.includes('API key')) {
        friendlyMessage = 'Server configuration error. Please contact support.';
        errorCode = 'AI_CONFIG_ERROR';
      }

      const enhancedError = new Error(friendlyMessage);
      enhancedError.code = errorCode;
      throw enhancedError;
    }
  }
}
