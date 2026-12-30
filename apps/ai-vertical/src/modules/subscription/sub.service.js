/**
 * Subscription Service - License & Payment Management
 * Handles license activation, expiry tracking, and reminders
 */

import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';

import { env } from '../../config/env.js';
import { logger } from '../../../utils/logger.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '../../..');
const databasePath = path.join(projectRoot, 'data', 'license-db.json');
const DAY_MS = 24 * 60 * 60 * 1000;

export const LICENSE_DURATION_DAYS = env.license.durationDays;
export const LICENSE_REMINDER_DAYS = env.license.reminderDays;

/**
 * Create empty database structure
 */
function createEmptyDatabase() {
  return {
    version: 1,
    generatedAt: new Date().toISOString(),
    licenses: [],
    payments: [],
    reminders: [],
    events: []
  };
}

/**
 * Normalize database structure
 */
function normalizeDatabase(rawDatabase) {
  const database = {
    ...createEmptyDatabase(),
    ...(rawDatabase || {})
  };

  database.licenses = Array.isArray(database.licenses) ? database.licenses : [];
  database.payments = Array.isArray(database.payments) ? database.payments : [];
  database.reminders = Array.isArray(database.reminders) ? database.reminders : [];
  database.events = Array.isArray(database.events) ? database.events : [];

  return database;
}

/**
 * Ensure database file exists
 */
async function ensureDatabaseFile() {
  await fs.mkdir(path.dirname(databasePath), { recursive: true });

  try {
    await fs.access(databasePath);
  } catch (_error) {
    await fs.writeFile(databasePath, `${JSON.stringify(createEmptyDatabase(), null, 2)}\n`);
  }
}

/**
 * Read license database
 */
export async function readLicenseDatabase() {
  await ensureDatabaseFile();
  try {
    const raw = await fs.readFile(databasePath, 'utf8');
    const trimmed = raw.trim();
    if (!trimmed) {
      return normalizeDatabase(null);
    }
    return normalizeDatabase(JSON.parse(trimmed));
  } catch (error) {
    logger.error('Error reading license database', error);
    return normalizeDatabase(null);
  }
}

/**
 * Write license database
 */
export async function writeLicenseDatabase(database) {
  await fs.mkdir(path.dirname(databasePath), { recursive: true });
  const normalized = normalizeDatabase(database);
  
  // Direct write for Windows - avoid rename issues
  try {
    await fs.writeFile(databasePath, `${JSON.stringify(normalized, null, 2)}\n`);
  } catch (error) {
    // Retry once if failed
    await new Promise(resolve => setTimeout(resolve, 100));
    await fs.writeFile(databasePath, `${JSON.stringify(normalized, null, 2)}\n`);
  }

  return normalized;
}

/**
 * Add days to date
 */
function addDays(date, days) {
  return new Date(date.getTime() + (days * DAY_MS));
}

/**
 * Create unique ID
 */
function createId(prefix) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Resolve account identity from payment payload
 */
function resolveAccountIdentity(payload) {
  const customerDetails = payload.customer_details || {};
  const metadata = payload.metadata || {};
  const firstName = customerDetails.first_name || '';
  const lastName = customerDetails.last_name || '';
  const customerName = `${firstName} ${lastName}`.trim();

  return {
    accountId: payload.customer_id
      || payload.account_id
      || payload.user_id
      || payload.custom_field1
      || metadata.customerId
      || customerDetails.email
      || customerDetails.phone
      || payload.order_id,
    ownerName: payload.customer_name
      || metadata.ownerName
      || customerName
      || 'Pelanggan RintisAI',
    whatsapp: payload.whatsapp
      || payload.phone
      || metadata.whatsapp
      || customerDetails.phone
      || '',
    email: customerDetails.email || metadata.email || ''
  };
}

/**
 * Append event to database
 */
function appendEvent(database, type, details) {
  database.events.unshift({
    id: createId('evt'),
    type,
    details,
    createdAt: new Date().toISOString()
  });
  database.events = database.events.slice(0, 300);
}

/**
 * Build reminder message
 */
function buildReminderMessage(license, reminderDay, daysLeft) {
  return [
    `Halo ${license.ownerName}, masa aktif PRO RintisAI Anda sudah memasuki hari ke-${reminderDay}.`,
    `Sisa waktu akses penuh: ${daysLeft} hari.`,
    'Silakan lakukan perpanjangan paket 3 bulan agar fitur HPP, SOP, marketplace, iklan, dan profit tetap aktif.'
  ].join(' ');
}

/**
 * Verify Midtrans signature
 */
export function verifyMidtransSignature(payload) {
  const { order_id, status_code, gross_amount, signature_key } = payload;
  const serverKey = env.midtrans.serverKey;

  // Midtrans signature formula: SHA512(order_id + status_code + gross_amount + server_key)
  const hash = crypto
    .createHash('sha512')
    .update(order_id + status_code + gross_amount + serverKey)
    .digest('hex');

  return hash === signature_key;
}

/**
 * Activate license from Midtrans payment
 */
