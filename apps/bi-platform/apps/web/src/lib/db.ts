/**
 * IndexedDB Wrapper for Offline Storage
 * Provides type-safe database operations with automatic sync queue
 */

import { openDB, DBSchema, IDBPDatabase } from 'idb';

// Database schema definition
interface BIPDatabase extends DBSchema {
  users: {
    key: string;
    value: {
      id: string;
      email: string;
      name: string;
      avatar?: string;
      businessName?: string;
      createdAt: number;
      updatedAt: number;
    };
  };
  opportunities: {
    key: string;
    value: {
      id: string;
      title: string;
      description: string;
      type: 'cyclical' | 'evergreen';
      category: string;
      location: {
        latitude: number;
        longitude: number;
        address: string;
      };
      score: number;
      status: 'new' | 'saved' | 'pursuing' | 'completed';
      potentialValue: {
        min: number;
        max: number;
        currency: string;
      };
      riskLevel: 'low' | 'medium' | 'high';
      createdAt: number;
      updatedAt: number;
    };
    indexes: { status: string; createdAt: number; score: number };
  };
  analyses: {
    key: string;
    value: {
      id: string;
      locationId: string;
      type: 'market' | 'competitor' | 'demographic';
      status: 'pending' | 'processing' | 'completed' | 'failed';
      data: any;
      score: number;
      recommendations: string[];
      createdAt: number;
      updatedAt: number;
    };
    indexes: { locationId: string; status: string; createdAt: number };
  };
  strategies: {
    key: string;
    value: {
      id: string;
      opportunityId: string;
      title: string;
      type: 'market-entry' | 'expansion' | 'optimization';
      status: 'draft' | 'active' | 'completed' | 'archived';
      phases: Array<{
        name: string;
        duration: number;
        tasks: Array<{
          id: string;
          title: string;
          status: 'pending' | 'in-progress' | 'completed';
          priority: 'high' | 'medium' | 'low';
        }>;
      }>;
      budget: number;
      timeline: number;
      createdAt: number;
      updatedAt: number;
    };
    indexes: { opportunityId: string; status: string; createdAt: number };
  };
  reports: {
    key: string;
    value: {
      id: string;
      title: string;
      type: 'market-analysis' | 'competitor-analysis' | 'business-performance' | 'financial-summary' | 'customer-insights';
      status: 'generating' | 'completed' | 'failed';
      data: any;
      format: 'pdf' | 'excel' | 'json';
      createdAt: number;
      updatedAt: number;
    };
    indexes: { type: string; status: string; createdAt: number };
  };
  syncQueue: {
    key: string;
    value: {
      id: string;
      entityType: 'user' | 'opportunity' | 'analysis' | 'strategy' | 'report';
      entityId: string;
      operation: 'create' | 'update' | 'delete';
      data: any;
      status: 'pending' | 'syncing' | 'synced' | 'error';
      priority: number;
      retryCount: number;
      createdAt: number;
      updatedAt: number;
    };
    indexes: { status: string; priority: number; createdAt: number };
  };
  cache: {
    key: string;
    value: {
      key: string;
      data: any;
      expiresAt: number;
      createdAt: number;
    };
    indexes: { expiresAt: number };
  };
}

const DB_NAME = 'bip-database';
const DB_VERSION = 1;

let dbInstance: IDBPDatabase<BIPDatabase> | null = null;

/**
 * Initialize database connection
 */
export async function initDB(): Promise<IDBPDatabase<BIPDatabase>> {
  if (dbInstance) return dbInstance;

  dbInstance = await openDB<BIPDatabase>(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // Users store
      if (!db.objectStoreNames.contains('users')) {
        db.createObjectStore('users', { keyPath: 'id' });
      }

      // Opportunities store
      if (!db.objectStoreNames.contains('opportunities')) {
        const opportunitiesStore = db.createObjectStore('opportunities', { keyPath: 'id' });
        opportunitiesStore.createIndex('status', 'status');
        opportunitiesStore.createIndex('createdAt', 'createdAt');
        opportunitiesStore.createIndex('score', 'score');
      }

      // Analyses store
      if (!db.objectStoreNames.contains('analyses')) {
        const analysesStore = db.createObjectStore('analyses', { keyPath: 'id' });
        analysesStore.createIndex('locationId', 'locationId');
        analysesStore.createIndex('status', 'status');
        analysesStore.createIndex('createdAt', 'createdAt');
      }

      // Strategies store
      if (!db.objectStoreNames.contains('strategies')) {
        const strategiesStore = db.createObjectStore('strategies', { keyPath: 'id' });
        strategiesStore.createIndex('opportunityId', 'opportunityId');
        strategiesStore.createIndex('status', 'status');
        strategiesStore.createIndex('createdAt', 'createdAt');
      }

      // Reports store
      if (!db.objectStoreNames.contains('reports')) {
        const reportsStore = db.createObjectStore('reports', { keyPath: 'id' });
        reportsStore.createIndex('type', 'type');
        reportsStore.createIndex('status', 'status');
        reportsStore.createIndex('createdAt', 'createdAt');
      }

      // Sync queue store
      if (!db.objectStoreNames.contains('syncQueue')) {
        const syncQueueStore = db.createObjectStore('syncQueue', { keyPath: 'id' });
        syncQueueStore.createIndex('status', 'status');
        syncQueueStore.createIndex('priority', 'priority');
        syncQueueStore.createIndex('createdAt', 'createdAt');
      }

      // Cache store
      if (!db.objectStoreNames.contains('cache')) {
        const cacheStore = db.createObjectStore('cache', { keyPath: 'key' });
        cacheStore.createIndex('expiresAt', 'expiresAt');
      }
    },
  });

  return dbInstance;
}

