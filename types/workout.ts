import type { ImageKey } from '@/constants/images';

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';
export const DIFFICULTIES: Difficulty[] = ['Beginner', 'Intermediate', 'Advanced'];

export type WorkoutCategory = 'Strength' | 'Cardio' | 'HIIT' | 'Mobility' | 'Recovery';
export const WORKOUT_CATEGORIES: WorkoutCategory[] = [
  'Strength',
  'Cardio',
  'HIIT',
  'Mobility',
  'Recovery',
];

export type Equipment =
  | 'Bodyweight'
  | 'Dumbbells'
  | 'Barbell'
  | 'Kettlebell'
  | 'Resistance Band'
  | 'Bench'
  | 'Mat'
  | 'Jump Rope'
  | 'Cardio Machine';

export const EQUIPMENT: Equipment[] = [
  'Bodyweight',
  'Dumbbells',
  'Barbell',
  'Kettlebell',
  'Resistance Band',
  'Bench',
  'Mat',
  'Jump Rope',
  'Cardio Machine',
];

export type DurationBucket = 'any' | 'under20' | '20to40' | 'over40';

export const DURATION_OPTIONS: { value: DurationBucket; label: string }[] = [
  { value: 'any', label: 'Any length' },
  { value: 'under20', label: 'Under 20 min' },
  { value: '20to40', label: '20–40 min' },
  { value: 'over40', label: '40+ min' },
];

export interface Exercise {
  /** Unique per workout instance (`pushup-3`). */
  id: string;
  name: string;
  primaryMuscles: string[];
  equipment: Equipment;
  sets: number;
  reps?: number;
  durationSec?: number;
  restSec: number;
  image: ImageKey;
  cue: string;
}

export interface Workout {
  id: string;
  title: string;
  category: WorkoutCategory;
  difficulty: Difficulty;
  durationMin: number;
  calories: number;
  description: string;
  image: ImageKey;
  muscles: string[];
  equipment: Equipment[];
  exercises: Exercise[];
  isNew?: boolean;
}

export interface WorkoutFilters {
  query: string;
  category: WorkoutCategory | 'All';
  difficulties: Difficulty[];
  duration: DurationBucket;
  equipment: Equipment[];
  favoritesOnly: boolean;
}

export const emptyFilters: WorkoutFilters = {
  query: '',
  category: 'All',
  difficulties: [],
  duration: 'any',
  equipment: [],
  favoritesOnly: false,
};

export interface WorkoutSession {
  id: string;
  workoutId: string;
  workoutTitle: string;
  category: WorkoutCategory;
  difficulty: Difficulty;
  completedAt: string;
  /** Local date key (`YYYY-MM-DD`) used for grouping and streaks. */
  date: string;
  durationSec: number;
  setsCompleted: number;
  totalSets: number;
  exercisesCompleted: number;
  totalExercises: number;
  calories: number;
}

export interface ActiveSession {
  workoutId: string;
  startedAt: number;
  exerciseIndex: number;
  setIndex: number;
  completedSets: number;
  exercisesCompleted: number;
  paused: boolean;
  pausedAt: number | null;
  pausedTotalMs: number;
  restEndsAt: number | null;
  restTotalSec: number;
  /** Countdown for timed sets. */
  setEndsAt: number | null;
  setTotalSec: number;
}

export interface ChartDatum {
  label: string;
  value: number;
  meta?: string;
  highlight?: boolean;
}

export interface PersonalRecord {
  id: string;
  label: string;
  value: string;
  detail: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  unlocked: boolean;
}

export interface WorkoutPlan {
  daysPerWeek: number;
  durationMin: number;
  focus: WorkoutCategory | 'Balanced';
  workoutIds: string[];
  createdAt: string;
}

export interface SessionTotals {
  workouts: number;
  minutes: number;
  calories: number;
  sets: number;
}
