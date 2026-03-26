import { useState, useEffect, useCallback } from 'react';

// Simple event emitter for same-window syncing
const storageEvents = new EventTarget();

export function useStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setValue = useCallback((value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
      
      // Notify other instances in the same window
      storageEvents.dispatchEvent(new CustomEvent('sync', { detail: { key, value: valueToStore } }));
    } catch (error) {
      console.error(error);
    }
  }, [key, storedValue]);

  useEffect(() => {
    const handleSync = (e: any) => {
      if (e.detail.key === key) {
        setStoredValue(e.detail.value);
      }
    };

    const handleStorage = (e: StorageEvent) => {
      if (e.key === key && e.newValue) {
        setStoredValue(JSON.parse(e.newValue));
      }
    };

    storageEvents.addEventListener('sync', handleSync);
    window.addEventListener('storage', handleStorage);

    return () => {
      storageEvents.removeEventListener('sync', handleSync);
      window.removeEventListener('storage', handleStorage);
    };
  }, [key]);

  return [storedValue, setValue] as const;
}
