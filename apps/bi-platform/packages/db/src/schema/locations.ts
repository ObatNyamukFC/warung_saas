/**
 * Location Schema Definition
 */

import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';
import type { Location, LocationType } from '@bip/shared';

export const locations = sqliteTable('locations', {
  // Primary key
  id: text('id').primaryKey(),
  
  // Basic info
  name: text('name'),
  placeId: text('place_id'),
  
  // Geographic coordinates
  latitude: real('latitude').notNull(),
  longitude: real('longitude').notNull(),
  
  // Address (stored as JSON)
  address: text('address', { mode: 'json' }).$type<Location['address']>().notNull(),
  
  // Location details
  neighborhood: text('neighborhood').notNull(),
  city: text('city').notNull(),
  state: text('state').notNull(),
  country: text('country').notNull(),
  postalCode: text('postal_code').notNull(),
  locationType: text('location_type').$type<LocationType>().notNull(),
  
  // Characteristics (stored as JSON)
  zoning: text('zoning', { mode: 'json' }).$type<Location['zoning']>().notNull(),
  accessibility: text('accessibility', { mode: 'json' }).$type<Location['accessibility']>().notNull(),
  visibility: text('visibility', { mode: 'json' }).$type<Location['visibility']>().notNull(),
  
  // Nearby features (stored as JSON)
  nearbyPOIs: text('nearby_pois', { mode: 'json' }).$type<Location['nearbyPOIs']>().notNull().default(sql`'[]'`),
  transportation: text('transportation', { mode: 'json' }).$type<Location['transportation']>().notNull(),
  parking: text('parking', { mode: 'json' }).$type<Location['parking']>().notNull(),
  
  // Demographics (stored as JSON)
  demographics: text('demographics', { mode: 'json' }).$type<Location['demographics']>().notNull(),
  
  // Traffic data (stored as JSON)
  footTraffic: text('foot_traffic', { mode: 'json' }).$type<Location['footTraffic']>().notNull(),
  
  // Market data (stored as JSON)
  competitors: text('competitors', { mode: 'json' }).$type<Location['competitors']>().notNull().default(sql`'[]'`),
  marketSaturation: real('market_saturation').notNull().default(0),
  opportunityScore: real('opportunity_score').notNull().default(0),
  
  // Property info (stored as JSON)
  propertyInfo: text('property_info', { mode: 'json' }).$type<Location['propertyInfo']>(),
  
  // Analysis metadata
  analyzedAt: integer('analyzed_at', { mode: 'timestamp' }).notNull(),
  dataQuality: integer('data_quality').notNull().default(0),
  
  // Metadata
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  
  // Sync metadata
  version: integer('version').notNull().default(1),
  syncState: text('sync_state').notNull().default('synced'),
  lastSyncAt: integer('last_sync_at', { mode: 'timestamp' }),
});

export type LocationRow = typeof locations.$inferSelect;
export type NewLocation = typeof locations.$inferInsert;

// Made with Bob
