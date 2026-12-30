import express from 'express';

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
  chatHandler
} from '../controllers/aiController.js';
import { asyncHandler } from '../utils/http.js';

const router = express.Router();

// Unified Chat Handler (NEW - Chatbot-First Interface)
router.post('/chat-handler', asyncHandler(chatHandler));

// Legacy endpoints (kept for backward compatibility)
router.post('/recipe-costing', asyncHandler(recipeCosting));
router.post('/business-advice', asyncHandler(businessAdvice));
router.post('/generate-sop', asyncHandler(generateSop));
router.post('/generate-sop-modular', asyncHandler(generateModularSop));
router.post('/extract-receipt', asyncHandler(extractReceipt));
router.post('/extract-receipt-bulk', asyncHandler(extractReceiptBulk));
router.post('/voice-note', asyncHandler(processVoice));

router.post('/confirmation-prompts', asyncHandler(getConfirmationPrompts));
router.post('/submit-confirmations', asyncHandler(submitConfirmations));

// Consolidated Smart Strategy & Rules (Business Advisor + SOP Generator with Poka-Yoke)
router.post('/smart-strategy', asyncHandler(smartStrategy));
export default router;
