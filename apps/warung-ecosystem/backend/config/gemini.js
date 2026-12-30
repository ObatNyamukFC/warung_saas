import dotenv from 'dotenv';
dotenv.config();

export const geminiConfig = {
  apiKey: process.env.GEMINI_API_KEY,
  model: process.env.GEMINI_MODEL || 'gemini-2.0-flash-exp',
  get endpoint() {
    return `https://generativelanguage.googleapis.com/v1beta/models/${this.model}:generateContent`;
  }
};

function isPlaceholderKey(apiKey) {
  return !apiKey || apiKey.includes('KUNCI_API_GEMINI') || apiKey.includes('your-api-key');
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function callGeminiWithRetry(payload, options = {}) {
  const retries = options.retries || 5;
  let delay = options.initialDelayMs || 1000;

  if (isPlaceholderKey(geminiConfig.apiKey)) {
    throw new Error('Kunci API Gemini belum diisi di berkas .env.');
  }

  for (let attempt = 1; attempt <= retries; attempt += 1) {
    try {
      const url = `${geminiConfig.endpoint}?key=${encodeURIComponent(geminiConfig.apiKey)}`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorBody = await response.text();
        throw new Error(`HTTP ${response.status}: ${errorBody.slice(0, 180)}`);
      }

      const data = await response.json();
      const output = data.candidates?.[0]?.content?.parts
        ?.map((part) => part.text || '')
        .join('\n')
        .trim();

      if (!output) {
        throw new Error('Gemini tidak mengembalikan teks jawaban.');
      }

      return output;
    } catch (error) {
      if (attempt === retries) {
        throw new Error(`Gagal menghubungi API Gemini setelah ${retries} percobaan. Alasan: ${error.message}`);
      }
      await sleep(delay);
      delay *= 2;
    }
  }

  throw new Error('Gagal menghubungi API Gemini.');
}

/**
 * Call Gemini with image (multimodal vision)
 */
export async function callGeminiVision(imageBase64, mimeType, prompt, systemPrompt) {
  const payload = {
    contents: [
      {
        role: 'user',
        parts: [
          { text: prompt },
          {
            inline_data: {
              mime_type: mimeType,
              data: imageBase64
            }
          }
        ]
      }
    ],
    systemInstruction: {
      parts: [{ text: systemPrompt }]
    }
  };

  return callGeminiWithRetry(payload);
}

// Made with Bob
