/**
 * Warung OS Routes
 * API endpoints for Warung OS module (integrated from ai_vertical)
 * Now with centralized error handling
 */

import { Router } from 'express';
import {
  processRecipeCosting,
  processBusinessAdvice,
  processSopGeneration,
  processSmartStrategy,
  processReceiptExtraction,
  processChatMessage
} from '../services/warungService.js';
import {
  asyncHandler,
  ValidationError,
  ExternalAPIError
} from '../middlewares/errorHandler.js';

const router = Router();

/**
 * Unified Chat Handler
 * POST /api/warung/chat
 */
router.post('/chat', asyncHandler(async (req, res) => {
  const { message, mode = 'general', context = {} } = req.body;

  if (!message || !message.trim()) {
    throw new ValidationError('Pesan tidak boleh kosong');
  }

  const response = await processChatMessage(message, mode, context);

  res.json({
    success: true,
    response,
    mode,
    timestamp: new Date().toISOString()
  });
}));

/**
 * Recipe Costing Analysis
 * POST /api/warung/recipe-costing
 */
router.post('/recipe-costing', async (req, res) => {
  try {
    const { productName, sellPrice, targetPorsi, rawReceipt } = req.body;

    if (!productName || !sellPrice) {
      return res.status(400).json({
        success: false,
        error: 'productName and sellPrice are required'
      });
    }

    const response = await processRecipeCosting(
      productName,
      sellPrice,
      targetPorsi || 50,
      rawReceipt || ''
    );

    res.json({
      success: true,
      response,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('[Recipe Costing Error]', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Gagal menganalisis HPP'
    });
  }
});

/**
 * Business Advice
 * POST /api/warung/business-advice
 */
router.post('/business-advice', async (req, res) => {
  try {
    const { dailyStory } = req.body;

    if (!dailyStory || !dailyStory.trim()) {
      return res.status(400).json({
        success: false,
        error: 'dailyStory is required'
      });
    }

    const response = await processBusinessAdvice(dailyStory);

    res.json({
      success: true,
      response,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('[Business Advice Error]', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Gagal memberikan saran bisnis'
    });
  }
});

/**
 * SOP Generation
 * POST /api/warung/generate-sop
 */
router.post('/generate-sop', async (req, res) => {
  try {
    const { sopDesc } = req.body;

    if (!sopDesc || !sopDesc.trim()) {
      return res.status(400).json({
        success: false,
        error: 'sopDesc is required'
      });
    }

    const response = await processSopGeneration(sopDesc);

    res.json({
      success: true,
      response,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('[SOP Generation Error]', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Gagal generate SOP'
    });
  }
});

/**
 * Smart Strategy (5 Whys + Poka-Yoke)
 * POST /api/warung/smart-strategy
 */
router.post('/smart-strategy', async (req, res) => {
  try {
    const { userInput, userMetadata = {} } = req.body;

    if (!userInput || !userInput.trim()) {
      return res.status(400).json({
        success: false,
        error: 'userInput is required'
      });
    }

    const response = await processSmartStrategy(userInput, userMetadata);

    res.json({
      success: true,
      response,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('[Smart Strategy Error]', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Gagal menganalisis strategi'
    });
  }
});

/**
 * Receipt Extraction (OCR)
 * POST /api/warung/extract-receipt
 */
router.post('/extract-receipt', async (req, res) => {
  try {
    const { imageBase64, mimeType } = req.body;

    if (!imageBase64 || !mimeType) {
      return res.status(400).json({
        success: false,
        error: 'imageBase64 and mimeType are required'
      });
    }

    // Remove data URL prefix if present
    const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, '');

    const response = await processReceiptExtraction(base64Data, mimeType);

    res.json({
      success: true,
      response,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('[Receipt Extraction Error]', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Gagal ekstrak struk'
    });
  }
});

/**
 * Health Check
 * GET /api/warung/health
 */
router.get('/health', (req, res) => {
  res.json({
    success: true,
    service: 'Warung OS API',
    status: 'online',
    timestamp: new Date().toISOString()
  });
});

export default router;

// Made with Bob
