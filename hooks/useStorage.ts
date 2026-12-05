import { useCallback, useEffect, useRef, useState } from 'react';
import { readJSON, writeJSON } from '@/services/storage';

/**
 * Persisted state with async hydration. Writes are debounced and skipped until
 * the stored value has been loaded, so defaults never overwrite saved data.
 */
export function useStoredState<T>(key: string, initialValue: T) {
  const initialRef = useRef(initialValue);
  const [value, setValue] = useState<T>(initialValue);
  const [hydrated, setHydrated] = useState(false);
  const hydratedRef = useRef(false);

  useEffect(() => {
    let active = true;
    void readJSON<T>(key, initialRef.current).then((stored) => {
      if (!active) return;
      setValue(stored);
      hydratedRef.current = true;
      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, [key]);

  useEffect(() => {
    if (!hydratedRef.current || !hydrated) return undefined;
    const timeout = setTimeout(() => {
      void writeJSON(key, value);
    }, 100);
    return () => clearTimeout(timeout);
  }, [key, value, hydrated]);

  const reset = useCallback(() => {
    setValue(initialRef.current);
  }, []);

  return [value, setValue, hydrated, reset] as const;
}
