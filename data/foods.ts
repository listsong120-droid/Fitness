import type { Food } from '@/types/nutrition';

/**
 * Sample food database for local tracking. Values are rough reference
 * estimates per serving, not verified nutritional or medical data.
 */
export const foods: Food[] = [
  { id: 'chicken-breast', name: 'Grilled chicken breast', category: 'Protein', servingLabel: '120 g', servingGrams: 120, calories: 198, protein: 37, carbs: 0, fat: 4.3 },
  { id: 'salmon', name: 'Baked salmon fillet', category: 'Protein', servingLabel: '120 g', servingGrams: 120, calories: 250, protein: 25, carbs: 0, fat: 15 },
  { id: 'greek-yogurt', name: 'Greek yogurt, plain', category: 'Protein', servingLabel: '170 g', servingGrams: 170, calories: 100, protein: 17, carbs: 6, fat: 0 },
  { id: 'eggs', name: 'Whole eggs', category: 'Protein', servingLabel: '2 eggs', servingGrams: 100, calories: 143, protein: 13, carbs: 1, fat: 10 },
  { id: 'egg-whites', name: 'Egg whites', category: 'Protein', servingLabel: '200 g', servingGrams: 200, calories: 104, protein: 22, carbs: 1.4, fat: 0.3 },
  { id: 'whey', name: 'Whey protein shake', category: 'Protein', servingLabel: '1 scoop (30 g)', servingGrams: 30, calories: 120, protein: 24, carbs: 3, fat: 1.5 },
  { id: 'tofu', name: 'Firm tofu', category: 'Protein', servingLabel: '150 g', servingGrams: 150, calories: 144, protein: 16, carbs: 4, fat: 8 },
  { id: 'lean-beef', name: 'Lean beef strips', category: 'Protein', servingLabel: '120 g', servingGrams: 120, calories: 217, protein: 33, carbs: 0, fat: 8.6 },
  { id: 'cottage-cheese', name: 'Cottage cheese', category: 'Protein', servingLabel: '150 g', servingGrams: 150, calories: 140, protein: 17, carbs: 5, fat: 4.5 },
  { id: 'lentils', name: 'Cooked lentils', category: 'Protein', servingLabel: '1 cup (198 g)', servingGrams: 198, calories: 230, protein: 18, carbs: 40, fat: 0.8 },
  { id: 'brown-rice', name: 'Brown rice, cooked', category: 'Carbs', servingLabel: '1 cup (195 g)', servingGrams: 195, calories: 215, protein: 5, carbs: 45, fat: 1.8 },
  { id: 'quinoa', name: 'Quinoa, cooked', category: 'Carbs', servingLabel: '1 cup (185 g)', servingGrams: 185, calories: 222, protein: 8, carbs: 39, fat: 3.6 },
  { id: 'sweet-potato', name: 'Roasted sweet potato', category: 'Carbs', servingLabel: '200 g', servingGrams: 200, calories: 180, protein: 4, carbs: 41, fat: 0.2 },
  { id: 'oats', name: 'Rolled oats', category: 'Carbs', servingLabel: '60 g dry', servingGrams: 60, calories: 228, protein: 8, carbs: 39, fat: 4 },
  { id: 'wholegrain-bread', name: 'Wholegrain bread', category: 'Carbs', servingLabel: '2 slices', servingGrams: 80, calories: 160, protein: 8, carbs: 28, fat: 2 },
  { id: 'rice-cakes', name: 'Rice cakes', category: 'Carbs', servingLabel: '2 cakes', servingGrams: 18, calories: 70, protein: 1.4, carbs: 15, fat: 0.6 },
  { id: 'chicken-wrap', name: 'Chicken wrap', category: 'Carbs', servingLabel: '1 wrap', servingGrams: 220, calories: 420, protein: 28, carbs: 40, fat: 14 },
  { id: 'banana', name: 'Banana', category: 'Fruit & Veg', servingLabel: '1 medium', servingGrams: 118, calories: 105, protein: 1.3, carbs: 27, fat: 0.4 },
  { id: 'apple', name: 'Apple', category: 'Fruit & Veg', servingLabel: '1 medium', servingGrams: 182, calories: 95, protein: 0.5, carbs: 25, fat: 0.3 },
  { id: 'blueberries', name: 'Blueberries', category: 'Fruit & Veg', servingLabel: '150 g', servingGrams: 150, calories: 86, protein: 1.1, carbs: 21, fat: 0.5 },
  { id: 'broccoli', name: 'Steamed broccoli', category: 'Fruit & Veg', servingLabel: '150 g', servingGrams: 150, calories: 51, protein: 4, carbs: 10, fat: 0.6 },
  { id: 'spinach', name: 'Baby spinach', category: 'Fruit & Veg', servingLabel: '100 g', servingGrams: 100, calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4 },
  { id: 'avocado', name: 'Avocado', category: 'Fats', servingLabel: 'half (100 g)', servingGrams: 100, calories: 160, protein: 2, carbs: 9, fat: 15 },
  { id: 'almonds', name: 'Almonds', category: 'Fats', servingLabel: '30 g', servingGrams: 30, calories: 173, protein: 6, carbs: 6, fat: 15 },
  { id: 'peanut-butter', name: 'Peanut butter', category: 'Fats', servingLabel: '2 tbsp (32 g)', servingGrams: 32, calories: 190, protein: 8, carbs: 6, fat: 16 },
  { id: 'olive-oil', name: 'Olive oil', category: 'Fats', servingLabel: '1 tbsp', servingGrams: 14, calories: 119, protein: 0, carbs: 0, fat: 13.5 },
  { id: 'protein-bar', name: 'Protein bar', category: 'Snacks', servingLabel: '1 bar (60 g)', servingGrams: 60, calories: 210, protein: 20, carbs: 22, fat: 6 },
  { id: 'dark-chocolate', name: 'Dark chocolate 85%', category: 'Snacks', servingLabel: '30 g', servingGrams: 30, calories: 170, protein: 2, carbs: 13, fat: 12 },
  { id: 'almond-milk', name: 'Unsweetened almond milk', category: 'Drinks', servingLabel: '250 ml', servingGrams: 250, calories: 40, protein: 1, carbs: 2, fat: 2.5 },
  { id: 'black-coffee', name: 'Black coffee', category: 'Drinks', servingLabel: '1 cup', servingGrams: 240, calories: 2, protein: 0, carbs: 0, fat: 0 },
  { id: 'orange-juice', name: 'Orange juice', category: 'Drinks', servingLabel: '250 ml', servingGrams: 250, calories: 112, protein: 1.7, carbs: 26, fat: 0.5 },
  { id: 'berry-smoothie', name: 'Mixed berry smoothie', category: 'Drinks', servingLabel: '350 ml', servingGrams: 350, calories: 210, protein: 6, carbs: 42, fat: 3 },
];

export const foodById = new Map(foods.map((food) => [food.id, food]));
