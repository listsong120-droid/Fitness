import type {
  Achievement,
  ActiveSession,
  ChartDatum,
  PersonalRecord,
  SessionTotals,
  Workout,
  WorkoutSession,
} from '@/types/workout';
import type { WeightEntry } from '@/types/progress';
import { DAY_MS, addDays, formatShortDate, lastNDays, startOfDay, startOfWeek, toDateKey } from './date';

export function sessionsOnDate(sessions: WorkoutSession[], dateKey: string): WorkoutSession[] {
  return sessions.filter((session) => session.date === dateKey);
}

export function sessionsInLastDays(sessions: WorkoutSession[], days: number): WorkoutSession[] {
  const start = startOfDay(addDays(new Date(), -(days - 1))).getTime();
  return sessions.filter((session) => new Date(session.completedAt).getTime() >= start);
}

export function sessionsThisWeek(sessions: WorkoutSession[]): WorkoutSession[] {
  const start = startOfWeek().getTime();
  return sessions.filter((session) => new Date(session.completedAt).getTime() >= start);
}

export function computeTotals(sessions: WorkoutSession[]): SessionTotals {
  return sessions.reduce<SessionTotals>(
    (totals, session) => ({
      workouts: totals.workouts + 1,
      minutes: totals.minutes + session.durationSec / 60,
      calories: totals.calories + session.calories,
      sets: totals.sets + session.setsCompleted,
    }),
    { workouts: 0, minutes: 0, calories: 0, sets: 0 },
  );
}

