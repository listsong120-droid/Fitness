import { useCallback, useMemo, useState } from 'react';
import { useApp } from '@/providers/AppProvider';
import type { TimeRange } from '@/types/progress';
import {
  buildCalorieSeries,
  buildRangeSeries,
  buildWeeklyActivity,
  buildWeightSeries,
  calculateStreak,
  computeAchievements,
  computePersonalRecords,
  computeTotals,
  kgToLb,
  lbToKg,
  sessionsThisWeek,
} from '@/utils/metrics';

export function useProgress() {
  const { sessions, weights, profile, logWeight } = useApp();
  const [range, setRange] = useState<TimeRange>(30);

  const usePounds = profile.units.weight === 'lb';
  const toDisplay = useCallback(
    (kg: number) => (usePounds ? kgToLb(kg) : kg),
    [usePounds],
  );
  const toKg = useCallback((value: number) => (usePounds ? lbToKg(value) : value), [usePounds]);

  const weekSessions = useMemo(() => sessionsThisWeek(sessions), [sessions]);
  const weekTotals = useMemo(() => computeTotals(weekSessions), [weekSessions]);
  const streak = useMemo(() => calculateStreak(sessions), [sessions]);
  const weeklyActivity = useMemo(() => buildWeeklyActivity(sessions), [sessions]);
  const minuteSeries = useMemo(() => buildRangeSeries(sessions, range), [sessions, range]);
  const calorieSeries = useMemo(() => buildCalorieSeries(sessions, range), [sessions, range]);
  const weightSeries = useMemo(
    () => buildWeightSeries(weights, range, toDisplay),
    [weights, range, toDisplay],
  );
  const records = useMemo(() => computePersonalRecords(sessions), [sessions]);
  const achievements = useMemo(() => computeAchievements(sessions, streak), [sessions, streak]);

  const sortedWeights = useMemo(
    () => [...weights].sort((a, b) => a.date.localeCompare(b.date)),
    [weights],
  );
  const latestWeight = sortedWeights[sortedWeights.length - 1];
  const previousWeight = sortedWeights[sortedWeights.length - 2];
  const weightDelta =
    latestWeight && previousWeight
      ? toDisplay(latestWeight.weightKg) - toDisplay(previousWeight.weightKg)
      : 0;

  const overallTotals = useMemo(() => computeTotals(sessions), [sessions]);

  return {
    range,
    setRange,
    sessions,
    profile,
    weights: sortedWeights,
    weekSessions,
    weekTotals,
    streak,
    weeklyActivity,
    minuteSeries,
    calorieSeries,
    weightSeries,
    records,
    achievements,
    latestWeight,
    weightDelta,
    overallTotals,
    weightUnit: profile.units.weight,
    toDisplay,
    toKg,
    logWeight,
    hasSessions: sessions.length > 0,
  };
}
