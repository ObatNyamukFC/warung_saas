/**
 * Sync Queue Manager
 * Manages pending synchronization operations
 */

import { generateUUID, getCurrentTimestamp, SyncState, type UUID } from '@bip/shared';
import type { SyncQueueRow, NewSyncQueueItem } from '@bip/db';

export interface QueueStats {
  pending: number;
  syncing: number;
  failed: number;
  conflicts: number;
  totalSize: number;
  oldestItem: number;
}

export interface QueueItem {
  id: UUID;
  entityType: string;
  entityId: UUID;
  operation: 'CREATE' | 'UPDATE' | 'DELETE';
  data: any;
  timestamp: number;
  version: number;
  syncState: SyncState;
  retryCount: number;
  userId: UUID;
  deviceId: string;
}

export class QueueManager {
  private queue: Map<UUID, QueueItem> = new Map();
  private processing: Set<UUID> = new Set();

  /**
   * Add item to queue
   */
  async enqueue(item: Omit<QueueItem, 'id' | 'timestamp' | 'syncState' | 'retryCount'>): Promise<UUID> {
    const queueItem: QueueItem = {
      ...item,
      id: generateUUID(),
      timestamp: getCurrentTimestamp(),
      syncState: SyncState.PENDING,
      retryCount: 0,
    };

    this.queue.set(queueItem.id, queueItem);
    return queueItem.id;
  }

  /**
   * Get next batch to sync
   */
  async dequeue(batchSize: number): Promise<QueueItem[]> {
    const items: QueueItem[] = [];
    
    for (const [id, item] of this.queue.entries()) {
      if (
        item.syncState === SyncState.PENDING &&
        !this.processing.has(id) &&
        items.length < batchSize
      ) {
        items.push(item);
        this.processing.add(id);
      }
    }

    return items;
  }

  /**
   * Mark item as synced
   */
  async markSynced(id: UUID): Promise<void> {
    const item = this.queue.get(id);
    if (item) {
      item.syncState = SyncState.SYNCED;
      this.processing.delete(id);
      // Remove from queue after successful sync
      this.queue.delete(id);
    }
  }

  /**
   * Mark item as failed
   */
  async markFailed(id: UUID, error: Error): Promise<void> {
    const item = this.queue.get(id);
    if (item) {
      item.syncState = SyncState.ERROR;
      item.retryCount++;
      this.processing.delete(id);
    }
  }

  /**
   * Mark item as conflict
   */
  async markConflict(id: UUID, conflictData: any): Promise<void> {
    const item = this.queue.get(id);
    if (item) {
      item.syncState = SyncState.CONFLICT;
      this.processing.delete(id);
    }
  }

  /**
   * Retry failed items
   */
  async retryFailed(): Promise<number> {
    let count = 0;
    
    for (const [id, item] of this.queue.entries()) {
      if (item.syncState === SyncState.ERROR) {
        item.syncState = SyncState.PENDING;
        count++;
      }
    }

    return count;
  }

  /**
   * Clear synced items
   */
  async cleanup(): Promise<number> {
    let count = 0;
    
    for (const [id, item] of this.queue.entries()) {
      if (item.syncState === SyncState.SYNCED) {
        this.queue.delete(id);
        count++;
      }
    }

    return count;
  }

  /**
   * Get queue statistics
   */
  async getStats(): Promise<QueueStats> {
    const stats: QueueStats = {
      pending: 0,
      syncing: 0,
      failed: 0,
      conflicts: 0,
      totalSize: this.queue.size,
      oldestItem: 0,
    };

    let oldestTimestamp = Infinity;

    for (const item of this.queue.values()) {
      switch (item.syncState) {
        case SyncState.PENDING:
          stats.pending++;
          break;
        case SyncState.SYNCING:
          stats.syncing++;
          break;
        case SyncState.ERROR:
          stats.failed++;
          break;
        case SyncState.CONFLICT:
          stats.conflicts++;
          break;
      }

      if (item.timestamp < oldestTimestamp) {
        oldestTimestamp = item.timestamp;
      }
    }

    stats.oldestItem = oldestTimestamp === Infinity ? 0 : oldestTimestamp;

    return stats;
  }

  /**
   * Get items by state
   */
  async getByState(state: SyncState): Promise<QueueItem[]> {
    const items: QueueItem[] = [];
    
    for (const item of this.queue.values()) {
      if (item.syncState === state) {
        items.push(item);
      }
    }

    return items;
  }

  /**
   * Get item by ID
   */
  async getById(id: UUID): Promise<QueueItem | undefined> {
    return this.queue.get(id);
  }

  /**
   * Remove item from queue
   */
  async remove(id: UUID): Promise<boolean> {
    this.processing.delete(id);
    return this.queue.delete(id);
  }

  /**
   * Clear all items
   */
  async clear(): Promise<void> {
    this.queue.clear();
    this.processing.clear();
  }

  /**
   * Get all items
   */
  async getAll(): Promise<QueueItem[]> {
    return Array.from(this.queue.values());
  }

  /**
   * Get queue size
   */
  size(): number {
    return this.queue.size;
  }

  /**
   * Check if queue is empty
   */
  isEmpty(): boolean {
    return this.queue.size === 0;
  }

  /**
   * Get items by entity type
   */
  async getByEntityType(entityType: string): Promise<QueueItem[]> {
    const items: QueueItem[] = [];
    
    for (const item of this.queue.values()) {
      if (item.entityType === entityType) {
        items.push(item);
      }
    }

    return items;
  }

  /**
   * Get items by entity ID
   */
  async getByEntityId(entityId: UUID): Promise<QueueItem[]> {
    const items: QueueItem[] = [];
    
    for (const item of this.queue.values()) {
      if (item.entityId === entityId) {
        items.push(item);
      }
    }

    return items;
  }

  /**
   * Priority sort queue items
   */
  async getPrioritized(): Promise<QueueItem[]> {
    const items = Array.from(this.queue.values());
    
    // Sort by: 1) Operation (CREATE > UPDATE > DELETE), 2) Timestamp (oldest first)
    return items.sort((a, b) => {
      const opPriority = { CREATE: 3, UPDATE: 2, DELETE: 1 };
      const aPriority = opPriority[a.operation];
      const bPriority = opPriority[b.operation];
      
      if (aPriority !== bPriority) {
        return bPriority - aPriority;
      }
      
      return a.timestamp - b.timestamp;
    });
  }
}

// Made with Bob
