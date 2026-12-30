/**
 * Database Configuration
 * Centralized database connection and configuration
 * Currently using JSON file storage, can be extended to Supabase/PostgreSQL
 */

import { env } from './env.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const databaseConfig = {
  // JSON File Storage Configuration
  storage: {
    type: 'json',
    basePath: path.join(__dirname, '../../data'),
    files: {
      licenses: 'license-db.json'
    }
  },

  // Future Supabase Configuration (uncomment when ready to migrate)
  // supabase: {
  //   url: process.env.SUPABASE_URL,
  //   anonKey: process.env.SUPABASE_ANON_KEY,
  //   serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY // Only for server-side operations
  // },

  // License Configuration
  license: {
    durationDays: env.license.durationDays,
    reminderDays: env.license.reminderDays,
    auditIntervalMs: env.license.auditIntervalMs
  }
};

/**
 * Initialize Supabase Client (for future use)
 * Uncomment when migrating to Supabase
 */
// import { createClient } from '@supabase/supabase-js';
// 
// export const supabase = createClient(
//   databaseConfig.supabase.url,
//   databaseConfig.supabase.anonKey
// );

/**
 * Get database connection based on configuration
 * @returns {Object} Database connection object
 */
export function getDatabaseConnection() {
  // Currently returns file storage config
  // Will return Supabase client when migrated
  return databaseConfig.storage;
}

// Made with Bob
