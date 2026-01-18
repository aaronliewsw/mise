import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  DndContext,
  closestCenter,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import { useDraggable, useDroppable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { ChevronLeft, ChevronRight, X, ShoppingCart, GripVertical } from 'lucide-react';
import { db } from '../db/database';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { DAYS_OF_WEEK, SLOT_MEAL_TYPES } from '../constants';
import type { Recipe, DayOfWeek, SlotMealType, MealSlot } from '../types';

function getWeekDates(weekOffset: number = 0): { start: Date; end: Date; weekStartDate: string } {
  const today = new Date();
  const monday = new Date(today);
  monday.setDate(today.getDate() - today.getDay() + 1 + weekOffset * 7);
  monday.setHours(0, 0, 0, 0);

  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);

  const year = monday.getFullYear();
  const month = String(monday.getMonth() + 1).padStart(2, '0');
  const day = String(monday.getDate()).padStart(2, '0');
  const weekStartDate = `${year}-${month}-${day}`;

  return { start: monday, end: sunday, weekStartDate };
}

function formatDate(date: Date): string {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

// Combined slot cell component that handles both drag and drop
function MealSlotCell({
  slotId,
  recipe,
  servings,
  onRemove,
}: {
  slotId: string;
  recipe: Recipe | null;
  servings: number;
  onRemove: () => void;
}) {
  const { setNodeRef: setDropRef, isOver, active } = useDroppable({ id: slotId });
  const {
    attributes,
    listeners,
    setNodeRef: setDragRef,
    transform,
    isDragging,
  } = useDraggable({ id: slotId, disabled: !recipe });

  const isOverThis = isOver && active?.id !== slotId;
  const somethingDragging = !!active;

  return (
    <div
      ref={setDropRef}
      className={`h-[88px] rounded-lg transition-all duration-150 ${
        isOverThis
          ? 'ring-2 ring-olive-leaf ring-offset-2 bg-olive-leaf/10'
          : ''
      }`}
    >
      {recipe ? (
        <div
          ref={setDragRef}
          style={{
            transform: CSS.Translate.toString(transform),
            opacity: isDragging ? 0.5 : 1,
            zIndex: isDragging ? 1000 : 'auto',
            cursor: isDragging ? 'grabbing' : 'grab',
            touchAction: 'none',
            position: 'relative',
          }}
          {...listeners}
          {...attributes}
        >
          <div className="relative group">
            <Card className="h-20 flex items-center p-3 cursor-grab active:cursor-grabbing hover:border-palm-leaf transition-colors">
              <div className="p-1 -ml-1 mr-2 text-khaki-beige">
                <GripVertical className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-olive-leaf truncate">{recipe.name}</p>
                <p className="text-xs text-khaki-beige">{servings} servings</p>
              </div>
            </Card>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onRemove();
              }}
              onPointerDown={(e) => e.stopPropagation()}
              className="absolute -top-2 -right-2 p-1 bg-white border border-alabaster-grey rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-error hover:text-white hover:border-error cursor-pointer z-10"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        </div>
      ) : (
        <div className={`h-20 border border-dashed rounded-lg flex items-center justify-center text-khaki-beige text-sm ${
          somethingDragging ? 'border-olive-leaf/50 bg-olive-leaf/5' : 'border-alabaster-grey'
        }`}>
          Drop here
        </div>
      )}
    </div>
  );
}

