import { workouts } from '@/data/workouts';
import type {
  ActiveSession,
  Exercise,
  Workout,
  WorkoutFilters,
  WorkoutSession,
} from '@/types/workout';
import { todayKey } from '@/utils/date';
import { totalSets } from '@/utils/metrics';

export function searchWorkouts(
  filters: WorkoutFilters,
  favorites: string[],
  list: Workout[] = workouts,
): Workout[] {
  const query = filters.query.trim().toLowerCase();
  return list.filter((workout) => {
    if (filters.favoritesOnly && !favorites.includes(workout.id)) return false;
    if (filters.category !== 'All' && workout.category !== filters.category) return false;
    if (filters.difficulties.length > 0 && !filters.difficulties.includes(workout.difficulty)) {
      return false;
    }
    if (filters.duration === 'under20' && workout.durationMin >= 20) return false;
    if (
      filters.duration === '20to40' &&
      (workout.durationMin < 20 || workout.durationMin > 40)
    ) {
      return false;
    }
    if (filters.duration === 'over40' && workout.durationMin <= 40) return false;
    if (
      filters.equipment.length > 0 &&
      !filters.equipment.some((equipment) => workout.equipment.includes(equipment))
    ) {
      return false;
    }
    if (query.length > 0) {
      const haystack = [workout.title, workout.category, ...workout.muscles, ...workout.equipment]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
}

export function countActiveFilters(filters: WorkoutFilters): number {
  let count = 0;
  if (filters.category !== 'All') count += 1;
  count += filters.difficulties.length;
  if (filters.duration !== 'any') count += 1;
  count += filters.equipment.length;
  if (filters.favoritesOnly) count += 1;
  return count;
}

export function prescriptionLabel(exercise: Exercise): string {
  if (exercise.durationSec) return `${exercise.sets} × ${exercise.durationSec}s`;
  return `${exercise.sets} × ${exercise.reps ?? 10}`;
}

export function exerciseCue(exercise: Exercise): string {
  return exercise.durationSec
    ? `${exercise.sets} sets · ${exercise.durationSec}s hold · ${exercise.restSec}s rest`
    : `${exercise.sets} sets · ${exercise.reps ?? 10} reps · ${exercise.restSec}s rest`;
}

export function workoutSetCount(workout: Workout): number {
  return totalSets(workout);
}

export function equipmentLabel(workout: Workout): string {
  if (workout.equipment.length === 0) return 'No equipment';
  if (workout.equipment.length === 1) return workout.equipment[0];
  return `${workout.equipment[0]} +${workout.equipment.length - 1}`;
}

export function createActiveSession(workout: Workout, now: number = Date.now()): ActiveSession {
  return {
    workoutId: workout.id,
    startedAt: now,
    exerciseIndex: 0,
    setIndex: 0,
    completedSets: 0,
    exercisesCompleted: 0,
    paused: false,
    pausedAt: null,
    pausedTotalMs: 0,
    restEndsAt: null,
    restTotalSec: 0,
    setEndsAt: null,
    setTotalSec: workout.exercises[0]?.durationSec ?? 0,
  };
}

export function createSession(
  workout: Workout,
  active: ActiveSession,
  durationSec: number,
  now: number = Date.now(),
): WorkoutSession {
  const ratio = active.completedSets / Math.max(1, workoutSetCount(workout));
  return {
    id: `${workout.id}-${now}`,
    workoutId: workout.id,
    workoutTitle: workout.title,
    category: workout.category,
    difficulty: workout.difficulty,
    completedAt: new Date(now).toISOString(),
    date: todayKey(),
    durationSec: Math.max(60, Math.round(durationSec)),
    setsCompleted: active.completedSets,
    totalSets: workoutSetCount(workout),
    exercisesCompleted: Math.min(workout.exercises.length, active.exercisesCompleted),
    totalExercises: workout.exercises.length,
    calories: Math.max(1, Math.round(workout.calories * Math.max(ratio, 0.12))),
  };
}

export function nextExercise(workout: Workout, active: ActiveSession): Exercise | undefined {
  const current = workout.exercises[active.exerciseIndex];
  const isLastSet = current ? active.setIndex + 1 >= current.sets : true;
  const index = isLastSet ? active.exerciseIndex + 1 : active.exerciseIndex;
  return workout.exercises[index];
}

export function currentExercise(workout: Workout, active: ActiveSession): Exercise {
  return workout.exercises[Math.min(active.exerciseIndex, workout.exercises.length - 1)];
}

export const SESSION_HISTORY_LIMIT = 200;

export function trimSessionHistory(sessions: WorkoutSession[]): WorkoutSession[] {
  return sessions.slice(0, SESSION_HISTORY_LIMIT);
}
