/**
 * Subscription Routes - License & Payment Endpoints
 * Handles Midtrans webhooks and license management
 */

import express from 'express';
import { asyncHandler } from '../../../utils/http.js';
import { validateMidtransWebhook } from '../../middlewares/payment.middleware.js';

import {
  handleMidtransWebhook,
  listLicenses,
  auditExpiry,
  simulatePayment
} from './sub.controller.js';

const router = express.Router();

// Midtrans webhook endpoint (protected by signature validation)
router.post('/midtrans-callback', validateMidtransWebhook, asyncHandler(handleMidtransWebhook));

// License management endpoints
router.get('/', asyncHandler(listLicenses));
router.post('/audit-expiry', asyncHandler(auditExpiry));

// Testing endpoint (simulate payment without Midtrans)
router.post('/simulate-payment', asyncHandler(simulatePayment));

export default router;

// Made with Bob
