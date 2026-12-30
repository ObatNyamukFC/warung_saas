/**
 * Sync Engine
 * Core synchronization logic with conflict resolution
 */

import { SyncState, generateUUID, getCurrentTimestamp, type UUID } from '@bip/shared';
import type { SyncQueueRow } from '@bip/db';

export interface SyncConfig {
  batchSize: number;
  maxRetries: number;
  baseDelay: number;
  maxDelay: number;
  backoffMultiplier: number;
}

export interface SyncResult {
  success: boolean;
  synced: number;
  failed: number;
  conflicts: number;
  errors: SyncError[];
}

export interface SyncError {
  id: UUID;
  entityType: string;
  entityId: UUID;
  error: string;
  retryable: boolean;
}

export interface ConflictResolution {
  strategy: 'SERVER_WINS' | 'CLIENT_WINS' | 'MERGE' | 'MANUAL';
  resolvedData?: any;
}

export class SyncEngine {
  private config: SyncConfig;
  private isSyncing: boolean = false;
  private lastSyncTimestamp: number = 0;

  constructor(config: Partial<SyncConfig> = {}) {
    this.config = {
      batchSize: config.batchSize || 50,
      maxRetries: config.maxRetries || 5,
      baseDelay: config.baseDelay || 1000,
      maxDelay: config.maxDelay || 300000,
      backoffMultiplier: config.backoffMultiplier || 2,
    };
  }

  /**
   * Start synchronization process
   */
  async sync(queue: SyncQueueRow[]): Promise<SyncResult> {
    if (this.isSyncing) {
      throw new Error('Sync already in progress');
    }

    this.isSyncing = true;
    const result: SyncResult = {
      success: true,
      synced: 0,
      failed: 0,
      conflicts: 0,
      errors: [],
    };

    try {
      // Process queue in batches
      const batches = this.createBatches(queue, this.config.batchSize);

      for (const batch of batches) {
        const batchResult = await this.processBatch(batch);
        result.synced += batchResult.synced;
        result.failed += batchResult.failed;
        result.conflicts += batchResult.conflicts;
        result.errors.push(...batchResult.errors);
      }

      this.lastSyncTimestamp = getCurrentTimestamp();
      result.success = result.failed === 0;
    } catch (error) {
      result.success = false;
      result.errors.push({
        id: generateUUID(),
        entityType: 'system',
        entityId: generateUUID(),
        error: error instanceof Error ? error.message : 'Unknown error',
        retryable: true,
      });
    } finally {
      this.isSyncing = false;
    }

    return result;
  }

  /**
   * Process a batch of sync items
   */
  private async processBatch(batch: SyncQueueRow[]): Promise<SyncResult> {
    const result: SyncResult = {
      success: true,
      synced: 0,
      failed: 0,
      conflicts: 0,
      errors: [],
    };

    for (const item of batch) {
      try {
        const syncResult = await this.syncItem(item);
        
        if (syncResult.success) {
          result.synced++;
        } else if (syncResult.conflict) {
          result.conflicts++;
        } else {
          result.failed++;
          result.errors.push({
            id: item.id,
            entityType: item.entityType,
            entityId: item.entityId,
            error: syncResult.error || 'Unknown error',
            retryable: syncResult.retryable !== false,
          });
        }
      } catch (error) {
        result.failed++;
        result.errors.push({
          id: item.id,
          entityType: item.entityType,
          entityId: item.entityId,
          error: error instanceof Error ? error.message : 'Unknown error',
          retryable: true,
        });
      }
    }

    return result;
  }

  /**
   * Sync individual item
   */
  private async syncItem(item: SyncQueueRow): Promise<{
    success: boolean;
    conflict?: boolean;
    error?: string;
    retryable?: boolean;
  }> {
    // This would be implemented to call the actual API
    // For now, return a mock result
    return {
      success: true,
      conflict: false,
    };
  }

  /**
   * Resolve conflict between local and server data
   */
  async resolveConflict(
    localData: any,
    serverData: any,
    strategy: ConflictResolution['strategy']
  ): Promise<ConflictResolution> {
    switch (strategy) {
      case 'SERVER_WINS':
        return {
          strategy: 'SERVER_WINS',
          resolvedData: serverData,
        };

      case 'CLIENT_WINS':
        return {
          strategy: 'CLIENT_WINS',
          resolvedData: localData,
        };

      case 'MERGE':
        return {
          strategy: 'MERGE',
          resolvedData: this.mergeData(localData, serverData),
        };

      case 'MANUAL':
        return {
          strategy: 'MANUAL',
          resolvedData: null,
        };

      default:
        throw new Error(`Unknown conflict resolution strategy: ${strategy}`);
    }
  }

  /**
   * Merge local and server data
   */
  private mergeData(localData: any, serverData: any): any {
    // Simple merge strategy: prefer newer timestamps
    const merged = { ...serverData };

    for (const key in localData) {
      if (key === 'updatedAt') {
        // Use the latest timestamp
        merged[key] = Math.max(localData[key], serverData[key] || 0);
      } else if (Array.isArray(localData[key]) && Array.isArray(serverData[key])) {
        // Merge arrays (remove duplicates)
        merged[key] = [...new Set([...localData[key], ...serverData[key]])];
      } else if (localData[key] !== undefined && serverData[key] === undefined) {
        // Use local value if server doesn't have it
        merged[key] = localData[key];
      }
    }

    return merged;
  }

  /**
   * Calculate retry delay with exponential backoff
   */
  calculateRetryDelay(retryCount: number): number {
    const delay = Math.min(
      this.config.baseDelay * Math.pow(this.config.backoffMultiplier, retryCount),
      this.config.maxDelay
    );

    // Add jitter (randomness) to prevent thundering herd
    return delay * (0.5 + Math.random() * 0.5);
  }

  /**
   * Check if item should be retried
   */
  shouldRetry(item: SyncQueueRow): boolean {
    return item.retryCount < this.config.maxRetries;
  }

  /**
   * Create batches from queue
   */
  private createBatches<T>(items: T[], batchSize: number): T[][] {
    const batches: T[][] = [];
    for (let i = 0; i < items.length; i += batchSize) {
      batches.push(items.slice(i, i + batchSize));
    }
    return batches;
  }

  /**
   * Get sync status
   */
  getStatus(): {
    isSyncing: boolean;
    lastSyncTimestamp: number;
  } {
    return {
      isSyncing: this.isSyncing,
      lastSyncTimestamp: this.lastSyncTimestamp,
    };
  }

  /**
   * Get last sync timestamp
   */
  getLastSyncTimestamp(): number {
    return this.lastSyncTimestamp;
  }

  /**
   * Check if currently syncing
   */
  isSyncInProgress(): boolean {
    return this.isSyncing;
  }
}

// Made with Bob
