/**
 * Monitoring Routes
 * Health check and provider status endpoints
 */

import { Router } from 'express';
import { getProviderStatus, testAllProviders } from '../config/aiProviders.js';

const router = Router();

/**
 * GET /api/monitoring/health
 * Overall system health check
 */
router.get('/health', (req, res) => {
  const status = getProviderStatus();
  
  res.json({
    success: true,
    status: 'online',
    timestamp: new Date().toISOString(),
    providers: {
      total: status.total,
      active: status.active,
      configured: status.providers.filter(p => p.configured).length
    }
  });
});

/**
 * GET /api/monitoring/providers
 * Detailed provider status
 */
router.get('/providers', (req, res) => {
  const status = getProviderStatus();
  
  res.json({
    success: true,
    ...status,
    timestamp: new Date().toISOString()
  });
});

/**
 * GET /api/monitoring/test-providers
 * Test all providers (may take time)
 */
router.get('/test-providers', async (req, res) => {
  try {
    const results = await testAllProviders();
    
    const summary = {
      total: results.length,
      online: results.filter(r => r.status === 'online').length,
      offline: results.filter(r => r.status === 'offline').length
    };
    
    res.json({
      success: true,
      summary,
      results,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

export default router;

// Made with Bob
