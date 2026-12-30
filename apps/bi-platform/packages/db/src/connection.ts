/**
 * Database Connection Management
 * Handles SQLite connection with connection pooling
 */

import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import * as schema from './schema';
import type { BetterSQLite3Database } from 'drizzle-orm/better-sqlite3';

export interface DatabaseConfig {
  filename: string;
  readonly?: boolean;
  fileMustExist?: boolean;
  timeout?: number;
  verbose?: boolean;
}

export class DatabaseConnection {
  private static instance: DatabaseConnection;
  private sqlite: Database.Database;
  private db: BetterSQLite3Database<typeof schema>;
  private config: DatabaseConfig;

  private constructor(config: DatabaseConfig) {
    this.config = config;
    this.sqlite = new Database(config.filename, {
      readonly: config.readonly,
      fileMustExist: config.fileMustExist,
      timeout: config.timeout || 5000,
      verbose: config.verbose ? console.log : undefined,
    });

    // Enable WAL mode for better concurrency
    this.sqlite.pragma('journal_mode = WAL');
    
    // Enable foreign keys
    this.sqlite.pragma('foreign_keys = ON');
    
    // Set busy timeout
    this.sqlite.pragma('busy_timeout = 5000');

    // Initialize Drizzle ORM
    this.db = drizzle(this.sqlite, { schema });
  }

  /**
   * Get singleton instance
   */
  public static getInstance(config?: DatabaseConfig): DatabaseConnection {
    if (!DatabaseConnection.instance) {
      if (!config) {
        throw new Error('Database config required for first initialization');
      }
      DatabaseConnection.instance = new DatabaseConnection(config);
    }
    return DatabaseConnection.instance;
  }

  /**
   * Get Drizzle database instance
   */
  public getDb(): BetterSQLite3Database<typeof schema> {
    return this.db;
  }

  /**
   * Get raw SQLite instance
   */
  public getSqlite(): Database.Database {
    return this.sqlite;
  }

  /**
   * Execute a transaction
   */
  public transaction<T>(fn: (tx: BetterSQLite3Database<typeof schema>) => T): T {
    return this.sqlite.transaction(() => fn(this.db))();
  }

  /**
   * Close database connection
   */
  public close(): void {
    this.sqlite.close();
    DatabaseConnection.instance = null as any;
  }

  /**
   * Check if database is open
   */
  public isOpen(): boolean {
    return this.sqlite.open;
  }

  /**
   * Backup database to file
   */
  public backup(destinationFile: string): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        this.sqlite.backup(destinationFile);
        resolve();
      } catch (error) {
        reject(error);
      }
    });
  }

  /**
   * Optimize database (VACUUM)
   */
  public optimize(): void {
    this.sqlite.exec('VACUUM');
  }

  /**
   * Get database statistics
   */
  public getStats(): {
    size: number;
    pageCount: number;
    pageSize: number;
    walSize: number;
  } {
    const pageCount = this.sqlite.pragma('page_count', { simple: true }) as number;
    const pageSize = this.sqlite.pragma('page_size', { simple: true }) as number;
    const walSize = this.sqlite.pragma('wal_checkpoint(PASSIVE)', { simple: true }) as number;

    return {
      size: pageCount * pageSize,
      pageCount,
      pageSize,
      walSize,
    };
  }
}

/**
 * Initialize database connection
 */
export function initDatabase(config: DatabaseConfig): DatabaseConnection {
  return DatabaseConnection.getInstance(config);
}

/**
 * Get database instance
 */
export function getDatabase(): BetterSQLite3Database<typeof schema> {
  return DatabaseConnection.getInstance().getDb();
}

/**
 * Close database connection
 */
export function closeDatabase(): void {
  DatabaseConnection.getInstance().close();
}

// Made with Bob
