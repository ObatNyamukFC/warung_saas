import { createApp } from './src/app.js';
import { env } from './src/config/env.js';
import { startLicenseAuditScheduler } from './schedulers/licenseAuditScheduler.js';

const app = createApp();

app.listen(env.port, () => {
  console.log(`🚀 RintisAI Modular Architecture v2.0`);
  console.log(`📡 Server: http://localhost:${env.port}`);
  console.log(`🏗️  Architecture: Feature-based Modular`);
  console.log(`🔒 Security: Multi-layer Protection Active`);
  console.log(`✅ Status: Online\n`);
});

startLicenseAuditScheduler();
