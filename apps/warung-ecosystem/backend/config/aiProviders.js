/**
 * Multi-Provider AI System with Automatic Fallback
 * Handles rate limits (429) and quota exhaustion across multiple providers
 *
 * Strategy:
 * - Each provider supports multiple models
 * - Try preferred model on each provider in priority order
 * - Maximize quota usage per provider before moving to next
 */

import 'dotenv/config';

/**
 * Provider Configuration
 * Priority: 1 = highest (tried first), 4 = lowest (last resort)
 */
const PROVIDERS = [
  {
    name: 'AgentRouter',
    priority: 1,
    baseUrl: 'https://agentrouter.org/api',
    apiKey: process.env.AGENTROUTER_API_KEY,
    defaultModel: 'deepseek-v4-flash-exp',
    supportedModels: [
      'deepseek-v4-flash',
      'deepseek-v4-flash-exp',
      'deepseek-v4-pro',
      'claude-3.5-sonnet',
      'claude-3-5-sonnet-20241022',
      'gemini-2.5-flash',
      'gemini-2.0-flash-exp'
    ],
    enabled: !!process.env.AGENTROUTER_API_KEY
  },
  {
    name: 'SwiftRouter',
    priority: 2,
    baseUrl: 'https://swiftrouter.com/api',
    apiKey: process.env.SWIFTROUTER_API_KEY,
    defaultModel: 'gemini-2.0-flash-exp',
    supportedModels: [
      'deepseek-v4-flash',
      'deepseek-v4-flash-exp',
      'deepseek-v4-pro',
      'claude-3.5-sonnet',
      'claude-3-5-sonnet-20241022',
      'gemini-2.5-flash',
      'gemini-2.0-flash-exp'
    ],
    enabled: !!process.env.SWIFTROUTER_API_KEY
  },
  {
    name: 'BluesMinds',
    priority: 3,
    baseUrl: 'https://api.bluesminds.com/v1',
    apiKey: process.env.BLUESMINDS_API_KEY,
    defaultModel: 'gemini-2.0-flash-exp',
    supportedModels: [
      'deepseek-v4-flash',
      'deepseek-v4-flash-exp',
      'deepseek-v4-pro',
      'claude-3.5-sonnet',
      'claude-3-5-sonnet-20241022',
      'gemini-2.5-flash',
      'gemini-2.0-flash-exp'
    ],
    enabled: !!process.env.BLUESMINDS_API_KEY
  },
  {
    name: 'Gemini',
    priority: 4,
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta',
    apiKey: process.env.GEMINI_API_KEY,
    defaultModel: 'gemini-2.0-flash-exp',
    supportedModels: [
      'gemini-2.0-flash-exp',
      'gemini-2.5-flash'
    ],
    enabled: !!process.env.GEMINI_API_KEY
  }
];

/**
 * Model availability map (for quick lookup)
 */
const MODEL_AVAILABILITY = {
  'deepseek-v4-flash': ['AgentRouter', 'SwiftRouter', 'BluesMinds'],
  'deepseek-v4-flash-exp': ['AgentRouter', 'SwiftRouter', 'BluesMinds'],
  'deepseek-v4-pro': ['AgentRouter', 'SwiftRouter', 'BluesMinds'],
  'claude-3.5-sonnet': ['AgentRouter', 'SwiftRouter', 'BluesMinds'],
  'claude-3-5-sonnet-20241022': ['AgentRouter', 'SwiftRouter', 'BluesMinds'],
  'gemini-2.5-flash': ['AgentRouter', 'SwiftRouter', 'BluesMinds', 'Gemini'],
  'gemini-2.0-flash-exp': ['AgentRouter', 'SwiftRouter', 'BluesMinds', 'Gemini']
};

/**
 * Get active providers sorted by priority
 */
function getActiveProviders() {
  return PROVIDERS
    .filter(p => p.enabled)
    .sort((a, b) => a.priority - b.priority);
}

/**
 * Check if error is rate limit or quota exhausted
 */
