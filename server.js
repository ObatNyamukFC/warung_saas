import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import aiRoutes from './routes/aiRoutes.js';
import webhookRoutes from './routes/webhookRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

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
    error: 'Terjadi gangguan server RintisAI.'
  });
});

app.listen(PORT, () => {
  console.log(`RintisAI berjalan secara modular di http://localhost:${PORT}`);
});
