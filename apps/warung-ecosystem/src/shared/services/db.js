import { openDB } from 'idb';

const DB_NAME = 'warung-ecosystem';
const DB_VERSION = 1;

let dbPromise = null;

export function getDB() {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        // Market stores
        if (!db.objectStoreNames.contains('market_products')) {
          const ps = db.createObjectStore('market_products', { keyPath: 'id' });
          ps.createIndex('category', 'category');
          ps.createIndex('updatedAt', 'updatedAt');
        }
        if (!db.objectStoreNames.contains('market_alerts')) {
          db.createObjectStore('market_alerts', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('market_competitors')) {
          db.createObjectStore('market_competitors', { keyPath: 'id' });
        }

        // Logistik stores
        if (!db.objectStoreNames.contains('logistik_orders')) {
          const os = db.createObjectStore('logistik_orders', { keyPath: 'id' });
          os.createIndex('status', 'status');
          os.createIndex('createdAt', 'createdAt');
        }
        if (!db.objectStoreNames.contains('logistik_inventory')) {
          db.createObjectStore('logistik_inventory', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('logistik_vehicles')) {
          db.createObjectStore('logistik_vehicles', { keyPath: 'id' });
        }

        // AI chat history
        if (!db.objectStoreNames.contains('ai_conversations')) {
          const cs = db.createObjectStore('ai_conversations', { keyPath: 'id', autoIncrement: true });
          cs.createIndex('module', 'module');
          cs.createIndex('createdAt', 'createdAt');
        }

        // Sync queue for offline mutations
        if (!db.objectStoreNames.contains('sync_queue')) {
          const sq = db.createObjectStore('sync_queue', { keyPath: 'id', autoIncrement: true });
          sq.createIndex('status', 'status');
        }
      },
    });
  }
  return dbPromise;
}

// ── Generic CRUD helpers ──────────────────────────────────

export async function dbGetAll(store) {
  const db = await getDB();
  return db.getAll(store);
}

export async function dbGet(store, key) {
  const db = await getDB();
  return db.get(store, key);
}

export async function dbPut(store, value) {
  const db = await getDB();
  return db.put(store, { ...value, updatedAt: new Date().toISOString() });
}

export async function dbPutMany(store, items) {
  const db = await getDB();
  const tx = db.transaction(store, 'readwrite');
  const now = new Date().toISOString();
  await Promise.all(items.map(item => tx.store.put({ ...item, updatedAt: now })));
  await tx.done;
}

export async function dbDelete(store, key) {
  const db = await getDB();
  return db.delete(store, key);
}

export async function dbCount(store) {
  const db = await getDB();
  return db.count(store);
}

// ── Sync Queue ────────────────────────────────────────────

export async function enqueueMutation(payload) {
  const db = await getDB();
  return db.add('sync_queue', {
    ...payload,
    status: 'pending',
    createdAt: new Date().toISOString(),
  });
}

export async function getPendingMutations() {
  const db = await getDB();
  return db.getAllFromIndex('sync_queue', 'status', 'pending');
}

export async function markMutationSynced(id) {
  const db = await getDB();
  const item = await db.get('sync_queue', id);
  if (item) await db.put('sync_queue', { ...item, status: 'synced' });
}

// ── AI Conversations ──────────────────────────────────────

export async function saveMessage(module, role, content) {
  const db = await getDB();
  return db.add('ai_conversations', {
    module,
    role,
    content,
    createdAt: new Date().toISOString(),
  });
}

export async function getConversationHistory(module, limit = 20) {
  const db = await getDB();
  const all = await db.getAllFromIndex('ai_conversations', 'module', module);
  return all.slice(-limit);
}

export async function clearConversation(module) {
  const db = await getDB();
  const all = await db.getAllFromIndex('ai_conversations', 'module', module);
  const tx = db.transaction('ai_conversations', 'readwrite');
  await Promise.all(all.map(m => tx.store.delete(m.id)));
  await tx.done;
}
