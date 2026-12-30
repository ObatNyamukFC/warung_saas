import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

import aiRoutes from './routes/aiRoutes.js';
import webhookRoutes from './routes/webhookRoutes.js';
import licenseRoutes from './routes/licenseRoutes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function createApp() {
  const app = express();

  app.use(express.json({ limit: '2mb' }));
  app.use(express.urlencoded({ extended: true }));
  app.use(express.static(path.join(__dirname, 'public')));

  app.get('/api/health', (_req, res) => {
    res.json({
      success: true,
      service: 'RintisAI Modular SaaS MVP',
      status: 'online',
      timestamp: new Date().toISOString()
    });
  });

  app.use('/api/ai', aiRoutes);
  app.use('/api/webhooks', webhookRoutes);
  app.use('/api/licenses', licenseRoutes);

  app.use((req, res) => {
    res.status(404).json({
      success: false,
      error: `Rute tidak ditemukan: ${req.method} ${req.originalUrl}`
    });
  });

  app.use((error, _req, res, _next) => {
    console.error('[RintisAI Error]', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Terjadi gangguan server RintisAI.'
    });
  });

  return app;
}
