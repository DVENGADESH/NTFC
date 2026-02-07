import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import { type GameState, type Transaction } from '../engine/BehaviorEngine';

interface ChakraDB extends DBSchema {
    transactions: {
        key: string;
        value: Transaction;
        indexes: { 'by-date': number };
    };
    state: {
        key: string;
        value: { id: string, data: GameState };
    };
}

class StorageService {
    private dbPromise: Promise<IDBPDatabase<ChakraDB>>;

    constructor() {
        this.dbPromise = openDB<ChakraDB>('chakra-unified-db', 1, {
            upgrade(db) {
                // Create transactions store
                const txStore = db.createObjectStore('transactions', { keyPath: 'id' });
                txStore.createIndex('by-date', 'timestamp');

                // Create state store (singleton)
                db.createObjectStore('state', { keyPath: 'id' });
            },
        });
    }

    async saveState(state: GameState) {
        const db = await this.dbPromise;
        await db.put('state', { id: 'current', data: state });

        // Also save new transactions individually if needed for query
        // This is a simplification; in a real app, we might just save the snapshot or diff
        if (state.history.length > 0) {
            const tx = db.transaction('transactions', 'readwrite');
            const latestTx = state.history[0]; // Assuming newest is first
            await tx.store.put(latestTx);
            await tx.done;
        }
    }

    async loadState(): Promise<GameState | null> {
        const db = await this.dbPromise;
        const result = await db.get('state', 'current');
        return result ? result.data : null;
    }

    async getAllTransactions() {
        const db = await this.dbPromise;
        return db.getAllFromIndex('transactions', 'by-date');
    }
}

export const storageService = new StorageService();