function isRateLimitError(error) {
  if (!error) return false;
  
  // HTTP 429 - Too Many Requests
  if (error.status === 429 || error.statusCode === 429) {
    return true;
  }
  
  // Check error message for quota/rate limit keywords
  const errorMsg = (error.message || '').toLowerCase();
  const quotaKeywords = [
    'rate limit',
    'quota',
    'too many requests',
    'resource exhausted',
    'limit exceeded',
    '429'
  ];
  
  return quotaKeywords.some(keyword => errorMsg.includes(keyword));
}

/**
 * Call a specific provider
 */
async function callProvider(provider, payload, timeout = 30000) {
  const startTime = Date.now();
  const modelToUse = provider.model;
  
  try {
    console.log(`[AI Provider] Trying ${provider.name}...`);
    
    // Build request URL based on provider
    let url;
    if (provider.name === 'Gemini') {
      url = `${provider.baseUrl}/models/${provider.model}:generateContent?key=${provider.apiKey}`;
    } else {
      url = `${provider.baseUrl}/chat/completions`;
    }
    
    // Build request body based on provider
    let body;
    if (provider.name === 'Gemini') {
      body = payload; // Gemini format
    } else {
      // OpenAI-compatible format for routers
      body = {
        model: provider.model,
        messages: payload.contents.map(c => ({
          role: c.role === 'user' ? 'user' : 'assistant',
          content: c.parts[0].text
        })),
        temperature: 0.7,
        max_tokens: 2000
      };
      
      if (payload.systemInstruction) {
        body.messages.unshift({
          role: 'system',
          content: payload.systemInstruction.parts[0].text
        });
      }
    }
    
    // Build headers
    const headers = {
      'Content-Type': 'application/json'
    };
    
    if (provider.name !== 'Gemini') {
      headers['Authorization'] = `Bearer ${provider.apiKey}`;
    }
    
    // Make API call
    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(timeout)
    });
    
    const data = await response.json();
    
    // Check for errors
    if (!response.ok) {
      const error = new Error(data.error?.message || `HTTP ${response.status}`);
      error.status = response.status;
      error.provider = provider.name;
      throw error;
    }
    
    // Extract response text based on provider format
    let responseText;
    if (provider.name === 'Gemini') {
      responseText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    } else {
      responseText = data.choices?.[0]?.message?.content;
    }
    
    if (!responseText) {
      throw new Error('Empty response from provider');
    }
    
    const duration = Date.now() - startTime;
    console.log(`[AI Provider] ✅ ${provider.name} (${modelToUse}) succeeded in ${duration}ms`);
    
    return {
      success: true,
      provider: provider.name,
      model: modelToUse,
      response: responseText,
      duration
    };
    
  } catch (error) {
    const duration = Date.now() - startTime;
    console.error(`[AI Provider] ❌ ${provider.name} (${modelToUse}) failed after ${duration}ms:`, error.message);
    
    error.provider = provider.name;
    error.model = modelToUse;
    error.duration = duration;
    throw error;
  }
}

/**
 * Call AI with automatic fallback across providers
 * @param {Object} payload - Gemini-format payload
 * @param {Object} options - Options { maxRetries, timeout, preferredModel }
 * @returns {Promise<Object>} { success, provider, model, response, attempts }
 */
