import express from 'express';

import {
  auditExpiry,
  listLicenses
} from '../controllers/licenseController.js';
import { asyncHandler } from '../utils/http.js';

const router = express.Router();

router.get('/', asyncHandler(listLicenses));
router.post('/audit-expiry', asyncHandler(auditExpiry));

export default router;