/** Consecutive days with at least one saved session, ending today or yesterday. */
export function calculateStreak(sessions: WorkoutSession[], reference: Date = new Date()): number {
  if (sessions.length === 0) return 0;
  const keys = new Set(sessions.map((session) => session.date));
  let cursor = startOfDay(reference);
  if (!keys.has(toDateKey(cursor))) {
    cursor = addDays(cursor, -1);
    if (!keys.has(toDateKey(cursor))) return 0;
  }
  let streak = 0;
  while (keys.has(toDateKey(cursor))) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

export function longestStreak(sessions: WorkoutSession[]): number {
  if (sessions.length === 0) return 0;
  const days = Array.from(new Set(sessions.map((session) => session.date))).sort();
  let best = 1;
  let current = 1;
  for (let i = 1; i < days.length; i += 1) {
    const previous = new Date(`${days[i - 1]}T00:00:00`).getTime();
    const value = new Date(`${days[i]}T00:00:00`).getTime();
    if (Math.round((value - previous) / DAY_MS) === 1) {
      current += 1;
    } else {
      current = 1;
    }
    best = Math.max(best, current);
  }
  return best;
}

export function buildWeeklyActivity(sessions: WorkoutSession[]): ChartDatum[] {
  const days = lastNDays(7);
  return days.map((day) => {
    const key = toDateKey(day);
    const daySessions = sessionsOnDate(sessions, key);
    const minutes = daySessions.reduce((sum, session) => sum + session.durationSec / 60, 0);
    return {
      label: ['S', 'M', 'T', 'W', 'T', 'F', 'S'][day.getDay()],
      value: Math.round(minutes),
      meta: `${daySessions.length} ${daySessions.length === 1 ? 'workout' : 'workouts'}`,
      highlight: key === toDateKey(new Date()),
    };
  });
}

/**
 * Aggregates minutes into readable buckets: daily for a week, ten-day blocks for
 * 30 days and ten-day blocks for 90 days, so the axis never crowds.
 */
export function buildRangeSeries(sessions: WorkoutSession[], days: number): ChartDatum[] {
  const bucketCount = days <= 7 ? 7 : days <= 30 ? 6 : 9;
  const bucketSize = Math.round(days / bucketCount);
  const start = startOfDay(addDays(new Date(), -(bucketCount * bucketSize - 1)));
  const series: ChartDatum[] = [];

  for (let i = 0; i < bucketCount; i += 1) {
    const bucketStart = addDays(start, i * bucketSize);
    const bucketEnd = addDays(bucketStart, bucketSize);
    const from = bucketStart.getTime();
    const to = bucketEnd.getTime();
    const bucket = sessions.filter((session) => {
      const time = new Date(session.completedAt).getTime();
      return time >= from && time < to;
    });
    const totals = computeTotals(bucket);
    series.push({
      label: formatShortDate(bucketStart),
      value: Math.round(totals.minutes),
      meta: `${totals.workouts} ${totals.workouts === 1 ? 'session' : 'sessions'} · ${Math.round(totals.calories)} kcal`,
      highlight: toDateKey(new Date()) >= toDateKey(bucketStart) && toDateKey(new Date()) < toDateKey(bucketEnd),
    });
  }

  return series;
}

export function buildCalorieSeries(sessions: WorkoutSession[], days: number): ChartDatum[] {
  const bucketCount = days <= 7 ? 7 : days <= 30 ? 6 : 9;
  const bucketSize = Math.round(days / bucketCount);
  const start = startOfDay(addDays(new Date(), -(bucketCount * bucketSize - 1)));
  const series: ChartDatum[] = [];

  for (let i = 0; i < bucketCount; i += 1) {
    const bucketStart = addDays(start, i * bucketSize);
    const from = bucketStart.getTime();
    const to = addDays(bucketStart, bucketSize).getTime();
    const calories = sessions
      .filter((session) => {
        const time = new Date(session.completedAt).getTime();
        return time >= from && time < to;
      })
      .reduce((sum, session) => sum + session.calories, 0);
    series.push({
      label: formatShortDate(bucketStart),
      value: Math.round(calories),
      meta: `${Math.round(calories)} kcal burned`,
    });
  }

  return series;
}

export function buildMonthlyDuration(sessions: WorkoutSession[]): ChartDatum[] {
  return buildRangeSeries(sessions, 90);
}

export function buildWeightSeries(weights: WeightEntry[], days: number, toDisplay: (kg: number) => number): ChartDatum[] {
  const start = startOfDay(addDays(new Date(), -(days - 1))).getTime();
  return weights
    .filter((entry) => new Date(`${entry.date}T00:00:00`).getTime() >= start)
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((entry) => ({
      label: formatShortDate(new Date(`${entry.date}T00:00:00`)),
      value: Math.round(toDisplay(entry.weightKg) * 10) / 10,
      meta: `${Math.round(toDisplay(entry.weightKg) * 10) / 10}`,
    }));
}

export function computePersonalRecords(sessions: WorkoutSession[]): PersonalRecord[] {
  if (sessions.length === 0) return [];
  const longest = sessions.reduce((best, session) => (session.durationSec > best.durationSec ? session : best));
  const mostSets = sessions.reduce((best, session) => (session.setsCompleted > best.setsCompleted ? session : best));
  const mostCalories = sessions.reduce((best, session) => (session.calories > best.calories ? session : best));
  return [
    {
      id: 'longest',
      label: 'Longest session',
      value: `${Math.round(longest.durationSec / 60)} min`,
      detail: longest.workoutTitle,
    },
    {
      id: 'sets',
      label: 'Most sets',
      value: `${mostSets.setsCompleted} sets`,
      detail: mostSets.workoutTitle,
    },
    {
      id: 'calories',
      label: 'Biggest burn',
      value: `${Math.round(mostCalories.calories)} kcal`,
      detail: mostCalories.workoutTitle,
    },
    {
      id: 'streak',
      label: 'Best streak',
      value: `${longestStreak(sessions)} days`,
      detail: 'Consecutive training days',
    },
  ];
}

export function computeAchievements(sessions: WorkoutSession[], streak: number): Achievement[] {
  const total = sessions.length;
  const best = longestStreak(sessions);
  const longestSessionMin = sessions.reduce(
    (max, session) => Math.max(max, session.durationSec / 60),
    0,
  );
  return [
    {
      id: 'first',
      title: 'First workout',
      description: 'Complete your first session',
      progress: Math.min(total, 1),
      target: 1,
      unlocked: total >= 1,
    },
    {
      id: 'streak',
      title: 'Seven-day streak',
      description: 'Train 7 days in a row',
      progress: Math.max(best, streak),
      target: 7,
      unlocked: Math.max(best, streak) >= 7,
    },
    {
      id: 'ten',
      title: 'Ten workouts',
      description: 'Complete 10 sessions',
      progress: Math.min(total, 10),
      target: 10,
      unlocked: total >= 10,
    },
    {
      id: 'best',
      title: 'Personal best',
      description: 'Finish a session of 30+ minutes',
      progress: Math.min(longestSessionMin, 30),
      target: 30,
      unlocked: longestSessionMin >= 30,
    },
  ];
}

export function dailyActivityFor(sessions: WorkoutSession[], dateKey: string): {
  minutes: number;
  calories: number;
  workouts: number;
} {
  const daySessions = sessionsOnDate(sessions, dateKey);
  return {
    minutes: Math.round(daySessions.reduce((sum, session) => sum + session.durationSec / 60, 0)),
    calories: Math.round(daySessions.reduce((sum, session) => sum + session.calories, 0)),
    workouts: daySessions.length,
  };
}

export function elapsedSeconds(active: ActiveSession, now: number = Date.now()): number {
  // While paused the clock stops at the pause timestamp, never at the last tick.
  const effectiveNow = active.paused && active.pausedAt ? active.pausedAt : now;
  return Math.max(
    0,
    Math.floor((effectiveNow - active.startedAt - active.pausedTotalMs) / 1000),
  );
}

export function totalSets(workout: Workout): number {
  return workout.exercises.reduce((sum, exercise) => sum + exercise.sets, 0);
}

export function completionRatio(active: ActiveSession, workout: Workout): number {
  const total = totalSets(workout);
  if (total === 0) return 0;
  return Math.min(1, active.completedSets / total);
}

export function estimateCalories(workout: Workout, active: ActiveSession): number {
  const ratio = completionRatio(active, workout);
  return Math.max(0, Math.round(workout.calories * Math.max(ratio, 0.15)));
}

export function progressValue(value: number, goal: number): number {
  if (goal <= 0) return 0;
  return Math.min(1, Math.max(0, value / goal));
}

export function kgToLb(kg: number): number {
  return kg * 2.2046226218;
}

export function lbToKg(lb: number): number {
  return lb / 2.2046226218;
}

export function stoneLabel(kg: number): string {
  const totalLb = kgToLb(kg);
  const stone = Math.floor(totalLb / 14);
  const pounds = Math.round(totalLb % 14);
  return `${stone} st ${pounds} lb`;
}
