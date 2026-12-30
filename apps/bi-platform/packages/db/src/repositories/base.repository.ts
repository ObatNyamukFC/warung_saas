/**
 * Base Repository
 * Provides common CRUD operations for all entities
 */

import { eq, and, or, SQL } from 'drizzle-orm';
import type { BetterSQLite3Database } from 'drizzle-orm/better-sqlite3';
import type { SQLiteTable } from 'drizzle-orm/sqlite-core';
import { generateUUID, getCurrentTimestamp } from '@bip/shared';
import * as schema from '../schema';

export interface BaseEntity {
  id: string;
  createdAt: number;
  updatedAt: number;
  version: number;
  syncState: string;
  lastSyncAt?: number;
}

export interface FindOptions {
  limit?: number;
  offset?: number;
  orderBy?: SQL;
  where?: SQL;
}

export class BaseRepository<T extends BaseEntity> {
  constructor(
    protected db: BetterSQLite3Database<typeof schema>,
    protected table: SQLiteTable
  ) {}

  /**
   * Find by ID
   */
  async findById(id: string): Promise<T | undefined> {
    const result = await this.db
      .select()
      .from(this.table)
      .where(eq(this.table.id, id))
      .limit(1);
    
    return result[0] as T | undefined;
  }

  /**
   * Find all with options
   */
  async findAll(options: FindOptions = {}): Promise<T[]> {
    let query = this.db.select().from(this.table);

    if (options.where) {
      query = query.where(options.where);
    }

    if (options.orderBy) {
      query = query.orderBy(options.orderBy);
    }

    if (options.limit) {
      query = query.limit(options.limit);
    }

    if (options.offset) {
      query = query.offset(options.offset);
    }

    return query as Promise<T[]>;
  }

  /**
   * Find one by condition
   */
  async findOne(where: SQL): Promise<T | undefined> {
    const result = await this.db
      .select()
      .from(this.table)
      .where(where)
      .limit(1);
    
    return result[0] as T | undefined;
  }

  /**
   * Create new entity
   */
  async create(data: Partial<T>): Promise<T> {
    const now = getCurrentTimestamp();
    const entity = {
      ...data,
      id: data.id || generateUUID(),
      createdAt: now,
      updatedAt: now,
      version: 1,
      syncState: 'pending',
    } as any;

    await this.db.insert(this.table).values(entity);
    
    return entity as T;
  }

  /**
   * Update entity
   */
  async update(id: string, data: Partial<T>): Promise<T | undefined> {
    const existing = await this.findById(id);
    if (!existing) {
      return undefined;
    }

    const updated = {
      ...data,
      updatedAt: getCurrentTimestamp(),
      version: existing.version + 1,
      syncState: 'pending',
    } as any;

    await this.db
      .update(this.table)
      .set(updated)
      .where(eq(this.table.id, id));

    return { ...existing, ...updated } as T;
  }

  /**
   * Delete entity
   */
  async delete(id: string): Promise<boolean> {
    const result = await this.db
      .delete(this.table)
      .where(eq(this.table.id, id));
    
    return result.changes > 0;
  }

  /**
   * Count entities
   */
  async count(where?: SQL): Promise<number> {
    let query = this.db
      .select({ count: sql`count(*)` })
      .from(this.table);

    if (where) {
      query = query.where(where);
    }

    const result = await query;
    return result[0]?.count as number || 0;
  }

  /**
   * Check if entity exists
   */
  async exists(id: string): Promise<boolean> {
    const result = await this.db
      .select({ id: this.table.id })
      .from(this.table)
      .where(eq(this.table.id, id))
      .limit(1);
    
    return result.length > 0;
  }

  /**
   * Batch create
   */
  async createMany(items: Partial<T>[]): Promise<T[]> {
    const now = getCurrentTimestamp();
    const entities = items.map(item => ({
      ...item,
      id: item.id || generateUUID(),
      createdAt: now,
      updatedAt: now,
      version: 1,
      syncState: 'pending',
    })) as any[];

    await this.db.insert(this.table).values(entities);
    
    return entities as T[];
  }

  /**
   * Batch update
   */
  async updateMany(updates: Array<{ id: string; data: Partial<T> }>): Promise<number> {
    let count = 0;
    
    for (const { id, data } of updates) {
      const result = await this.update(id, data);
      if (result) count++;
    }
    
    return count;
  }

  /**
   * Batch delete
   */
  async deleteMany(ids: string[]): Promise<number> {
    const result = await this.db
      .delete(this.table)
      .where(or(...ids.map(id => eq(this.table.id, id))));
    
    return result.changes;
  }

  /**
   * Find entities that need sync
   */
  async findPendingSync(): Promise<T[]> {
    return this.db
      .select()
      .from(this.table)
      .where(eq(this.table.syncState, 'pending')) as Promise<T[]>;
  }

  /**
   * Mark entity as synced
   */
  async markSynced(id: string): Promise<void> {
    await this.db
      .update(this.table)
      .set({
        syncState: 'synced',
        lastSyncAt: getCurrentTimestamp(),
      } as any)
      .where(eq(this.table.id, id));
  }

  /**
   * Mark entity as conflict
   */
  async markConflict(id: string): Promise<void> {
    await this.db
      .update(this.table)
      .set({ syncState: 'conflict' } as any)
      .where(eq(this.table.id, id));
  }
}

// Helper to import sql
import { sql } from 'drizzle-orm';

// Made with Bob
