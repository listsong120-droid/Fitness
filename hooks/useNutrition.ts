import { useCallback, useMemo, useState } from 'react';
import { useApp } from '@/providers/AppProvider';
import type { Food, MacroTotals, MealType } from '@/types/nutrition';
import { MEAL_TYPES } from '@/types/nutrition';
import {
  createEntry,
  entriesForDate,
  entriesForMeal,
  macroTargets,
  rescaleEntry,
  totalsForEntries,
} from '@/services/nutritionService';
import { addDays, toDateKey, todayKey } from '@/utils/date';

export function useNutrition(initialDate?: string) {
  const { nutrition, profile, addFood, updateFood, deleteFood } = useApp();
  const [date, setDate] = useState(initialDate ?? todayKey());

  const entries = useMemo(() => entriesForDate(nutrition, date), [nutrition, date]);
  const totals = useMemo(() => totalsForEntries(entries), [entries]);
  const targets = useMemo(() => macroTargets(profile.dailyCalorieTarget), [profile.dailyCalorieTarget]);

  const byMeal = useMemo(() => {
    return MEAL_TYPES.reduce<Record<MealType, typeof entries>>(
      (acc, meal) => {
        acc[meal] = entriesForMeal(nutrition, date, meal);
        return acc;
      },
      { Breakfast: [], Lunch: [], Dinner: [], Snacks: [] },
    );
  }, [nutrition, date]);

  const remaining = Math.max(0, Math.round(targets.calories - totals.calories));
  const overBy = Math.max(0, Math.round(totals.calories - targets.calories));

  const loggedByMeal = useMemo(() => {
    return MEAL_TYPES.reduce<Record<MealType, MacroTotals>>(
      (acc, meal) => {
        acc[meal] = totalsForEntries(byMeal[meal]);
        return acc;
      },
      {
        Breakfast: { calories: 0, protein: 0, carbs: 0, fat: 0 },
        Lunch: { calories: 0, protein: 0, carbs: 0, fat: 0 },
        Dinner: { calories: 0, protein: 0, carbs: 0, fat: 0 },
        Snacks: { calories: 0, protein: 0, carbs: 0, fat: 0 },
      },
    );
  }, [byMeal]);

  const logFood = useCallback(
    (food: Food, servings: number, meal: MealType) => {
      addFood(createEntry(food, servings, meal, date));
    },
    [addFood, date],
  );

  const setServings = useCallback(
    (id: string, servings: number) => {
      const entry = nutrition.find((item) => item.id === id);
      if (!entry) return;
      updateFood(id, rescaleEntry(entry, servings));
    },
    [nutrition, updateFood],
  );

  const changeMeal = useCallback(
    (id: string, meal: MealType) => {
      updateFood(id, { meal });
    },
    [updateFood],
  );

  const removeEntry = useCallback(
    (id: string) => {
      deleteFood(id);
    },
    [deleteFood],
  );

  const shiftDay = useCallback(
    (delta: number) => {
      const next = toDateKey(addDays(new Date(`${date}T12:00:00`), delta));
      if (next > todayKey()) return;
      setDate(next);
    },
    [date],
  );

  const goToToday = useCallback(() => setDate(todayKey()), []);

  return {
    date,
    isToday: date === todayKey(),
    entries,
    byMeal,
    loggedByMeal,
    totals,
    targets,
    remaining,
    overBy,
    calorieProgress:
      targets.calories > 0 ? Math.min(1.2, totals.calories / targets.calories) : 0,
    logFood,
    setServings,
    changeMeal,
    removeEntry,
    shiftDay,
    goToToday,
    setDate,
  };
}
