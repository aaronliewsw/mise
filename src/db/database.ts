import Dexie, { type Table } from 'dexie';
import type { Recipe, MealPlan, PantryItem } from '../types';

export class MealPlannerDB extends Dexie {
  recipes!: Table<Recipe>;
  mealPlans!: Table<MealPlan>;
  pantryItems!: Table<PantryItem>;

  constructor() {
    super('mealplanner');

    this.version(1).stores({
      recipes: 'id, name, cuisine, mealType, foodType, createdAt',
      mealPlans: 'id, weekStartDate',
      pantryItems: 'id, ingredientName',
    });
  }
}

export const db = new MealPlannerDB();
