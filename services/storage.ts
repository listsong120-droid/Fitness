import AsyncStorage from '@react-native-async-storage/async-storage';

export const STORAGE_KEYS = {
  profile: 'pulse.profile.v1',
  favorites: 'pulse.favorites.v1',
  sessions: 'pulse.sessions.v1',
  nutrition: 'pulse.nutrition.v1',
  weights: 'pulse.weights.v1',
  active: 'pulse.active-session.v1',
  pending: 'pulse.pending-summary.v1',
} as const;

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

/** Reads a JSON value, falling back safely when storage is empty or corrupt. */
export async function readJSON<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (raw == null) return fallback;
    return JSON.parse(raw) as T;
  } catch (error) {
    console.warn(`[storage] Could not read ${key}`, error);
    return fallback;
  }
}

export async function writeJSON<T>(key: string, value: T): Promise<boolean> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn(`[storage] Could not write ${key}`, error);
    return false;
  }
}

export async function removeKey(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.warn(`[storage] Could not remove ${key}`, error);
  }
}

/** Wipes everything this app owns, used by the privacy settings action. */
export async function clearAppData(): Promise<void> {
  try {
    await AsyncStorage.multiRemove(Object.values(STORAGE_KEYS));
  } catch (error) {
    console.warn('[storage] Could not clear app data', error);
  }
}
