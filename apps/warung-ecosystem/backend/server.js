import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import marketRoutes from './routes/market.js';
import logistikRoutes from './routes/logistik.js';
import aiRoutes from './routes/ai.js';
import warungRoutes from './routes/warung.js';
import monitoringRoutes from './routes/monitoring.js';
import { getProviderStatus } from './config/aiProviders.js';
import {
  errorHandler,
  notFoundHandler,
  setupGlobalErrorHandlers
} from './middlewares/errorHandler.js';

// Setup global error handlers
setupGlobalErrorHandlers();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
app.use(express.json({ limit: '10mb' })); // Increased limit for image uploads
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health check
app.get('/health', (_, res) => res.json({ status: 'ok', ts: new Date().toISOString() }));

// Routes
app.use('/api/market', marketRoutes);
app.use('/api/logistik', logistikRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/warung', warungRoutes);
app.use('/api/monitoring', monitoringRoutes);

// 404 Handler (must be after all routes)
app.use(notFoundHandler);

// Error Handler (must be last)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`\n🚀 Warung Ecosystem Backend running at http://localhost:${PORT}`);
  
  // Check AI provider status
  const providerStatus = getProviderStatus();
  console.log(`\n🤖 AI Providers (${providerStatus.active}/${providerStatus.total} active):`);
  
  providerStatus.providers.forEach(p => {
    const status = p.enabled ? '✅' : '❌';
    const priority = `[P${p.priority}]`;
    console.log(`   ${status} ${priority} ${p.name}`);
  });
  
  if (providerStatus.active === 0) {
    console.log(`\n⚠️  WARNING: No AI providers configured!`);
    console.log(`   Please set API keys in .env file:`);
    console.log(`   - AGENTROUTER_API_KEY`);
    console.log(`   - SWIFTROUTER_API_KEY`);
    console.log(`   - BLUESMINDS_API_KEY`);
    console.log(`   - GEMINI_API_KEY`);
  }
  
  console.log(`\n📦 Available modules:`);
  console.log(`   - Market Intelligence: /api/market`);
  console.log(`   - Logistik: /api/logistik`);
  console.log(`   - Warung OS: /api/warung`);
  console.log(`   - AI Chat: /api/ai`);
  console.log(`   - Monitoring: /api/monitoring`);
  
  console.log(`\n🔍 Monitoring endpoints:`);
  console.log(`   - Health: http://localhost:${PORT}/api/monitoring/health`);
  console.log(`   - Providers: http://localhost:${PORT}/api/monitoring/providers`);
  console.log(`   - Test: http://localhost:${PORT}/api/monitoring/test-providers`);
  console.log('');
});