/**
 * Get database instance
 */
export async function getDB(): Promise<IDBPDatabase<BIPDatabase>> {
  if (!dbInstance) {
    return initDB();
  }
  return dbInstance;
}

/**
 * Generic CRUD operations
 */
export const db = {
  // Get single item
  async get<T extends keyof BIPDatabase>(
    storeName: T,
    key: string
  ): Promise<BIPDatabase[T]['value'] | undefined> {
    const database = await getDB();
    return database.get(storeName as any, key);
  },

  // Get all items
  async getAll<T extends keyof BIPDatabase>(
    storeName: T
  ): Promise<BIPDatabase[T]['value'][]> {
    const database = await getDB();
    return database.getAll(storeName as any);
  },

  // Get items by index
  async getAllByIndex<T extends keyof BIPDatabase>(
    storeName: T,
    indexName: string,
    query?: IDBKeyRange | string | number
  ): Promise<BIPDatabase[T]['value'][]> {
    const database = await getDB();
    return (database as any).getAllFromIndex(storeName, indexName, query);
  },

  // Add item
  async add<T extends keyof BIPDatabase>(
    storeName: T,
    value: BIPDatabase[T]['value']
  ): Promise<string> {
    const database = await getDB();
    return database.add(storeName as any, value) as Promise<string>;
  },

  // Put (add or update) item
  async put<T extends keyof BIPDatabase>(
    storeName: T,
    value: BIPDatabase[T]['value']
  ): Promise<string> {
    const database = await getDB();
    return database.put(storeName as any, value) as Promise<string>;
  },

  // Delete item
  async delete<T extends keyof BIPDatabase>(
    storeName: T,
    key: string
  ): Promise<void> {
    const database = await getDB();
    return database.delete(storeName as any, key);
  },

  // Clear store
  async clear<T extends keyof BIPDatabase>(storeName: T): Promise<void> {
    const database = await getDB();
    return database.clear(storeName as any);
  },

  // Count items
  async count<T extends keyof BIPDatabase>(storeName: T): Promise<number> {
    const database = await getDB();
    return database.count(storeName as any);
  },
};

/**
 * Cache operations
 */
export const cache = {
  async get<T = any>(key: string): Promise<T | null> {
    const item = await db.get('cache', key);
    if (!item) return null;
    
    // Check if expired
    if (item.expiresAt < Date.now()) {
      await db.delete('cache', key);
      return null;
    }
    
    return item.data as T;
  },

  async set(key: string, data: any, ttl: number = 3600000): Promise<void> {
    await db.put('cache', {
      key,
      data,
      expiresAt: Date.now() + ttl,
      createdAt: Date.now(),
    });
  },

  async delete(key: string): Promise<void> {
    await db.delete('cache', key);
  },

  async clear(): Promise<void> {
    await db.clear('cache');
  },

  async clearExpired(): Promise<void> {
    const database = await getDB();
    const tx = database.transaction('cache', 'readwrite');
    const index = tx.store.index('expiresAt');
    const range = IDBKeyRange.upperBound(Date.now());
    
    let cursor = await index.openCursor(range);
    while (cursor) {
      await cursor.delete();
      cursor = await cursor.continue();
    }
    
    await tx.done;
  },
};

/**
 * Sync queue operations
 */
export const syncQueue = {
  async add(
    entityType: BIPDatabase['syncQueue']['value']['entityType'],
    entityId: string,
    operation: BIPDatabase['syncQueue']['value']['operation'],
    data: any,
    priority: number = 0
  ): Promise<string> {
    const id = `${entityType}-${entityId}-${operation}-${Date.now()}`;
    await db.put('syncQueue', {
      id,
      entityType,
      entityId,
      operation,
      data,
      status: 'pending',
      priority,
      retryCount: 0,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
    return id;
  },

  async getPending(): Promise<BIPDatabase['syncQueue']['value'][]> {
    const items = await db.getAllByIndex('syncQueue', 'status', 'pending');
    return items.sort((a, b) => b.priority - a.priority || a.createdAt - b.createdAt);
  },

  async updateStatus(
    id: string,
    status: BIPDatabase['syncQueue']['value']['status']
  ): Promise<void> {
    const item = await db.get('syncQueue', id);
    if (item) {
      await db.put('syncQueue', {
        ...item,
        status,
        updatedAt: Date.now(),
      });
    }
  },

  async incrementRetry(id: string): Promise<void> {
    const item = await db.get('syncQueue', id);
    if (item) {
      await db.put('syncQueue', {
        ...item,
        retryCount: item.retryCount + 1,
        updatedAt: Date.now(),
      });
    }
  },

  async remove(id: string): Promise<void> {
    await db.delete('syncQueue', id);
  },

  async clear(): Promise<void> {
    await db.clear('syncQueue');
  },

  async count(): Promise<number> {
    return db.count('syncQueue');
  },
};

/**
 * Initialize database on module load
 */
if (typeof window !== 'undefined') {
  initDB().catch(console.error);
  
  // Clear expired cache every hour
  setInterval(() => {
    cache.clearExpired().catch(console.error);
  }, 3600000);
}

// Made with Bob
