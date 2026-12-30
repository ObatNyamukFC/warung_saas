/**
 * Analysis Schema Definition
 */

import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';
import type { Analysis, AnalysisType, AnalysisStatus } from '@bip/shared';
import { users } from './users';
import { businesses } from './businesses';
import { locations } from './locations';

export const analyses = sqliteTable('analyses', {
  // Primary key
  id: text('id').primaryKey(),
  
  // Foreign keys
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  businessId: text('business_id').references(() => businesses.id, { onDelete: 'set null' }),
  locationId: text('location_id').notNull().references(() => locations.id),
  
  // Analysis details
  type: text('type').$type<AnalysisType>().notNull(),
  status: text('status').$type<AnalysisStatus>().notNull().default('pending'),
  
  // Parameters (stored as JSON)
  parameters: text('parameters', { mode: 'json' }).$type<Analysis['parameters']>().notNull(),
  
  // Results (stored as JSON)
  results: text('results', { mode: 'json' }).$type<Analysis['results']>().notNull(),
  
  // Classification
  businessClassification: text('business_classification').$type<Analysis['businessClassification']>(),
  
  // Scores (stored as JSON)
  scores: text('scores', { mode: 'json' }).$type<Analysis['scores']>().notNull(),
  
  // Data sources (stored as JSON)
  dataSources: text('data_sources', { mode: 'json' }).$type<Analysis['dataSources']>().notNull().default(sql`'[]'`),
  dataQuality: integer('data_quality').notNull().default(0),
  
  // Timing
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  completedAt: integer('completed_at', { mode: 'timestamp' }),
  expiresAt: integer('expires_at', { mode: 'timestamp' }),
  processingTime: integer('processing_time'), // milliseconds
  
  // Metadata
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  
  // Sync metadata
  version: integer('version').notNull().default(1),
  syncState: text('sync_state').notNull().default('synced'),
  lastSyncAt: integer('last_sync_at', { mode: 'timestamp' }),
});

export type AnalysisRow = typeof analyses.$inferSelect;
export type NewAnalysis = typeof analyses.$inferInsert;

// Made with Bob
