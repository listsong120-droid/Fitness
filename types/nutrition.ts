export type MealType = 'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks';
export const MEAL_TYPES: MealType[] = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];

export type FoodCategory = 'Protein' | 'Carbs' | 'Fruit & Veg' | 'Fats' | 'Snacks' | 'Drinks';
export const FOOD_CATEGORIES: FoodCategory[] = [
  'Protein',
  'Carbs',
  'Fruit & Veg',
  'Fats',
  'Snacks',
  'Drinks',
];

export interface Food {
  id: string;
  name: string;
  category: FoodCategory;
  servingLabel: string;
  /** Reference serving size, used for the per-serving values below. */
  servingGrams: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface FoodEntry {
  id: string;
  foodId: string;
  name: string;
  meal: MealType;
  servings: number;
  servingLabel: string;
  date: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface MacroTotals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export const emptyTotals: MacroTotals = { calories: 0, protein: 0, carbs: 0, fat: 0 };

export interface MacroTargets extends MacroTotals {
  calorieTarget: number;
}

export interface FoodDraft {
  food: Food;
  servings: number;
  meal: MealType;
}
