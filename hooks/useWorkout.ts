import { useCallback, useEffect, useMemo } from 'react';
import * as Haptics from 'expo-haptics';
import { useApp } from '@/providers/AppProvider';
import { getWorkout } from '@/data/workouts';
import {
  completionRatio,
  elapsedSeconds,
  totalSets as totalSetCount,
} from '@/utils/metrics';
import { createSession, currentExercise, nextExercise } from '@/services/workoutService';
import { useNow } from './useNow';
import type { ActiveSession, WorkoutSession } from '@/types/workout';

function haptic(kind: 'set' | 'rest' | 'warning' = 'set') {
  const run =
    kind === 'warning'
      ? Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning)
      : Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  void run.catch(() => undefined);
}

/**
 * Reads and drives the persisted active session. Because the session lives in
 * the app provider (and AsyncStorage) it survives navigation and app restarts.
 */
export function useActiveWorkout() {
  const { active, patchActive, finishWorkout, discardActive } = useApp();
  const workout = active ? getWorkout(active.workoutId) : undefined;
  const now = useNow(active && !active.paused ? 1000 : 0);

  const exercise = active && workout ? currentExercise(workout, active) : undefined;
  const upcoming = active && workout ? nextExercise(workout, active) : undefined;

  const completeSet = useCallback((): boolean => {
    if (!active || !workout) return false;
    const current = currentExercise(workout, active);
    const nextSetIndex = active.setIndex + 1;
    const finishedExercise = nextSetIndex >= current.sets;
    const finishedWorkout =
      finishedExercise && active.exerciseIndex + 1 >= workout.exercises.length;

    const completedSets = active.completedSets + 1;
    haptic('set');

    if (finishedWorkout) {
      // Persist the final set before handing the summary to the completion screen.
      const finalActive: ActiveSession = {
        ...active,
        completedSets,
        exercisesCompleted: workout.exercises.length,
        setIndex: current.sets - 1,
        setEndsAt: null,
        restEndsAt: null,
      };
      finishWorkout(createSession(workout, finalActive, elapsedSeconds(finalActive)));
      return true;
    }

    if (finishedExercise) {
      const next = workout.exercises[active.exerciseIndex + 1];
      patchActive({
        completedSets,
        exercisesCompleted: active.exercisesCompleted + 1,
        exerciseIndex: active.exerciseIndex + 1,
        setIndex: 0,
        setEndsAt: null,
        setTotalSec: next.durationSec ?? 0,
        restEndsAt: null,
      });
      return false;
    }

    patchActive({ completedSets, setIndex: nextSetIndex, setEndsAt: null });
    return false;
  }, [active, finishWorkout, patchActive, workout]);

  const startRest = useCallback(() => {
    if (!active || !exercise || exercise.restSec <= 0) return;
    haptic('rest');
    patchActive({
      restEndsAt: Date.now() + exercise.restSec * 1000,
      restTotalSec: exercise.restSec,
    });
  }, [active, exercise, patchActive]);

  const skipRest = useCallback(() => {
    patchActive({ restEndsAt: null });
  }, [patchActive]);

  const extendRest = useCallback(
    (seconds: number) => {
      if (!active?.restEndsAt) return;
      const base = Math.max(active.restEndsAt, Date.now());
      patchActive({ restEndsAt: base + seconds * 1000, restTotalSec: active.restTotalSec + seconds });
    },
    [active, patchActive],
  );

  const startTimedSet = useCallback(() => {
    if (!active || !exercise?.durationSec) return;
    patchActive({
      setEndsAt: Date.now() + exercise.durationSec * 1000,
      setTotalSec: exercise.durationSec,
    });
    haptic('rest');
  }, [active, exercise, patchActive]);

  /** Returns true when there is no next exercise (caller can finish the workout). */
  const skipExercise = useCallback((): boolean => {
    if (!active || !workout) return false;
    const isLast = active.exerciseIndex + 1 >= workout.exercises.length;
    if (isLast) return true;
    const next = workout.exercises[active.exerciseIndex + 1];
    patchActive({
      exerciseIndex: active.exerciseIndex + 1,
      setIndex: 0,
      setEndsAt: null,
      setTotalSec: next.durationSec ?? 0,
      restEndsAt: null,
    });
    return false;
  }, [active, patchActive, workout]);

  const previousExercise = useCallback(() => {
    if (!active || active.exerciseIndex === 0) return;
    const previous = workout?.exercises[active.exerciseIndex - 1];
    patchActive({
      exerciseIndex: active.exerciseIndex - 1,
      setIndex: 0,
      setEndsAt: null,
      setTotalSec: previous?.durationSec ?? 0,
      restEndsAt: null,
    });
  }, [active, patchActive, workout]);

  const togglePause = useCallback(() => {
    if (!active) return;
    if (active.paused) {
      const pausedFor = active.pausedAt ? Date.now() - active.pausedAt : 0;
      patchActive({
        paused: false,
        pausedAt: null,
        pausedTotalMs: active.pausedTotalMs + pausedFor,
      });
    } else {
      patchActive({ paused: true, pausedAt: Date.now() });
    }
  }, [active, patchActive]);

  const finish = useCallback((): WorkoutSession | null => {
    if (!active || !workout) return null;
    const session = createSession(workout, active, elapsedSeconds(active));
    finishWorkout(session);
    return session;
  }, [active, finishWorkout, workout]);

  useEffect(() => {
    if (!active?.restEndsAt || active.paused) return;
    if (now >= active.restEndsAt) {
      patchActive({ restEndsAt: null });
      haptic('warning');
    }
  }, [active?.paused, active?.restEndsAt, now, patchActive]);

  useEffect(() => {
    if (!active?.setEndsAt || active.paused) return;
    if (now >= active.setEndsAt) {
      completeSet();
    }
  }, [active?.paused, active?.setEndsAt, completeSet, now]);

  const elapsed = active ? elapsedSeconds(active, now) : 0;
  const restRemaining = active?.restEndsAt
    ? Math.max(0, Math.ceil((active.restEndsAt - now) / 1000))
    : 0;
  const setRemaining = active?.setEndsAt ? Math.max(0, Math.ceil((active.setEndsAt - now) / 1000)) : 0;

  const derived = useMemo(() => {
    if (!active || !workout) {
      return {
        completion: 0,
        percent: 0,
        totalSets: 0,
        isLastExercise: false,
        hasNextExercise: false,
      };
    }
    return {
      completion: completionRatio(active, workout),
      percent: Math.round(completionRatio(active, workout) * 100),
      totalSets: totalSetCount(workout),
      isLastExercise: active.exerciseIndex >= workout.exercises.length - 1,
      hasNextExercise: Boolean(upcoming),
    };
  }, [active, upcoming, workout]);

  return {
    active,
    workout,
    exercise,
    upcoming,
    elapsed,
    restRemaining,
    setRemaining,
    isResting: Boolean(active?.restEndsAt),
    isTiming: Boolean(active?.setEndsAt),
    isPaused: Boolean(active?.paused),
    ...derived,
    completeSet,
    startRest,
    skipRest,
    extendRest,
    startTimedSet,
    skipExercise,
    previousExercise,
    togglePause,
    finish,
    discardActive,
  };
}
