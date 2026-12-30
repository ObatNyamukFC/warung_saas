/**
 * Chat Routes - AI Chat & Vision Endpoints
 * All chat-related API endpoints with security middlewares
 */

import express from 'express';
import { asyncHandler } from '../../../utils/http.js';
import { antiInjectionGuard } from '../../middlewares/guard.middleware.js';

import {
  businessAdvice,
  generateSop,
  recipeCosting,
  generateModularSop,
  extractReceipt,
  extractReceiptBulk,
  processVoice,
  getConfirmationPrompts,
  submitConfirmations,
  smartStrategy,
  chatHandler,
  fonnteMessageHandler
} from './chat.controller.js';

const router = express.Router();

// Unified Chat Handler (NEW - Chatbot-First Interface)
// Protected by anti-injection guard
router.post('/chat-handler', antiInjectionGuard, asyncHandler(chatHandler));

// Legacy endpoints (kept for backward compatibility)
router.post('/recipe-costing', antiInjectionGuard, asyncHandler(recipeCosting));
router.post('/business-advice', antiInjectionGuard, asyncHandler(businessAdvice));
router.post('/generate-sop', antiInjectionGuard, asyncHandler(generateSop));
router.post('/generate-sop-modular', antiInjectionGuard, asyncHandler(generateModularSop));

// Vision endpoints (image processing)
router.post('/extract-receipt', asyncHandler(extractReceipt));
router.post('/extract-receipt-bulk', asyncHandler(extractReceiptBulk));

// Voice processing
router.post('/voice-note', antiInjectionGuard, asyncHandler(processVoice));

// Confirmation flow
router.post('/confirmation-prompts', asyncHandler(getConfirmationPrompts));
router.post('/submit-confirmations', asyncHandler(submitConfirmations));

// Consolidated Smart Strategy & Rules (Business Advisor + SOP Generator with Poka-Yoke)
router.post('/smart-strategy', antiInjectionGuard, asyncHandler(smartStrategy));

// Fonnte WhatsApp Integration
router.post('/fonnte-message', antiInjectionGuard, asyncHandler(fonnteMessageHandler));

export default router;

// Made with Bob
