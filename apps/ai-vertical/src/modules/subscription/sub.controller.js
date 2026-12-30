/**
 * Subscription Controller - Handles license and payment endpoints
 * Processes Midtrans webhooks and license management
 */

import {
  activateLicenseFromMidtrans,
  getLicenseSnapshot,
  runLicenseExpiryAudit,
  verifyMidtransSignature
} from './sub.service.js';

import { sendSuccess, sendError } from '../../../utils/http.js';
import { logger } from '../../../utils/logger.js';

/**
 * Handle Midtrans Webhook
 * Receives payment notifications and activates licenses
 */
export async function handleMidtransWebhook(req, res) {
  try {
    const payload = req.body;

    logger.info('Midtrans webhook received', {
      orderId: payload.order_id,
      transactionStatus: payload.transaction_status
    });

    // Verify signature (already done by middleware, but double-check)
    if (payload.signature_key) {
      const isValid = verifyMidtransSignature(payload);
      if (!isValid) {
        logger.error('Invalid Midtrans signature in controller', {
          orderId: payload.order_id
        });
        return sendError(res, 403, 'Signature tidak valid');
      }
    }

    // Check if payment is successful
    const successStatuses = ['settlement', 'capture'];
    if (!successStatuses.includes(payload.transaction_status)) {
      logger.info('Payment not yet successful', {
        orderId: payload.order_id,
        status: payload.transaction_status
      });
      
      return sendSuccess(res, {
        message: 'Webhook diterima, menunggu pembayaran selesai',
        orderId: payload.order_id,
        status: payload.transaction_status
      });
    }

    // Activate license
    const result = await activateLicenseFromMidtrans(payload);

    logger.info('License activated from webhook', {
      accountId: result.license.accountId,
      orderId: result.license.orderId
    });

    sendSuccess(res, {
      message: 'Lisensi PRO berhasil diaktifkan',
      license: result.license,
      payment: result.payment
    });

  } catch (error) {
    logger.error('Midtrans webhook error', error);
    sendError(res, 500, error.message);
  }
}

/**
 * List all licenses
 */
export async function listLicenses(_req, res) {
  try {
    const snapshot = await getLicenseSnapshot();
    sendSuccess(res, snapshot);
  } catch (error) {
    logger.error('List licenses error', error);
    sendError(res, 500, error.message);
  }
}

/**
 * Run license expiry audit manually
 */
export async function auditExpiry(req, res) {
  try {
    const summary = await runLicenseExpiryAudit(req.body?.now);
    
    logger.info('License audit completed', summary);
    
    sendSuccess(res, summary);
  } catch (error) {
    logger.error('Audit expiry error', error);
    sendError(res, 500, error.message);
  }
}

/**
 * Simulate payment (for testing without Midtrans)
 */
export async function simulatePayment(req, res) {
  try {
    const { accountId, ownerName, whatsapp, email } = req.body;

    if (!accountId) {
      return sendError(res, 400, 'accountId wajib diisi');
    }

    // Create mock payment payload
    const mockPayload = {
      order_id: `ORDER_${Date.now()}`,
      transaction_status: 'settlement',
      gross_amount: '15000',
      payment_type: 'bank_transfer',
      status_code: '200',
      customer_id: accountId,
      customer_name: ownerName || 'Test User',
      customer_details: {
        email: email || 'test@example.com',
        phone: whatsapp || '081234567890'
      }
    };

    const result = await activateLicenseFromMidtrans(mockPayload);

    logger.info('License activated via simulation', {
      accountId: result.license.accountId,
      orderId: result.license.orderId
    });

    sendSuccess(res, {
      message: 'Lisensi PRO berhasil diaktifkan (simulasi)',
      license: result.license,
      payment: result.payment
    });

  } catch (error) {
    logger.error('Simulate payment error', error);
    sendError(res, 500, error.message);
  }
}

// Made with Bob
