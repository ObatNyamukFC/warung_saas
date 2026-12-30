import {
  getLicenseSnapshot,
  runLicenseExpiryAudit
} from '../services/licenseService.js';
import { sendSuccess } from '../utils/http.js';

export async function listLicenses(_req, res) {
  const snapshot = await getLicenseSnapshot();
  sendSuccess(res, snapshot);
}

export async function auditExpiry(req, res) {
  const summary = await runLicenseExpiryAudit(req.body?.now);
  sendSuccess(res, summary);
}
