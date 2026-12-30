/**
 * Payment Validation Middleware
 * Validates Midtrans webhook notifications using signature verification
 * Prevents fake payment notifications from attackers
 */

import crypto from 'crypto';
import { env } from '../config/env.js';
import { logger } from '../../utils/logger.js';

/**
 * Verify Midtrans notification signature
 * @param {Object} payload - Webhook payload from Midtrans
 * @returns {boolean} True if signature is valid
 */
export function verifyMidtransSignature(payload) {
  const { order_id, status_code, gross_amount, signature_key } = payload;
  const serverKey = env.midtrans.serverKey;

  // Midtrans signature formula: SHA512(order_id + status_code + gross_amount + server_key)
  const hash = crypto
    .createHash('sha512')
    .update(order_id + status_code + gross_amount + serverKey)
    .digest('hex');

  return hash === signature_key;
}

/**
 * Middleware to validate Midtrans webhook signature
 * Blocks requests with invalid signatures
 */
export function validateMidtransWebhook(req, res, next) {
  try {
    const payload = req.body;

    // Check if required fields exist
    if (!payload.order_id || !payload.status_code || !payload.gross_amount || !payload.signature_key) {
      logger.warn('Midtrans webhook missing required fields', {
        ip: req.ip,
        body: payload
      });

      return res.status(400).json({
        success: false,
        error: 'Invalid webhook payload: missing required fields',
        code: 'INVALID_PAYLOAD'
      });
    }

    // Verify signature
    const isValid = verifyMidtransSignature(payload);

    if (!isValid) {
      logger.error('Midtrans webhook signature verification failed', {
        ip: req.ip,
        orderId: payload.order_id,
        receivedSignature: payload.signature_key
      });

      return res.status(403).json({
        success: false,
        error: 'Serangan Terdeteksi! Signature Key Tidak Valid.',
        code: 'INVALID_SIGNATURE'
      });
    }

    // Signature is valid, proceed
    logger.info('Midtrans webhook signature verified', {
      orderId: payload.order_id,
      transactionStatus: payload.transaction_status
    });

    next();
  } catch (error) {
    logger.error('Error in payment validation middleware', error);
    return res.status(500).json({
      success: false,
      error: 'Internal server error during payment validation',
      code: 'VALIDATION_ERROR'
    });
  }
}

/**
 * Validate payment status from Midtrans
 * @param {string} transactionStatus - Transaction status from Midtrans
 * @param {string} fraudStatus - Fraud status from Midtrans
 * @returns {Object} Validation result
 */
export function validatePaymentStatus(transactionStatus, fraudStatus) {
  // Successful payment statuses
  const successStatuses = ['capture', 'settlement'];
  
  // Pending statuses
  const pendingStatuses = ['pending'];
  
  // Failed statuses
  const failedStatuses = ['deny', 'expire', 'cancel'];

  if (successStatuses.includes(transactionStatus)) {
    // For credit card, check fraud status
    if (transactionStatus === 'capture') {
      if (fraudStatus === 'accept') {
        return { status: 'success', shouldActivate: true };
      }
      return { status: 'pending', shouldActivate: false, reason: 'fraud_review' };
    }
    return { status: 'success', shouldActivate: true };
  }

  if (pendingStatuses.includes(transactionStatus)) {
    return { status: 'pending', shouldActivate: false };
  }

  if (failedStatuses.includes(transactionStatus)) {
    return { status: 'failed', shouldActivate: false };
  }

  return { status: 'unknown', shouldActivate: false };
}

// Made with Bob
