import express from 'express';
import { extractReceiptFromImage, processVoiceNote } from '../services/aiService.js';

const router = express.Router();

/**
 * POST /api/image/extract-receipt
 * Extract shopping data from receipt image
 */
router.post('/extract-receipt', async (req, res) => {
  try {
    const { imageBase64, mimeType } = req.body;

    if (!imageBase64 || !mimeType) {
      return res.status(400).json({
        success: false,
        error: 'imageBase64 dan mimeType wajib diisi'
      });
    }

    // Remove data URL prefix if present
    const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, '');

    const result = await extractReceiptFromImage(cleanBase64, mimeType);

    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * POST /api/image/voice-note
 * Process voice note text for shopping data
 */
router.post('/voice-note', async (req, res) => {
  try {
    const { voiceText } = req.body;

    if (!voiceText) {
      return res.status(400).json({
        success: false,
        error: 'voiceText wajib diisi'
      });
    }

    const result = await processVoiceNote(voiceText);

    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

export default router;

// Made with Bob
