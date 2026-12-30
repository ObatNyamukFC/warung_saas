import { useState, useEffect, useCallback } from 'react';
import { dbGetAll, dbPutMany, dbPut, dbDelete, dbCount, enqueueMutation } from '../services/db';

/**
 * useIndexedDB — sync mock data → IDB on first load,
 * then serve from IDB for all subsequent reads.
 *
 * @param {string} store      - IDB object store name
 * @param {Array}  seedData   - initial data to seed if store is empty
 * @param {string} apiPath    - optional backend path for sync
 */
export default function useIndexedDB(store, seedData = [], apiPath = null) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [synced, setSynced] = useState(false);

  // Load from IDB (seed if empty)
  useEffect(() => {
    async function init() {
      setLoading(true);
      try {
        const count = await dbCount(store);
        if (count === 0 && seedData.length > 0) {
          await dbPutMany(store, seedData);
        }
        const rows = await dbGetAll(store);
        setData(rows);
      } catch (err) {
        console.error(`[IDB] Failed to load ${store}:`, err);
        setData(seedData); // fallback to mock
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [store]);

  // Try to sync with backend if online
  useEffect(() => {
    if (!apiPath || !navigator.onLine || synced) return;
    async function syncFromBackend() {
      try {
        const res = await fetch(`http://localhost:3001${apiPath}`, { signal: AbortSignal.timeout(3000) });
        if (!res.ok) return;
        const fresh = await res.json();
        if (Array.isArray(fresh) && fresh.length > 0) {
          await dbPutMany(store, fresh);
          setData(fresh);
          setSynced(true);
        }
      } catch {
        // offline or backend down — silent fail, use IDB data
      }
    }
    syncFromBackend();
  }, [apiPath, store, synced]);

  // Mutate a single item (put to IDB + enqueue for backend sync)
  const upsert = useCallback(async (item) => {
    await dbPut(store, item);
    if (apiPath) {
      await enqueueMutation({ store, method: 'PUT', path: apiPath, data: item });
    }
    const rows = await dbGetAll(store);
    setData(rows);
  }, [store, apiPath]);

  // Delete item
  const remove = useCallback(async (key) => {
    await dbDelete(store, key);
    if (apiPath) {
      await enqueueMutation({ store, method: 'DELETE', path: `${apiPath}/${key}`, data: null });
    }
    const rows = await dbGetAll(store);
    setData(rows);
  }, [store, apiPath]);

  return { data, loading, upsert, remove };
}