export async function activateLicenseFromMidtrans(payload) {
  const now = new Date();
  const database = await readLicenseDatabase();
  const account = resolveAccountIdentity(payload);
  const existingIndex = database.licenses.findIndex((license) => license.accountId === account.accountId);
  const existingLicense = existingIndex >= 0 ? database.licenses[existingIndex] : null;
  const expiresAt = addDays(now, LICENSE_DURATION_DAYS);
  
  const payment = {
    id: createId('pay'),
    orderId: payload.order_id,
    accountId: account.accountId,
    grossAmount: payload.gross_amount,
    paymentType: payload.payment_type || 'unknown',
    transactionStatus: payload.transaction_status,
    paidAt: now.toISOString()
  };
  
  const license = {
    id: existingLicense?.id || createId('lic'),
    accountId: account.accountId,
    ownerName: account.ownerName,
    whatsapp: account.whatsapp,
    email: account.email,
    plan: `PRO_${LICENSE_DURATION_DAYS}_DAYS`,
    status: 'PRO_ACTIVE',
    orderId: payload.order_id,
    activatedAt: now.toISOString(),
    expiresAt: expiresAt.toISOString(),
    lockedAt: null,
    remindersSent: [],
    updatedAt: now.toISOString()
  };

  if (existingIndex >= 0) {
    database.licenses[existingIndex] = license;
  } else {
    database.licenses.unshift(license);
  }

  database.payments.unshift(payment);
  database.payments = database.payments.slice(0, 500);

  appendEvent(database, 'LICENSE_ACTIVATED', {
    accountId: license.accountId,
    orderId: payload.order_id,
    expiresAt: license.expiresAt
  });

  await writeLicenseDatabase(database);

  logger.info('License activated', {
    accountId: license.accountId,
    orderId: payload.order_id
  });

  return {
    license,
    payment,
    databasePath
  };
}

/**
 * Calculate license day
 */
export function calculateLicenseDay(license, now = new Date()) {
  const activatedAt = new Date(license.activatedAt);
  const elapsedMs = now.getTime() - activatedAt.getTime();

  if (Number.isNaN(elapsedMs) || elapsedMs < 0) {
    return 1;
  }

  return Math.floor(elapsedMs / DAY_MS) + 1;
}

/**
 * Run license expiry audit
 */
export async function runLicenseExpiryAudit(nowInput = new Date()) {
  const now = new Date(nowInput);
  const database = await readLicenseDatabase();
  const summary = {
    checkedAt: now.toISOString(),
    checked: database.licenses.length,
    remindersCreated: 0,
    locked: 0,
    active: 0
  };

  for (const license of database.licenses) {
    if (license.status !== 'PRO_ACTIVE') {
      continue;
    }

    const expiresAt = new Date(license.expiresAt);
    const licenseDay = calculateLicenseDay(license, now);

    if (now.getTime() > expiresAt.getTime()) {
      license.status = 'TRIAL_LOCKED';
      license.lockedAt = now.toISOString();
      license.updatedAt = now.toISOString();
      summary.locked += 1;

      appendEvent(database, 'LICENSE_LOCKED', {
        accountId: license.accountId,
        expiredAt: license.expiresAt,
        message: 'Akses PRO dikunci dan akun kembali ke TRIAL karena belum ada pembayaran baru.'
      });

      logger.warn('License locked', {
        accountId: license.accountId,
        expiredAt: license.expiresAt
      });

      continue;
    }

    summary.active += 1;

    for (const reminderDay of LICENSE_REMINDER_DAYS) {
      const reminderAlreadySent = license.remindersSent.includes(reminderDay);

      if (licenseDay >= reminderDay && !reminderAlreadySent) {
        const daysLeft = Math.max(0, Math.ceil((expiresAt.getTime() - now.getTime()) / DAY_MS));
        const reminder = {
          id: createId('rem'),
          accountId: license.accountId,
          ownerName: license.ownerName,
          whatsapp: license.whatsapp,
          day: reminderDay,
          channel: 'FONNTE_WHATSAPP',
          message: buildReminderMessage(license, reminderDay, daysLeft),
          createdAt: now.toISOString(),
          sentAt: now.toISOString(),
          deliveryMode: env.fonnte.token && !env.fonnte.token.includes('TOKEN_FONNTE')
            ? 'READY_FOR_FONNTE_API'
            : 'LOCAL_SIMULATION'
        };

        database.reminders.unshift(reminder);
        database.reminders = database.reminders.slice(0, 500);
        license.remindersSent.push(reminderDay);
        license.updatedAt = now.toISOString();
        summary.remindersCreated += 1;

        appendEvent(database, 'LICENSE_REMINDER_CREATED', {
          accountId: license.accountId,
          reminderDay,
          channel: reminder.channel
        });

        logger.info('Reminder created', {
          accountId: license.accountId,
          reminderDay,
          daysLeft
        });
      }
    }
  }

  await writeLicenseDatabase(database);

  return summary;
}

/**
 * Get license snapshot
 */
export async function getLicenseSnapshot() {
  const database = await readLicenseDatabase();

  return {
    ...database,
    databasePath,
    policy: {
      durationDays: LICENSE_DURATION_DAYS,
      reminderDays: LICENSE_REMINDER_DAYS,
      lockRule: `Setelah hari ke-${LICENSE_DURATION_DAYS} lewat tanpa pembayaran baru, status menjadi TRIAL_LOCKED.`
    }
  };
}

// Made with Bob
