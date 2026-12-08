/**
 * Offline Storage & Network Guard Utility for NutriAndina Android-Lite PWA
 * Ensures player progress, cleared nodes, and pantry stock save deterministically
 * to both localStorage and IndexedDB when offline, and guards network calls.
 */

const IDB_NAME = 'nutriandina_offline_db';
const IDB_VERSION = 1;
const STORE_NAME = 'game_progress_store';

function openOfflineDB(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      resolve(null);
      return;
    }

    try {
      const request = window.indexedDB.open(IDB_NAME, IDB_VERSION);

      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };

      request.onsuccess = () => {
        resolve(request.result);
      };

      request.onerror = () => {
        resolve(null);
      };
    } catch {
      resolve(null);
    }
  });
}

/**
 * Deterministically persists a key-value payload to both localStorage and IndexedDB.
 */
export async function saveOfflineProgress<T>(key: string, payload: T): Promise<void> {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, JSON.stringify(payload));
    }
  } catch {
    // Ignore quota or private browsing errors
  }

  try {
    const db = await openOfflineDB();
    if (!db) return;

    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(
        {
          updatedAt: Date.now(),
          offlineSaved: typeof navigator !== 'undefined' ? !navigator.onLine : false,
          data: payload,
        },
        key
      );
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    });
  } catch {
    // Fallback silently to localStorage
  }
}

/**
 * Loads persisted progress from IndexedDB if localStorage was cleared.
 */
export async function loadOfflineProgressFromIDB<T>(key: string): Promise<T | null> {
  try {
    const db = await openOfflineDB();
    if (!db) return null;

    return await new Promise<T | null>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);

      req.onsuccess = () => {
        db.close();
        const record = req.result as { data?: T } | undefined;
        resolve(record?.data ?? null);
      };
      req.onerror = () => {
        db.close();
        resolve(null);
      };
    });
  } catch {
    return null;
  }
}

/**
 * Guards optional network operations so offline mode never throws unhandled rejections.
 */
export async function guardOfflineNetworkCall<T>(
  operation: () => Promise<T>,
  fallbackValue: T
): Promise<T> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return fallbackValue;
  }
  try {
    return await operation();
  } catch {
    return fallbackValue;
  }
}
