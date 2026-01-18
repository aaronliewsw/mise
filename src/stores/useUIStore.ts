import { create } from 'zustand';
import type { Cuisine, MealType, FoodType } from '../types';

interface RecipeFilters {
  search: string;
  cuisines: Cuisine[];
  mealTypes: MealType[];
  foodTypes: FoodType[];
}

interface UIState {
  // Recipe filters
  recipeFilters: RecipeFilters;
  setRecipeSearch: (search: string) => void;
  toggleCuisineFilter: (cuisine: Cuisine) => void;
  toggleMealTypeFilter: (mealType: MealType) => void;
  toggleFoodTypeFilter: (foodType: FoodType) => void;
  clearFilters: () => void;

  // Modal state
  addToMealPlanModal: {
    isOpen: boolean;
    recipeId: string | null;
    servings: number;
  };
  openAddToMealPlanModal: (recipeId: string, servings: number) => void;
  closeAddToMealPlanModal: () => void;
}

const defaultFilters: RecipeFilters = {
  search: '',
  cuisines: [],
  mealTypes: [],
  foodTypes: [],
};

export const useUIStore = create<UIState>((set) => ({
  recipeFilters: defaultFilters,

  setRecipeSearch: (search) =>
    set((state) => ({
      recipeFilters: { ...state.recipeFilters, search },
    })),

  toggleCuisineFilter: (cuisine) =>
    set((state) => ({
      recipeFilters: {
        ...state.recipeFilters,
        cuisines: state.recipeFilters.cuisines.includes(cuisine)
          ? state.recipeFilters.cuisines.filter((c) => c !== cuisine)
          : [...state.recipeFilters.cuisines, cuisine],
      },
    })),

  toggleMealTypeFilter: (mealType) =>
    set((state) => ({
      recipeFilters: {
        ...state.recipeFilters,
        mealTypes: state.recipeFilters.mealTypes.includes(mealType)
          ? state.recipeFilters.mealTypes.filter((m) => m !== mealType)
          : [...state.recipeFilters.mealTypes, mealType],
      },
    })),

  toggleFoodTypeFilter: (foodType) =>
    set((state) => ({
      recipeFilters: {
        ...state.recipeFilters,
        foodTypes: state.recipeFilters.foodTypes.includes(foodType)
          ? state.recipeFilters.foodTypes.filter((f) => f !== foodType)
          : [...state.recipeFilters.foodTypes, foodType],
      },
    })),

  clearFilters: () => set({ recipeFilters: defaultFilters }),

  addToMealPlanModal: {
    isOpen: false,
    recipeId: null,
    servings: 1,
  },

  openAddToMealPlanModal: (recipeId, servings) =>
    set({
      addToMealPlanModal: { isOpen: true, recipeId, servings },
    }),

  closeAddToMealPlanModal: () =>
    set({
      addToMealPlanModal: { isOpen: false, recipeId: null, servings: 1 },
    }),
}));
