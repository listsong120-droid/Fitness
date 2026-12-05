export interface WeightEntry {
  id: string;
  /** ISO date, `YYYY-MM-DD`. */
  date: string;
  weightKg: number;
}

export type TimeRange = 7 | 30 | 90;
export const TIME_RANGES: TimeRange[] = [7, 30, 90];

export interface ProgressStats {
  workoutsThisWeek: number;
  weeklyGoal: number;
  minutesThisWeek: number;
  caloriesThisWeek: number;
  streak: number;
  totalWorkouts: number;
}
