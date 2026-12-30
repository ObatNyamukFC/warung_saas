import express from 'express';

import {
  fonnteIncoming,
  midtransCallback
} from '../controllers/webhookController.js';
import { asyncHandler } from '../utils/http.js';

const router = express.Router();

router.post('/midtrans-callback', asyncHandler(midtransCallback));
router.post('/fonnte-incoming', asyncHandler(fonnteIncoming));

export default router;
