/**
 * User Schema Definition
 * Using Drizzle ORM with SQLite
 */

import { sqliteTable, text, integer, blob } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';
import type { User, AccountType, UserStatus } from '@bip/shared';

export const users = sqliteTable('users', {
  // Primary key
  id: text('id').primaryKey(),
  
  // Authentication
  email: text('email').notNull().unique(),
  username: text('username').notNull().unique(),
  passwordHash: text('password_hash'),
  
  // Profile (stored as JSON)
  profile: text('profile', { mode: 'json' }).$type<User['profile']>().notNull(),
  
  // Account details
  accountType: text('account_type').$type<AccountType>().notNull().default('free'),
  status: text('status').$type<UserStatus>().notNull().default('active'),
  emailVerified: integer('email_verified', { mode: 'boolean' }).notNull().default(false),
  
  // Preferences (stored as JSON)
  preferences: text('preferences', { mode: 'json' }).$type<User['preferences']>().notNull(),
  
  // Subscription (stored as JSON)
  subscription: text('subscription', { mode: 'json' }).$type<User['subscription']>(),
  
  // Metadata
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  lastLoginAt: integer('last_login_at', { mode: 'timestamp' }),
  
  // Device tracking
  deviceIds: text('device_ids', { mode: 'json' }).$type<string[]>().notNull().default(sql`'[]'`),
  
  // Sync metadata
  version: integer('version').notNull().default(1),
  syncState: text('sync_state').notNull().default('synced'),
  lastSyncAt: integer('last_sync_at', { mode: 'timestamp' }),
});

// Type inference
export type UserRow = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

// Made with Bob