export function MealPlanPage() {
  const [weekOffset, setWeekOffset] = useState(0);
  const { start, end, weekStartDate } = getWeekDates(weekOffset);

  const mouseSensor = useSensor(MouseSensor, {
    activationConstraint: {
      distance: 5,
    },
  });
  const touchSensor = useSensor(TouchSensor, {
    activationConstraint: {
      delay: 100,
      tolerance: 5,
    },
  });
  const sensors = useSensors(mouseSensor, touchSensor);

  const mealPlan = useLiveQuery(
    () => db.mealPlans.where('weekStartDate').equals(weekStartDate).first(),
    [weekStartDate]
  );

  const recipes = useLiveQuery(async () => {
    if (!mealPlan) return {};
    const recipeIds = mealPlan.slots
      .filter((slot) => slot.recipeId)
      .map((slot) => slot.recipeId as string);
    if (recipeIds.length === 0) return {};

    const recipeList = await db.recipes.where('id').anyOf(recipeIds).toArray();
    return recipeList.reduce((acc, recipe) => {
      acc[recipe.id] = recipe;
      return acc;
    }, {} as Record<string, Recipe>);
  }, [mealPlan]);

  const getSlot = (day: DayOfWeek, mealType: SlotMealType): MealSlot | undefined => {
    return mealPlan?.slots.find((s) => s.dayOfWeek === day && s.mealType === mealType);
  };

  const removeFromSlot = async (day: DayOfWeek, mealType: SlotMealType) => {
    if (!mealPlan) return;
    const updatedSlots = mealPlan.slots.map((slot) =>
      slot.dayOfWeek === day && slot.mealType === mealType
        ? { ...slot, recipeId: null, servings: 1 }
        : slot
    );
    await db.mealPlans.put({ ...mealPlan, slots: updatedSlots, updatedAt: new Date().toISOString() });
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || !mealPlan || active.id === over.id) return;

    // Parse slot IDs: format is "day_mealType"
    const [sourceDay, sourceMeal] = (active.id as string).split('_') as [DayOfWeek, SlotMealType];
    const [targetDay, targetMeal] = (over.id as string).split('_') as [DayOfWeek, SlotMealType];

    const sourceSlot = mealPlan.slots.find((s) => s.dayOfWeek === sourceDay && s.mealType === sourceMeal);
    const targetSlot = mealPlan.slots.find((s) => s.dayOfWeek === targetDay && s.mealType === targetMeal);

    if (!sourceSlot) return;

    // Swap the recipe contents between slots
    const updatedSlots = mealPlan.slots.map((slot) => {
      if (slot.dayOfWeek === sourceDay && slot.mealType === sourceMeal) {
        return { ...slot, recipeId: targetSlot?.recipeId ?? null, servings: targetSlot?.servings ?? 1 };
      }
      if (slot.dayOfWeek === targetDay && slot.mealType === targetMeal) {
        return { ...slot, recipeId: sourceSlot.recipeId, servings: sourceSlot.servings };
      }
      return slot;
    });

    await db.mealPlans.put({ ...mealPlan, slots: updatedSlots, updatedAt: new Date().toISOString() });
  };

  const hasAnyMeals = mealPlan?.slots.some((slot) => slot.recipeId);
  const isCurrentWeek = weekOffset === 0;
  const todayDayIndex = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-olive-leaf">Meal Plan</h1>
          {hasAnyMeals && (
            <Link to="/shopping">
              <Button size="sm">
                <ShoppingCart className="h-4 w-4 mr-1" />
                Shopping List
              </Button>
            </Link>
          )}
        </div>

        {/* Week navigation */}
        <div className="flex items-center justify-between bg-white rounded-lg border border-alabaster-grey p-3">
          <button
            onClick={() => setWeekOffset((p) => p - 1)}
            className="p-2 hover:bg-ivory-mist rounded-lg transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5 text-olive-leaf" />
          </button>
          <div className="text-center">
            <p className="font-semibold text-olive-leaf">
              {formatDate(start)} - {formatDate(end)}
            </p>
            {isCurrentWeek && <p className="text-sm text-palm-leaf">This week</p>}
          </div>
          <button
            onClick={() => setWeekOffset((p) => p + 1)}
            className="p-2 hover:bg-ivory-mist rounded-lg transition-colors cursor-pointer"
          >
            <ChevronRight className="h-5 w-5 text-olive-leaf" />
          </button>
        </div>

        {/* Drag hint */}
        {hasAnyMeals && (
          <p className="text-sm text-khaki-beige text-center">
            Drag recipes to move them to different slots
          </p>
        )}

        {/* Desktop grid */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="w-20"></th>
                {DAYS_OF_WEEK.map((day, idx) => (
                  <th
                    key={day.value}
                    className={`text-center p-2 ${
                      isCurrentWeek && idx === todayDayIndex
                        ? 'bg-olive-leaf text-white rounded-t-lg'
                        : 'text-olive-leaf'
                    }`}
                  >
                    <div className="font-semibold">{day.short}</div>
                    <div className="text-sm opacity-70">
                      {formatDate(new Date(start.getTime() + idx * 86400000))}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SLOT_MEAL_TYPES.map((mealType) => (
                <tr key={mealType.value}>
                  <td className="text-sm font-medium text-olive-leaf p-2 align-top">
                    {mealType.label}
                  </td>
                  {DAYS_OF_WEEK.map((day, idx) => {
                    const slotId = `${day.value}_${mealType.value}`;
                    const slot = getSlot(day.value, mealType.value);
                    const recipe = slot?.recipeId ? recipes?.[slot.recipeId] : null;

                    return (
                      <td
                        key={day.value}
                        className={`p-1 align-top ${
                          isCurrentWeek && idx === todayDayIndex ? 'bg-olive-leaf/5' : ''
                        }`}
                      >
                        <MealSlotCell
                          slotId={slotId}
                          recipe={recipe ?? null}
                          servings={slot?.servings ?? 1}
                          onRemove={() => removeFromSlot(day.value, mealType.value)}
                        />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile grid */}
        <div className="lg:hidden space-y-4">
          {DAYS_OF_WEEK.map((day, idx) => {
            const dayDate = new Date(start.getTime() + idx * 86400000);
            const isToday = isCurrentWeek && idx === todayDayIndex;

            return (
              <div
                key={day.value}
                className={`rounded-lg border p-4 ${
                  isToday ? 'border-olive-leaf bg-olive-leaf/5' : 'border-alabaster-grey bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-olive-leaf">{day.label}</h3>
                  <span className="text-sm text-khaki-beige">{formatDate(dayDate)}</span>
                </div>
                <div className="space-y-2">
                  {SLOT_MEAL_TYPES.map((mealType) => {
                    const slotId = `${day.value}_${mealType.value}`;
                    const slot = getSlot(day.value, mealType.value);
                    const recipe = slot?.recipeId ? recipes?.[slot.recipeId] : null;

                    return (
                      <div key={mealType.value} className="flex items-center gap-3">
                        <span className="text-xs font-medium text-khaki-beige w-16">
                          {mealType.label}
                        </span>
                        <div className="flex-1">
                          <MealSlotCell
                            slotId={slotId}
                            recipe={recipe ?? null}
                            servings={slot?.servings ?? 1}
                            onRemove={() => removeFromSlot(day.value, mealType.value)}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty state */}
        {!hasAnyMeals && (
          <div className="text-center py-8">
            <p className="text-olive-leaf/70 mb-4">No meals planned for this week yet.</p>
            <Link to="/recipes">
              <Button>Browse Recipes</Button>
            </Link>
          </div>
        )}
      </div>

    </DndContext>
  );
}
