/**
 * Database Schema Export
 * Exports all table definitions
 */

export * from './users';
export * from './businesses';
export * from './locations';
export * from './analyses';
export * from './sync-queue';

// Re-export for convenience
import { users } from './users';
import { businesses } from './businesses';
import { locations } from './locations';
import { analyses } from './analyses';
import { syncQueue } from './sync-queue';

export const schema = {
  users,
  businesses,
  locations,
  analyses,
  syncQueue,
};

// Made with Bob
