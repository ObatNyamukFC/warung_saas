/**
 * Sync Queue Schema Definition
 * Tracks pending synchronization operations
 */

import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';
import type { SyncState } from '@bip/shared';

export const syncQueue = sqliteTable('sync_queue', {
  // Primary key
  id: text('id').primaryKey(),
  
  // Entity information
  entityType: text('entity_type').notNull(), // 'user', 'business', 'location', etc.
  entityId: text('entity_id').notNull(),
  
  // Operation details
  operation: text('operation').notNull(), // 'CREATE', 'UPDATE', 'DELETE'
  data: text('data', { mode: 'json' }).notNull(), // The actual data to sync
  
  // Sync metadata
  timestamp: integer('timestamp', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  version: integer('version').notNull(),
  syncState: text('sync_state').$type<SyncState>().notNull().default('pending'),
  
  // Retry logic
  retryCount: integer('retry_count').notNull().default(0),
  lastSyncAttempt: integer('last_sync_attempt', { mode: 'timestamp' }),
  nextRetryAt: integer('next_retry_at', { mode: 'timestamp' }),
  
  // Conflict handling
  conflictData: text('conflict_data', { mode: 'json' }), // Server data in case of conflict
  
  // User and device tracking
  userId: text('user_id').notNull(),
  deviceId: text('device_id').notNull(),
  
  // Error tracking
  lastError: text('last_error'),
  errorCount: integer('error_count').notNull().default(0),
});

export type SyncQueueRow = typeof syncQueue.$inferSelect;
export type NewSyncQueueItem = typeof syncQueue.$inferInsert;

// Made with Bob
