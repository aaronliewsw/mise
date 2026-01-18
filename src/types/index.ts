// Enums
export type Cuisine =
  | 'italian'
  | 'mexican'
  | 'asian'
  | 'indian'
  | 'british'
  | 'mediterranean'
  | 'american'
  | 'other';

export type MealType =
  | 'breakfast'
  | 'lunch'
  | 'dinner'
  | 'snack'
  | 'dessert';

export type FoodType =
  | 'vegetarian'
  | 'meat'
  | 'poultry'
  | 'seafood';

export type Unit =
  | 'g'
  | 'kg'
  | 'ml'
  | 'l'
  | 'tsp'
  | 'tbsp'
  | 'cup'
  | 'piece'
  | 'bunch'
  | 'clove'
  | 'slice'
  | 'can'
  | 'pack';

export type Aisle =
  | 'produce'
  | 'meat-poultry'
  | 'seafood'
  | 'dairy-eggs'
  | 'bakery'
  | 'dry-goods'
  | 'tinned-jarred'
  | 'condiments'
  | 'herbs-spices'
  | 'frozen'
  | 'beverages'
  | 'other';

export type DayOfWeek =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export type SlotMealType = 'breakfast' | 'lunch' | 'dinner';

// Interfaces
export interface RecipeIngredient {
  id: string;
  name: string;
  quantity: number | null;
  unit: Unit | null;
  aisle: Aisle;
  notes: string | null;
}

export interface Recipe {
  id: string;
  name: string;
  cuisine: Cuisine;
  mealType: MealType;
  foodType: FoodType;
  servings: number;
  prepTimeMinutes: number | null;
  cookTimeMinutes: number | null;
  ovenTempCelsius: number | null;
  ingredients: RecipeIngredient[];
  instructions: string[];
  notes: string | null;
  imageUrl: string | null;
  isSeeded: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface MealSlot {
  id: string;
  dayOfWeek: DayOfWeek;
  mealType: SlotMealType;
  recipeId: string | null;
  servings: number;
}

export interface MealPlan {
  id: string;
  weekStartDate: string;
  slots: MealSlot[];
  householdSize: number;
  createdAt: string;
  updatedAt: string;
}

export interface ShoppingItem {
  id: string;
  ingredientName: string;
  totalQuantity: number | null;
  unit: Unit | null;
  aisle: Aisle;
  isChecked: boolean;
  inPantry: boolean;
  sourceRecipes: string[];
}

export interface ShoppingList {
  id: string;
  mealPlanId: string;
  generatedAt: string;
  items: ShoppingItem[];
}

export interface PantryItem {
  id: string;
  ingredientName: string;
  addedAt: string;
}

export interface UserSettings {
  householdSize: number;
  unitSystem: 'metric' | 'imperial';
  darkMode: boolean;
  lastExportDate: string | null;
}

export interface User {
  id: string;
  email: string;
  name: string;
  picture: string | null;
}
