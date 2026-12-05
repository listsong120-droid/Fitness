import type { AppearanceMode } from '@/constants/colors';
import type { ImageKey } from '@/constants/images';
import type { Equipment, WorkoutPlan } from './workout';

export type FitnessGoal = 'Build muscle' | 'Lose weight' | 'Improve endurance' | 'Stay active';
export const FITNESS_GOALS: FitnessGoal[] = [
  'Build muscle',
  'Lose weight',
  'Improve endurance',
  'Stay active',
];

export type FitnessLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export const FITNESS_LEVELS: FitnessLevel[] = ['Beginner', 'Intermediate', 'Advanced'];

export type WeightUnit = 'kg' | 'lb';
export type HeightUnit = 'cm' | 'ft';

export interface UnitPreferences {
  weight: WeightUnit;
  height: HeightUnit;
}

export interface NotificationPreferences {
  workouts: boolean;
  meals: boolean;
  weeklySummary: boolean;
}

export interface UserProfile {
  name: string;
  avatar: ImageKey;
  level: FitnessLevel;
  goal: FitnessGoal;
  weeklyWorkoutGoal: number;
  dailyCalorieTarget: number;
  preferredDurationMin: number;
  equipment: Equipment[];
  units: UnitPreferences;
  notifications: NotificationPreferences;
  appearance: AppearanceMode;
  onboarded: boolean;
  plan: WorkoutPlan | null;
}

export const MIN_WEEKLY_GOAL = 1;
export const MAX_WEEKLY_GOAL = 7;
export const MIN_CALORIE_TARGET = 1200;
export const MAX_CALORIE_TARGET = 4000;
export const DURATION_CHOICES = [15, 20, 30, 45, 60] as const;

export const defaultProfile: UserProfile = {
  name: 'Alex',
  avatar: 'avatarAthlete',
  level: 'Intermediate',
  goal: 'Build muscle',
  weeklyWorkoutGoal: 4,
  dailyCalorieTarget: 2400,
  preferredDurationMin: 45,
  equipment: ['Dumbbells', 'Mat'],
  units: { weight: 'kg', height: 'cm' },
  notifications: { workouts: true, meals: true, weeklySummary: true },
  appearance: 'dark',
  onboarded: false,
  plan: null,
};
