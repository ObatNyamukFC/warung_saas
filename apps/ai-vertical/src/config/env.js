import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: process.env.PORT || 3000,
  gemini: {
    apiKey: process.env.GEMINI_API_KEY || '',
    model: process.env.GEMINI_MODEL || 'gemini-2.0-flash-exp'
  },
  midtrans: {
    serverKey: process.env.MIDTRANS_SERVER_KEY || ''
  },
  fonnte: {
    token: process.env.FONNTE_TOKEN || ''
  },
  license: {
    durationDays: Number(process.env.LICENSE_DURATION_DAYS || 90),
    reminderDays: String(process.env.LICENSE_REMINDER_DAYS || '80,85,90')
      .split(',')
      .map((day) => Number(day.trim()))
      .filter((day) => Number.isFinite(day) && day > 0)
      .sort((a, b) => a - b),
    // Audit interval: default 1 jam (3600000 ms) untuk mengurangi spam log
    auditIntervalMs: Number(process.env.LICENSE_AUDIT_INTERVAL_MS || 3600000)
  }
};

// Made with Bob
