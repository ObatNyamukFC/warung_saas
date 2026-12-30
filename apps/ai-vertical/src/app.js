/**
 * RintisAI Modular Application
 * Production-ready modular architecture with separation of concerns
 */

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

// Import modular routes
import chatRoutes from './modules/chat/chat.routes.js';
import subscriptionRoutes from './modules/subscription/sub.routes.js';
import userRoutes from './modules/user/user.routes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Create and configure Express application
 */
export function createApp() {
  const app = express();

  // Middleware
  app.use(express.json({ limit: '2mb' }));
  app.use(express.urlencoded({ extended: true }));
  app.use(express.static(path.join(__dirname, '../public')));

  // Health check endpoint
  app.get('/api/health', (_req, res) => {
    res.json({
      success: true,
      service: 'RintisAI Modular SaaS MVP',
      status: 'online',
      architecture: 'modular',
      version: '2.0.0',
      timestamp: new Date().toISOString()
    });
  });

  // Modular routes (feature-based organization)
  app.use('/api/chat', chatRoutes);           // Chat & AI features
  app.use('/api/subscriptions', subscriptionRoutes); // License & payments
  app.use('/api/users', userRoutes);          // User management

  // Legacy route compatibility (redirect to new structure)
  app.use('/api/ai', chatRoutes);             // Backward compatibility
  app.use('/api/licenses', subscriptionRoutes); // Backward compatibility
  app.use('/api/webhooks/midtrans-callback', (req, res, next) => {
    req.url = '/midtrans-callback';
    subscriptionRoutes(req, res, next);
  });

  // 404 handler
  app.use((req, res) => {
    res.status(404).json({
      success: false,
      error: `Rute tidak ditemukan: ${req.method} ${req.originalUrl}`,
      hint: 'Gunakan /api/health untuk melihat status sistem'
    });
  });

  // Global error handler
  app.use((error, _req, res, _next) => {
    console.error('[RintisAI Error]', error);
    res.status(error.statusCode || 500).json({
      success: false,
      error: error.message || 'Terjadi gangguan server RintisAI.',
      ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
    });
  });

  return app;
}

// Made with Bob
