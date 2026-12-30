import { env } from '../src/config/env.js';
import { runLicenseExpiryAudit } from '../src/modules/subscription/sub.service.js';
import { logger } from '../utils/logger.js';

function logSummary(summary) {
  // Hanya log jika ada aktivitas (ada lisensi yang dicek atau ada perubahan)
  if (summary.checked > 0 || summary.remindersCreated > 0 || summary.locked > 0) {
    logger.info(
      'License Audit',
      `${summary.checked} lisensi dicek, ${summary.remindersCreated} reminder dibuat, ${summary.locked} dikunci.`
    );
  }
}

export function startLicenseAuditScheduler() {
  runLicenseExpiryAudit()
    .then(logSummary)
    .catch((error) => {
      logger.error('License Audit', `Gagal menjalankan audit awal: ${error.message}`);
    });

  return setInterval(() => {
    runLicenseExpiryAudit()
      .then(logSummary)
      .catch((error) => {
        logger.error('License Audit', `Gagal menjalankan audit berkala: ${error.message}`);
      });
  }, env.license.auditIntervalMs);
}
