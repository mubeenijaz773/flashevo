import { GoogleGenerativeAI } from '@google/generative-ai';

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
      // Safety settings can be added here if needed
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    if (!text) {
      throw new Error('Empty response from Gemini API.');
    }

    return text;
  } catch (error) {
    console.error('Neural Engine Error:', error);
    throw new Error(`AI Engine error: ${error.message || 'Unknown error'}`);
  }
}
