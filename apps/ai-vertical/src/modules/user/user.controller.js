/**
 * User Controller - User Profile & Account Endpoints
 * Placeholder for future user management features
 */

import {
  getUserProfile,
  updateUserProfile,
  getUserBusinessSettings
} from './user.service.js';

import { sendSuccess, sendError } from '../../../utils/http.js';
import { logger } from '../../../utils/logger.js';

/**
 * Get user profile
 */
export async function getProfile(req, res) {
  try {
    const userId = req.user?.userId || req.params.userId || 'anonymous';
    const profile = await getUserProfile(userId);
    sendSuccess(res, profile);
  } catch (error) {
    logger.error('Get profile error', error);
    sendError(res, 500, error.message);
  }
}

/**
 * Update user profile
 */
export async function updateProfile(req, res) {
  try {
    const userId = req.user?.userId || req.params.userId || 'anonymous';
    const updates = req.body;
    
    const profile = await updateUserProfile(userId, updates);
    sendSuccess(res, profile);
  } catch (error) {
    logger.error('Update profile error', error);
    sendError(res, 500, error.message);
  }
}

/**
 * Get business settings
 */
export async function getBusinessSettings(req, res) {
  try {
    const userId = req.user?.userId || req.params.userId || 'anonymous';
    const settings = await getUserBusinessSettings(userId);
    sendSuccess(res, settings);
  } catch (error) {
    logger.error('Get business settings error', error);
    sendError(res, 500, error.message);
  }
}

// Made with Bob
