import { useState, useMemo } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Check, ChevronDown, ChevronRight, RotateCcw } from 'lucide-react';
import { db } from '../db/database';
import { Button } from '../components/ui/Button';
import { AISLES } from '../constants';
import type { Aisle } from '../types';

interface AggregatedItem {
  name: string;
  quantity: number | null;
  unit: string | null;
  aisle: Aisle;
  isChecked: boolean;
  inPantry: boolean;
}

function getWeekStartDate(): string {
  const today = new Date();
  const monday = new Date(today);
  monday.setDate(today.getDate() - today.getDay() + 1);
  monday.setHours(0, 0, 0, 0);

  // Use local date format to avoid timezone issues
  const year = monday.getFullYear();
  const month = String(monday.getMonth() + 1).padStart(2, '0');
  const day = String(monday.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function ShoppingListPage() {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());
  const [collapsedAisles, setCollapsedAisles] = useState<Set<string>>(new Set());

  const weekStartDate = getWeekStartDate();

  const mealPlan = useLiveQuery(async () => {
    return db.mealPlans.where('weekStartDate').equals(weekStartDate).first();
  }, [weekStartDate]);

  const recipes = useLiveQuery(async () => {
    if (!mealPlan) return [];
    const recipeIds = mealPlan.slots
      .filter((slot) => slot.recipeId)
      .map((slot) => slot.recipeId as string);

    return db.recipes.where('id').anyOf(recipeIds).toArray();
  }, [mealPlan]);

  const pantryItems = useLiveQuery(async () => {
    return db.pantryItems.toArray();
  }, []);

  const aggregatedItems = useMemo(() => {
    if (!mealPlan || !recipes) return [];

    const itemMap = new Map<string, AggregatedItem>();
    const pantrySet = new Set(pantryItems?.map((p) => p.ingredientName.toLowerCase()) ?? []);

    mealPlan.slots.forEach((slot) => {
      if (!slot.recipeId) return;

      const recipe = recipes.find((r) => r.id === slot.recipeId);
      if (!recipe) return;

      const scaleFactor = (slot.servings / recipe.servings) * mealPlan.householdSize;

      recipe.ingredients.forEach((ingredient) => {
        const key = `${ingredient.name.toLowerCase()}-${ingredient.unit ?? 'none'}`;
        const existing = itemMap.get(key);

        if (existing) {
          if (existing.quantity !== null && ingredient.quantity !== null) {
            existing.quantity += ingredient.quantity * scaleFactor;
          }
        } else {
          itemMap.set(key, {
            name: ingredient.name,
            quantity: ingredient.quantity ? ingredient.quantity * scaleFactor : null,
            unit: ingredient.unit,
            aisle: ingredient.aisle,
            isChecked: false,
            inPantry: pantrySet.has(ingredient.name.toLowerCase()),
          });
        }
      });
    });

    return Array.from(itemMap.values());
  }, [mealPlan, recipes, pantryItems]);

  const groupedByAisle = useMemo(() => {
    const groups = new Map<Aisle, AggregatedItem[]>();

    AISLES.forEach((aisle) => {
      const items = aggregatedItems.filter((item) => item.aisle === aisle.value);
      if (items.length > 0) {
        groups.set(aisle.value, items);
      }
    });

    return groups;
  }, [aggregatedItems]);

  const toggleCheck = (itemName: string) => {
    setCheckedItems((prev) => {
      const next = new Set(prev);
      if (next.has(itemName)) {
        next.delete(itemName);
      } else {
        next.add(itemName);
      }
      return next;
    });
  };

  const toggleAisle = (aisle: string) => {
    setCollapsedAisles((prev) => {
      const next = new Set(prev);
      if (next.has(aisle)) {
        next.delete(aisle);
      } else {
        next.add(aisle);
      }
      return next;
    });
  };

  const clearChecked = () => {
    setCheckedItems(new Set());
  };

  const formatQuantity = (quantity: number | null): string => {
    if (quantity === null) return '';
    if (quantity === Math.floor(quantity)) return String(quantity);
    if (Math.abs(quantity - 0.5) < 0.01) return '½';
    if (Math.abs(quantity - 0.25) < 0.01) return '¼';
    if (Math.abs(quantity - 0.75) < 0.01) return '¾';
    return quantity.toFixed(1);
  };

  const totalItems = aggregatedItems.length;
  const checkedCount = checkedItems.size;
  const pantryCount = aggregatedItems.filter((item) => item.inPantry).length;

  if (aggregatedItems.length === 0) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-olive-leaf">Shopping List</h1>
        <div className="text-center py-12">
          <p className="text-olive-leaf/70">
            No items to shop for. Add recipes to your meal plan first.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-olive-leaf">Shopping List</h1>
          <p className="text-sm text-olive-leaf/70">
            {checkedCount} of {totalItems} items checked
            {pantryCount > 0 && ` • ${pantryCount} in pantry`}
          </p>
        </div>
        {checkedCount > 0 && (
          <Button variant="ghost" size="sm" onClick={clearChecked}>
            <RotateCcw className="h-4 w-4 mr-1" />
            Reset
          </Button>
        )}
      </div>

      {/* Progress bar */}
      <div className="h-2 bg-alabaster-grey rounded-full overflow-hidden">
        <div
          className="h-full bg-olive-leaf transition-all duration-300"
          style={{ width: `${(checkedCount / totalItems) * 100}%` }}
        />
      </div>

      {/* Grouped items */}
      <div className="space-y-4">
        {Array.from(groupedByAisle.entries()).map(([aisle, items]) => {
          const aisleLabel = AISLES.find((a) => a.value === aisle)?.label ?? aisle;
          const isCollapsed = collapsedAisles.has(aisle);
          const aisleCheckedCount = items.filter((item) =>
            checkedItems.has(item.name)
          ).length;

          return (
            <div
              key={aisle}
              className="bg-white rounded-lg border border-alabaster-grey overflow-hidden"
            >
              <button
                onClick={() => toggleAisle(aisle)}
                className="w-full flex items-center justify-between p-4 hover:bg-ivory-mist transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  {isCollapsed ? (
                    <ChevronRight className="h-5 w-5 text-olive-leaf" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-olive-leaf" />
                  )}
                  <span className="font-semibold text-olive-leaf">{aisleLabel}</span>
                </div>
                <span className="text-sm text-khaki-beige">
                  {aisleCheckedCount}/{items.length}
                </span>
              </button>

              {!isCollapsed && (
                <div className="border-t border-alabaster-grey">
                  {items.map((item) => {
                    const isChecked = checkedItems.has(item.name);

                    return (
                      <button
                        key={item.name}
                        onClick={() => toggleCheck(item.name)}
                        className={`w-full flex items-center gap-3 p-4 border-b border-alabaster-grey last:border-b-0 hover:bg-ivory-mist transition-colors cursor-pointer ${
                          item.inPantry ? 'opacity-50' : ''
                        }`}
                      >
                        <div
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                            isChecked
                              ? 'bg-olive-leaf border-olive-leaf'
                              : 'border-alabaster-grey'
                          }`}
                        >
                          {isChecked && <Check className="h-4 w-4 text-white" />}
                        </div>
                        <div className="flex-1 text-left">
                          <span
                            className={`text-olive-leaf ${
                              isChecked ? 'line-through opacity-50' : ''
                            }`}
                          >
                            {item.name}
                          </span>
                          {item.inPantry && (
                            <span className="ml-2 text-xs text-palm-leaf">(in pantry)</span>
                          )}
                        </div>
                        <span
                          className={`text-sm text-olive-leaf/70 ${
                            isChecked ? 'line-through opacity-50' : ''
                          }`}
                        >
                          {formatQuantity(item.quantity)}
                          {item.unit && ` ${item.unit}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Completion message */}
      {checkedCount === totalItems && (
        <div className="text-center py-8 bg-success/10 rounded-lg">
          <p className="text-success font-semibold">Shopping complete!</p>
        </div>
      )}
    </div>
  );
}
