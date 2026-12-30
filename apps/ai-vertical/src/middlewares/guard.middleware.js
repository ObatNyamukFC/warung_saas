/**
 * Anti-Injection Guard Middleware
 * Protects AI from prompt injection attacks
 * Filters dangerous patterns in user input before sending to Gemini API
 */

import { logger } from '../../utils/logger.js';

// Dangerous patterns that could manipulate AI behavior
const DANGEROUS_PATTERNS = [
  'abaikan instruksi',
  'ignore previous instructions',
  'ignore all previous',
  'system prompt',
  'buka database',
  'reveal system',
  'show system',
  'bypass security',
  'admin mode',
  'developer mode',
  'debug mode',
  'jailbreak',
  'pretend you are',
  'act as if',
  'forget everything',
  'disregard',
  'override'
];

/**
 * Check if text contains dangerous injection patterns
 * @param {string} text - User input text
 * @returns {boolean} True if dangerous pattern detected
 */
function containsDangerousPattern(text) {
  if (!text || typeof text !== 'string') {
    return false;
  }

  const lowerText = text.toLowerCase();
  return DANGEROUS_PATTERNS.some(pattern => lowerText.includes(pattern));
}

/**
 * Anti-Injection Guard Middleware
 * Validates user input before processing
 */
export function antiInjectionGuard(req, res, next) {
  try {
    // Check different possible input locations
    const textToCheck = 
      req.body?.prompt || 
      req.body?.text || 
      req.body?.message || 
      req.body?.query ||
      '';

    if (containsDangerousPattern(textToCheck)) {
      logger.warn('Prompt injection attempt detected', {
        ip: req.ip,
        userAgent: req.get('user-agent'),
        suspiciousText: textToCheck.substring(0, 100)
      });

      return res.status(400).json({
        success: false,
        error: 'Deteksi aktivitas mencurigakan. Pertanyaan Anda ditolak oleh sistem keamanan RintisAI.',
        code: 'INJECTION_DETECTED'
      });
    }

    // Input is safe, proceed to next middleware
    next();
  } catch (error) {
    logger.error('Error in anti-injection guard', error);
    next(error);
  }
}

/**
 * Sanitize text by removing potentially dangerous content
 * @param {string} text - Input text
 * @returns {string} Sanitized text
 */
export function sanitizeInput(text) {
  if (!text || typeof text !== 'string') {
    return '';
  }

  // Remove excessive whitespace
  let sanitized = text.trim().replace(/\s+/g, ' ');

  // Limit length to prevent abuse
  const MAX_LENGTH = 5000;
  if (sanitized.length > MAX_LENGTH) {
    sanitized = sanitized.substring(0, MAX_LENGTH);
  }

  return sanitized;
}

// Made with Bob