export async function callAIWithFallback(payload, options = {}) {
  const {
    maxRetries = 3,
    timeout = 30000,
    preferredModel = null
  } = options;
  
  let providers = getActiveProviders();
  
  // Filter providers that support the preferred model
  if (preferredModel) {
    const supportedProviders = MODEL_AVAILABILITY[preferredModel];
    if (supportedProviders && supportedProviders.length > 0) {
      providers = providers.filter(p => supportedProviders.includes(p.name));
      console.log(`[AI Provider] Filtered to providers supporting ${preferredModel}: ${providers.map(p => p.name).join(', ')}`);
    } else {
      console.warn(`[AI Provider] ⚠️  Model ${preferredModel} not found in availability map, using all providers`);
    }
  }
  
  if (providers.length === 0) {
    throw new Error('No AI providers configured. Please set API keys in .env file.');
  }
  
  const attempts = [];
  let lastError = null;
  
  // Try each provider in order of priority
  for (const provider of providers) {
    let retryCount = 0;
    
    while (retryCount < maxRetries) {
      try {
        const result = await callProvider(provider, payload, preferredModel, timeout);
        
        // Success! Log all attempts and return
        console.log(`[AI Provider] Final result: ${provider.name} (${result.model}) succeeded`);
        console.log(`[AI Provider] Total attempts: ${attempts.length + 1}`);
        
        return {
          ...result,
          attempts: [...attempts, {
            provider: provider.name,
            model: result.model,
            success: true,
            retryCount
          }]
        };
        
      } catch (error) {
        retryCount++;
        
        const attempt = {
          provider: provider.name,
          success: false,
          error: error.message,
          retryCount,
          isRateLimit: isRateLimitError(error),
          duration: error.duration
        };
        
        attempts.push(attempt);
        lastError = error;
        
        // If rate limit error, try next provider immediately
        if (isRateLimitError(error)) {
          console.log(`[AI Provider] ⚠️  ${provider.name} rate limited, trying next provider...`);
          break; // Break retry loop, move to next provider
        }
        
        // If not rate limit and we have retries left, wait and retry same provider
        if (retryCount < maxRetries) {
          const waitTime = Math.min(1000 * Math.pow(2, retryCount - 1), 5000);
          console.log(`[AI Provider] Retrying ${provider.name} in ${waitTime}ms... (${retryCount}/${maxRetries})`);
          await new Promise(resolve => setTimeout(resolve, waitTime));
        }
      }
    }
  }
  
  // All providers failed
  console.error('[AI Provider] ❌ All providers failed');
  console.error('[AI Provider] Attempts:', JSON.stringify(attempts, null, 2));
  
  const error = new Error(
    `All AI providers failed. Last error: ${lastError?.message || 'Unknown error'}`
  );
  error.attempts = attempts;
  error.allProvidersFailed = true;
  
  throw error;
}

/**
 * Call AI Vision with automatic fallback (for image processing)
 * @param {string} base64Image - Base64 encoded image
 * @param {string} mimeType - Image MIME type
 * @param {string} prompt - Text prompt
 * @param {Object} options - Options
 * @returns {Promise<Object>} { success, provider, response, attempts }
 */
export async function callAIVisionWithFallback(base64Image, mimeType, prompt, options = {}) {
  const payload = {
    contents: [
      {
        role: 'user',
        parts: [
          { text: prompt },
          {
            inline_data: {
              mime_type: mimeType,
              data: base64Image
            }
          }
        ]
      }
    ]
  };
  
  return callAIWithFallback(payload, options);
}

/**
 * Get provider status for monitoring
 */
export function getProviderStatus() {
  const providers = getActiveProviders();
  
  return {
    total: PROVIDERS.length,
    active: providers.length,
    providers: PROVIDERS.map(p => ({
      name: p.name,
      priority: p.priority,
      enabled: p.enabled,
      configured: !!p.apiKey
    }))
  };
}

/**
 * Test all providers (for health check)
 */
export async function testAllProviders() {
  const providers = getActiveProviders();
  const results = [];
  
  const testPayload = {
    contents: [
      {
        role: 'user',
        parts: [{ text: 'Say "OK" if you can read this.' }]
      }
    ]
  };
  
  for (const provider of providers) {
    try {
      const result = await callProvider(provider, testPayload, 10000);
      results.push({
        provider: provider.name,
        status: 'online',
        duration: result.duration
      });
    } catch (error) {
      results.push({
        provider: provider.name,
        status: 'offline',
        error: error.message
      });
    }
  }
  
  return results;
}

export default {
  callAIWithFallback,
  callAIVisionWithFallback,
  getProviderStatus,
  testAllProviders
};

// Made with Bob
