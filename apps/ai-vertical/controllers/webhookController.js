import { env } from '../config/env.js';
import { processFonnteMessage } from '../services/aiService.js';
import { activateLicenseFromMidtrans } from '../services/licenseService.js';
import {
  handlePremiumActivation,
  normalizeFonnteMessage,
  validateMidtransPayload
} from '../services/webhookService.js';
import { logger } from '../utils/logger.js';
import { sendError } from '../utils/http.js';

export async function midtransCallback(req, res) {
  const payload = req.body;
  const validation = validateMidtransPayload(payload, env.midtrans.serverKey);

  logger.info('Midtrans', `Webhook diterima untuk order: ${payload.order_id || '-'}`);

  if (!validation.valid) {
    return sendError(res, 401, validation.reason, {
      status: 'INVALID_SIGNATURE'
    });
  }

  const activationResult = handlePremiumActivation(payload);
  const licenseUpdate = activationResult.success
    ? await activateLicenseFromMidtrans(payload)
    : null;

  return res.json({
    ...activationResult,
    license: licenseUpdate?.license || null,
    payment: licenseUpdate?.payment || null,
    signature: {
      checked: validation.signatureChecked,
      message: validation.reason
    }
  });
}

export async function fonnteIncoming(req, res) {
  const incoming = normalizeFonnteMessage(req.body);
  const reply = await processFonnteMessage(incoming.message);

  res.json({
    success: true,
    channel: 'FONNTE_WHATSAPP',
    to: incoming.sender,
    reply
  });
}
