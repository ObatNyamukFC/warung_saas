/**
 * User Routes - User Profile & Account Endpoints
 * Placeholder for future user management features
 */

import express from 'express';
import { asyncHandler } from '../../../utils/http.js';
import { optionalAuth } from '../../middlewares/auth.middleware.js';

import {
  getProfile,
  updateProfile,
  getBusinessSettings
} from './user.controller.js';

const router = express.Router();

// User profile endpoints (with optional authentication)
router.get('/profile', optionalAuth, asyncHandler(getProfile));
router.get('/profile/:userId', optionalAuth, asyncHandler(getProfile));
router.put('/profile', optionalAuth, asyncHandler(updateProfile));
router.put('/profile/:userId', optionalAuth, asyncHandler(updateProfile));

// Business settings
router.get('/business-settings', optionalAuth, asyncHandler(getBusinessSettings));
router.get('/business-settings/:userId', optionalAuth, asyncHandler(getBusinessSettings));

export default router;

// Made with Bob
