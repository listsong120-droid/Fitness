/** Product-level constants that are not user editable. */
export const APP_VERSION = '1.0.0';
export const DAILY_STEP_GOAL = 8000;
export const DAILY_BURN_GOAL = 500;
export const MIN_SESSION_SECONDS = 60;

/** Clearly-labelled sample device activity: this build has no pedometer. */
export function demoStepsFor(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((date.getTime() - start.getTime()) / 86400000);
  return 4200 + ((dayOfYear * 137) % 3800);
}
