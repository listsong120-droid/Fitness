import { foods } from '@/data/foods';
import type {
  Food,
  FoodCategory,
  FoodEntry,
  MacroTargets,
  MacroTotals,
  MealType,
} from '@/types/nutrition';
import { emptyTotals } from '@/types/nutrition';

export function searchFoods(
  query: string,
  category: FoodCategory | 'All',
  list: Food[] = foods,
): Food[] {
  const term = query.trim().toLowerCase();
  return list.filter((food) => {
    if (category !== 'All' && food.category !== category) return false;
    if (term.length === 0) return true;
    return food.name.toLowerCase().includes(term) || food.category.toLowerCase().includes(term);
  });
}

export function entriesForDate(entries: FoodEntry[], date: string): FoodEntry[] {
  return entries.filter((entry) => entry.date === date);
}

export function entriesForMeal(entries: FoodEntry[], date: string, meal: MealType): FoodEntry[] {
  return entries.filter((entry) => entry.date === date && entry.meal === meal);
}

export function totalsForEntries(entries: FoodEntry[]): MacroTotals {
  return entries.reduce<MacroTotals>(
    (totals, entry) => ({
      calories: totals.calories + entry.calories,
      protein: totals.protein + entry.protein,
      carbs: totals.carbs + entry.carbs,
      fat: totals.fat + entry.fat,
    }),
    { ...emptyTotals },
  );
}

/** 30% protein / 45% carbs / 25% fat split of the calorie target. */
export function macroTargets(calorieTarget: number): MacroTargets {
  return {
    calorieTarget,
    calories: calorieTarget,
    protein: Math.round((calorieTarget * 0.3) / 4),
    carbs: Math.round((calorieTarget * 0.45) / 4),
    fat: Math.round((calorieTarget * 0.25) / 9),
  };
}

export function entryId(): string {
  return `entry-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function createEntry(
  food: Food,
  servings: number,
  meal: MealType,
  date: string,
): FoodEntry {
  return {
    id: entryId(),
    foodId: food.id,
    name: food.name,
    meal,
    servings,
    servingLabel: food.servingLabel,
    date,
    calories: food.calories * servings,
    protein: food.protein * servings,
    carbs: food.carbs * servings,
    fat: food.fat * servings,
  };
}

export function rescaleEntry(entry: FoodEntry, servings: number): FoodEntry {
  const ratio = servings / Math.max(entry.servings, 0.01);
  return {
    ...entry,
    servings,
    calories: entry.calories * ratio,
    protein: entry.protein * ratio,
    carbs: entry.carbs * ratio,
    fat: entry.fat * ratio,
  };
}

export function displayMacro(value: number): string {
  return `${Math.round(value)} g`;
}

export function displayCalories(value: number): string {
  return `${Math.round(value)}`;
}
