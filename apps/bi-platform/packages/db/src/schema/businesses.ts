/**
 * Business Schema Definition
 */

import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';
import type { Business, BusinessClassification, BusinessStatus, BusinessStage } from '@bip/shared';
import { users } from './users';

export const businesses = sqliteTable('businesses', {
  // Primary key
  id: text('id').primaryKey(),
  
  // Foreign keys
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  locationId: text('location_id').references(() => locations.id),
  
  // Basic info
  name: text('name').notNull(),
  type: text('type').notNull(),
  category: text('category').notNull(),
  classification: text('classification').$type<BusinessClassification>().notNull(),
  description: text('description').notNull(),
  industry: text('industry').notNull(),
  subIndustry: text('sub_industry').notNull(),
  tags: text('tags', { mode: 'json' }).$type<string[]>().notNull().default(sql`'[]'`),
  
  // Location data (stored as JSON)
  address: text('address', { mode: 'json' }).$type<Business['address']>().notNull(),
  coordinates: text('coordinates', { mode: 'json' }).$type<Business['coordinates']>().notNull(),
  serviceArea: text('service_area', { mode: 'json' }).$type<Business['serviceArea']>(),
  
  // Status
  status: text('status').$type<BusinessStatus>().notNull().default('planning'),
  stage: text('stage').$type<BusinessStage>().notNull().default('idea'),
  
  // Financial data
  investment: real('investment').notNull().default(0),
  monthlyRevenue: real('monthly_revenue'),
  monthlyExpenses: real('monthly_expenses'),
  targetRevenue: real('target_revenue').notNull(),
  
  // Operations (stored as JSON)
  operatingHours: text('operating_hours', { mode: 'json' }).$type<Business['operatingHours']>(),
  employees: integer('employees'),
  capacity: integer('capacity'),
  
  // Market data (stored as JSON)
  targetMarket: text('target_market', { mode: 'json' }).$type<Business['targetMarket']>().notNull(),
  competitors: text('competitors', { mode: 'json' }).$type<string[]>().notNull().default(sql`'[]'`),
  marketAnalysisId: text('market_analysis_id'),
  
  // Metrics (stored as JSON)
  metrics: text('metrics', { mode: 'json' }).$type<Business['metrics']>(),
  
  // Metadata
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  
  // Sync metadata
  version: integer('version').notNull().default(1),
  syncState: text('sync_state').notNull().default('synced'),
  lastSyncAt: integer('last_sync_at', { mode: 'timestamp' }),
});

// Import locations (circular dependency handled by Drizzle)
import { locations } from './locations';

export type BusinessRow = typeof businesses.$inferSelect;
export type NewBusiness = typeof businesses.$inferInsert;

// Made with Bob
