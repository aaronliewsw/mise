import type { Cuisine, MealType, FoodType, Aisle, Unit, DayOfWeek, SlotMealType } from '../types';

export const CUISINES: { value: Cuisine; label: string }[] = [
  { value: 'italian', label: 'Italian' },
  { value: 'mexican', label: 'Mexican' },
  { value: 'asian', label: 'Asian' },
  { value: 'indian', label: 'Indian' },
  { value: 'british', label: 'British' },
  { value: 'mediterranean', label: 'Mediterranean' },
  { value: 'american', label: 'American' },
  { value: 'other', label: 'Other' },
];

export const MEAL_TYPES: { value: MealType; label: string }[] = [
  { value: 'breakfast', label: 'Breakfast' },
  { value: 'lunch', label: 'Lunch' },
  { value: 'dinner', label: 'Dinner' },
  { value: 'snack', label: 'Snack' },
  { value: 'dessert', label: 'Dessert' },
];

export const FOOD_TYPES: { value: FoodType; label: string }[] = [
  { value: 'vegetarian', label: 'Vegetarian' },
  { value: 'meat', label: 'Meat' },
  { value: 'poultry', label: 'Poultry' },
  { value: 'seafood', label: 'Seafood' },
];

export const AISLES: { value: Aisle; label: string }[] = [
  { value: 'produce', label: 'Produce' },
  { value: 'meat-poultry', label: 'Meat & Poultry' },
  { value: 'seafood', label: 'Seafood' },
  { value: 'dairy-eggs', label: 'Dairy & Eggs' },
  { value: 'bakery', label: 'Bakery' },
  { value: 'dry-goods', label: 'Dry Goods & Pasta' },
  { value: 'tinned-jarred', label: 'Tinned & Jarred' },
  { value: 'condiments', label: 'Condiments & Oils' },
  { value: 'herbs-spices', label: 'Herbs & Spices' },
  { value: 'frozen', label: 'Frozen' },
  { value: 'beverages', label: 'Beverages' },
  { value: 'other', label: 'Other' },
];

export const UNITS: { value: Unit; label: string }[] = [
  { value: 'g', label: 'g' },
  { value: 'kg', label: 'kg' },
  { value: 'ml', label: 'ml' },
  { value: 'l', label: 'l' },
  { value: 'tsp', label: 'tsp' },
  { value: 'tbsp', label: 'tbsp' },
  { value: 'cup', label: 'cup' },
  { value: 'piece', label: 'piece' },
  { value: 'bunch', label: 'bunch' },
  { value: 'clove', label: 'clove' },
  { value: 'slice', label: 'slice' },
  { value: 'can', label: 'can' },
  { value: 'pack', label: 'pack' },
];

export const DAYS_OF_WEEK: { value: DayOfWeek; label: string; short: string }[] = [
  { value: 'monday', label: 'Monday', short: 'Mon' },
  { value: 'tuesday', label: 'Tuesday', short: 'Tue' },
  { value: 'wednesday', label: 'Wednesday', short: 'Wed' },
  { value: 'thursday', label: 'Thursday', short: 'Thu' },
  { value: 'friday', label: 'Friday', short: 'Fri' },
  { value: 'saturday', label: 'Saturday', short: 'Sat' },
  { value: 'sunday', label: 'Sunday', short: 'Sun' },
];

export const SLOT_MEAL_TYPES: { value: SlotMealType; label: string }[] = [
  { value: 'breakfast', label: 'Breakfast' },
  { value: 'lunch', label: 'Lunch' },
  { value: 'dinner', label: 'Dinner' },
];
