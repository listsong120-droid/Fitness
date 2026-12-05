import React, { createContext, useCallback, useContext, useMemo, useRef, type ReactNode } from 'react';
import { appearanceThemes } from '@/constants/theme';
import type { ThemeColors } from '@/constants/colors';
import { defaultProfile, type UserProfile } from '@/types/user';
import type { ActiveSession, Workout, WorkoutSession } from '@/types/workout';
import type { FoodEntry } from '@/types/nutrition';
import type { WeightEntry } from '@/types/progress';
import { STORAGE_KEYS, clearAppData } from '@/services/storage';
import { createActiveSession, trimSessionHistory } from '@/services/workoutService';
import { useStoredState } from '@/hooks/useStorage';
import { todayKey } from '@/utils/date';

interface AppContextValue {
  ready: boolean;
  profile: UserProfile;
  favorites: string[];
  sessions: WorkoutSession[];
  nutrition: FoodEntry[];
  weights: WeightEntry[];
  active: ActiveSession | null;
  pending: WorkoutSession | null;
  colors: ThemeColors;
  updateProfile: (patch: Partial<UserProfile>) => void;
  completeOnboarding: (patch: Partial<UserProfile>) => void;
  toggleFavorite: (workoutId: string) => void;
  startWorkout: (workout: Workout) => void;
  patchActive: (patch: Partial<ActiveSession>) => void;
  discardActive: () => void;
  finishWorkout: (session: WorkoutSession) => void;
  savePending: () => void;
  clearPending: () => void;
  addFood: (entry: FoodEntry) => void;
  updateFood: (id: string, patch: Partial<FoodEntry>) => void;
  deleteFood: (id: string) => void;
  logWeight: (weightKg: number) => void;
  resetAllData: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile, profileReady] = useStoredState<UserProfile>(
    STORAGE_KEYS.profile,
    defaultProfile,
  );
  const [favorites, setFavorites, favoritesReady] = useStoredState<string[]>(
    STORAGE_KEYS.favorites,
    [],
  );
  const [sessions, setSessions, sessionsReady] = useStoredState<WorkoutSession[]>(
    STORAGE_KEYS.sessions,
    [],
  );
  const [nutrition, setNutrition, nutritionReady] = useStoredState<FoodEntry[]>(
    STORAGE_KEYS.nutrition,
    [],
  );
  const [weights, setWeights, weightsReady] = useStoredState<WeightEntry[]>(
    STORAGE_KEYS.weights,
    [],
  );
  const [active, setActive, activeReady] = useStoredState<ActiveSession | null>(
    STORAGE_KEYS.active,
    null,
  );
  const [pending, setPending, pendingReady] = useStoredState<WorkoutSession | null>(
    STORAGE_KEYS.pending,
    null,
  );

  const ready =
    profileReady &&
    favoritesReady &&
    sessionsReady &&
    nutritionReady &&
    weightsReady &&
    activeReady &&
    pendingReady;

  const pendingRef = useRef<WorkoutSession | null>(pending);
  pendingRef.current = pending;

  const colors = useMemo(
    () => appearanceThemes[profile.appearance] ?? appearanceThemes.dark,
    [profile.appearance],
  );

  const updateProfile = useCallback(
    (patch: Partial<UserProfile>) => {
      setProfile((current) => ({ ...current, ...patch }));
    },
    [setProfile],
  );

  const completeOnboarding = useCallback(
    (patch: Partial<UserProfile>) => {
      setProfile((current) => ({ ...current, ...patch, onboarded: true }));
    },
    [setProfile],
  );

  const toggleFavorite = useCallback(
    (workoutId: string) => {
      setFavorites((current) =>
        current.includes(workoutId)
          ? current.filter((id) => id !== workoutId)
          : [workoutId, ...current],
      );
    },
    [setFavorites],
  );

  const startWorkout = useCallback(
    (workout: Workout) => {
      setActive(createActiveSession(workout));
    },
    [setActive],
  );

  const patchActive = useCallback(
    (patch: Partial<ActiveSession>) => {
      setActive((current) => (current ? { ...current, ...patch } : current));
    },
    [setActive],
  );

  const discardActive = useCallback(() => {
    setActive(null);
  }, [setActive]);

  const finishWorkout = useCallback(
    (session: WorkoutSession) => {
      setActive(null);
      setPending(session);
    },
    [setActive, setPending],
  );

  const savePending = useCallback(() => {
    const summary = pendingRef.current;
    if (!summary) return;
    setSessions((current) =>
      current.some((session) => session.id === summary.id)
        ? current
        : trimSessionHistory([summary, ...current]),
    );
  }, [setSessions]);

  const clearPending = useCallback(() => {
    setPending(null);
  }, [setPending]);

  const addFood = useCallback(
    (entry: FoodEntry) => {
      setNutrition((current) => [entry, ...current]);
    },
    [setNutrition],
  );

  const updateFood = useCallback(
    (id: string, patch: Partial<FoodEntry>) => {
      setNutrition((current) =>
        current.map((entry) => (entry.id === id ? { ...entry, ...patch } : entry)),
      );
    },
    [setNutrition],
  );

  const deleteFood = useCallback(
    (id: string) => {
      setNutrition((current) => current.filter((entry) => entry.id !== id));
    },
    [setNutrition],
  );

  const logWeight = useCallback(
    (weightKg: number) => {
      const date = todayKey();
      setWeights((current) => {
        const existing = current.find((entry) => entry.date === date);
        if (existing) {
          return current.map((entry) =>
            entry.date === date ? { ...entry, weightKg } : entry,
          );
        }
        return [
          ...current,
          { id: `weight-${Date.now()}`, date, weightKg },
        ].sort((a, b) => a.date.localeCompare(b.date));
      });
    },
    [setWeights],
  );

  const resetAllData = useCallback(async () => {
    await clearAppData();
    setProfile(defaultProfile);
    setFavorites([]);
    setSessions([]);
    setNutrition([]);
    setWeights([]);
    setActive(null);
    setPending(null);
  }, [setActive, setFavorites, setNutrition, setPending, setProfile, setSessions, setWeights]);

  const value = useMemo<AppContextValue>(
    () => ({
      ready,
      profile,
      favorites,
      sessions,
      nutrition,
      weights,
      active,
      pending,
      colors,
      updateProfile,
      completeOnboarding,
      toggleFavorite,
      startWorkout,
      patchActive,
      discardActive,
      finishWorkout,
      savePending,
      clearPending,
      addFood,
      updateFood,
      deleteFood,
      logWeight,
      resetAllData,
    }),
    [
      ready,
      profile,
      favorites,
      sessions,
      nutrition,
      weights,
      active,
      pending,
      colors,
      updateProfile,
      completeOnboarding,
      toggleFavorite,
      startWorkout,
      patchActive,
      discardActive,
      finishWorkout,
      savePending,
      clearPending,
      addFood,
      updateFood,
      deleteFood,
      logWeight,
      resetAllData,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return context;
}

export function useThemeColors(): ThemeColors {
  return useApp().colors;
}
