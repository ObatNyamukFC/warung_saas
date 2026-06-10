import express from 'express';
import dotenv from 'dotenv';

import { processFonnteMessage } from '../services/aiService.js';
import {
  handlePremiumActivation,
  normalizeFonnteMessage,
  validateMidtransPayload
} from '../services/webhookService.js';

dotenv.config();

const router = express.Router();

router.post('/midtrans-callback', (req, res) => {
  const payload = req.body;
  const validation = validateMidtransPayload(payload, process.env.MIDTRANS_SERVER_KEY || '');

  console.log(`[Midtrans] Webhook diterima untuk order: ${payload.order_id || '-'}`);

  if (!validation.valid) {
    return res.status(401).json({
      success: false,
      status: 'INVALID_SIGNATURE',
      error: validation.reason
    });
  }

  const activationResult = handlePremiumActivation(payload);
  return res.json({
    ...activationResult,
    signature: {
      checked: validation.signatureChecked,
      message: validation.reason
    }
  });
});

router.post('/fonnte-incoming', async (req, res) => {
  const incoming = normalizeFonnteMessage(req.body);

  try {
    const reply = await processFonnteMessage(incoming.message);
    res.json({
      success: true,
      channel: 'FONNTE_WHATSAPP',
      to: incoming.sender,
      reply
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      channel: 'FONNTE_WHATSAPP',
      error: error.message
    });
  }
});

export default router;
