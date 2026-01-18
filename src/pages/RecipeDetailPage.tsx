import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  ArrowLeft,
  Clock,
  Users,
  Thermometer,
  Plus,
  Minus,
  Edit,
  Trash2,
  Calendar,
} from 'lucide-react';
import { db } from '../db/database';
import { Button } from '../components/ui/Button';
import { DAYS_OF_WEEK, SLOT_MEAL_TYPES } from '../constants';
import type { DayOfWeek, SlotMealType } from '../types';

function AddToMealPlanModal({
  recipeId,
  servings,
  onClose,
}: {
  recipeId: string;
  servings: number;
  onClose: () => void;
}) {
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>('monday');
  const [selectedSlot, setSelectedSlot] = useState<SlotMealType>('dinner');
  const navigate = useNavigate();

  const handleAdd = async () => {
    // Get or create current week's meal plan
    const today = new Date();
    const monday = new Date(today);
    monday.setDate(today.getDate() - today.getDay() + 1);
    monday.setHours(0, 0, 0, 0);

    // Use local date format to avoid timezone issues
    const year = monday.getFullYear();
    const month = String(monday.getMonth() + 1).padStart(2, '0');
    const day = String(monday.getDate()).padStart(2, '0');
    const weekStartDate = `${year}-${month}-${day}`;

    let mealPlan = await db.mealPlans.where('weekStartDate').equals(weekStartDate).first();

    if (!mealPlan) {
      // Create new meal plan with empty slots
      const slots = DAYS_OF_WEEK.flatMap((day) =>
        SLOT_MEAL_TYPES.map((slot) => ({
          id: `${day.value}-${slot.value}`,
          dayOfWeek: day.value,
          mealType: slot.value,
          recipeId: null,
          servings: 1,
        }))
      );

      mealPlan = {
        id: crypto.randomUUID(),
        weekStartDate,
        slots,
        householdSize: 2,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      await db.mealPlans.add(mealPlan);
    }

    // Update the slot with the recipe
    const updatedSlots = mealPlan.slots.map((slot) => {
      if (slot.dayOfWeek === selectedDay && slot.mealType === selectedSlot) {
        return { ...slot, recipeId, servings };
      }
      return slot;
    });

    await db.mealPlans.put({
      ...mealPlan,
      slots: updatedSlots,
      updatedAt: new Date().toISOString(),
    });

    onClose();
    navigate('/meal-plan');
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 w-full max-w-sm">
        <h3 className="text-lg font-semibold text-olive-leaf mb-4">Add to Meal Plan</h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-olive-leaf mb-2">Day</label>
            <div className="grid grid-cols-4 gap-2">
              {DAYS_OF_WEEK.map((day) => (
                <button
                  key={day.value}
                  onClick={() => setSelectedDay(day.value)}
                  className={`px-2 py-1.5 text-sm rounded-lg transition-colors cursor-pointer ${
                    selectedDay === day.value
                      ? 'bg-olive-leaf text-white'
                      : 'bg-ivory-mist text-olive-leaf hover:bg-alabaster-grey'
                  }`}
                >
                  {day.short}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-olive-leaf mb-2">Meal</label>
            <div className="grid grid-cols-3 gap-2">
              {SLOT_MEAL_TYPES.map((slot) => (
                <button
                  key={slot.value}
                  onClick={() => setSelectedSlot(slot.value)}
                  className={`px-3 py-2 text-sm rounded-lg transition-colors cursor-pointer ${
                    selectedSlot === slot.value
                      ? 'bg-olive-leaf text-white'
                      : 'bg-ivory-mist text-olive-leaf hover:bg-alabaster-grey'
                  }`}
                >
                  {slot.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <Button variant="secondary" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button onClick={handleAdd} className="flex-1">
            Add
          </Button>
        </div>
      </div>
    </div>
  );
}

export function RecipeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [servings, setServings] = useState<number | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const recipe = useLiveQuery(async () => {
    if (!id) return null;
    const r = await db.recipes.get(id);
    if (r && servings === null) {
      setServings(r.servings);
    }
    return r;
  }, [id]);

  if (!recipe) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-olive-leaf">Recipe not found</p>
      </div>
    );
  }

  const currentServings = servings ?? recipe.servings;
  const scaleFactor = currentServings / recipe.servings;

  const formatQuantity = (quantity: number | null): string => {
    if (quantity === null) return '';
    const scaled = quantity * scaleFactor;
    if (scaled === Math.floor(scaled)) return String(scaled);
    if (scaled === 0.5) return '½';
    if (scaled === 0.25) return '¼';
    if (scaled === 0.75) return '¾';
    return scaled.toFixed(1);
  };

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this recipe?')) {
      await db.recipes.delete(recipe.id);
      navigate('/recipes');
    }
  };

  const totalTime =
    (recipe.prepTimeMinutes ?? 0) + (recipe.cookTimeMinutes ?? 0);

  return (
    <div className="space-y-6">
      {/* Back button */}
      <button
        onClick={() => navigate('/recipes')}
        className="flex items-center gap-1 text-olive-leaf hover:text-olive-leaf/70 transition-colors cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to recipes
      </button>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-olive-leaf">{recipe.name}</h1>
          <div className="flex flex-wrap gap-2 mt-2">
            <span className="text-sm px-3 py-1 bg-ivory-mist text-palm-leaf rounded-full capitalize">
              {recipe.cuisine}
            </span>
            <span className="text-sm px-3 py-1 bg-ivory-mist text-palm-leaf rounded-full capitalize">
              {recipe.mealType}
            </span>
            <span className="text-sm px-3 py-1 bg-ivory-mist text-palm-leaf rounded-full capitalize">
              {recipe.foodType}
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <Link to={`/recipes/${recipe.id}/edit`}>
            <Button variant="secondary" size="sm">
              <Edit className="h-4 w-4 mr-1" />
              Edit
            </Button>
          </Link>
          <Button variant="ghost" size="sm" onClick={handleDelete}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Meta info */}
      <div className="flex flex-wrap gap-6 text-olive-leaf">
        {totalTime > 0 && (
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-palm-leaf" />
            <span>
              {recipe.prepTimeMinutes && `${recipe.prepTimeMinutes} min prep`}
              {recipe.prepTimeMinutes && recipe.cookTimeMinutes && ' + '}
              {recipe.cookTimeMinutes && `${recipe.cookTimeMinutes} min cook`}
            </span>
          </div>
        )}
        {recipe.ovenTempCelsius && (
          <div className="flex items-center gap-2">
            <Thermometer className="h-5 w-5 text-palm-leaf" />
            <span>
              {recipe.ovenTempCelsius}°C ({Math.round(recipe.ovenTempCelsius * 1.8 + 32)}°F)
            </span>
          </div>
        )}
      </div>

      {/* Servings adjuster */}
      <div className="flex items-center gap-4 p-4 bg-white rounded-lg border border-alabaster-grey">
        <Users className="h-5 w-5 text-palm-leaf" />
        <span className="text-olive-leaf font-medium">Servings</span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setServings(Math.max(1, currentServings - 1))}
            className="p-1 rounded-lg bg-ivory-mist text-olive-leaf hover:bg-alabaster-grey transition-colors cursor-pointer"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-8 text-center font-semibold text-olive-leaf">
            {currentServings}
          </span>
          <button
            onClick={() => setServings(Math.min(20, currentServings + 1))}
            className="p-1 rounded-lg bg-ivory-mist text-olive-leaf hover:bg-alabaster-grey transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Add to meal plan button */}
      <Button onClick={() => setShowAddModal(true)} className="w-full sm:w-auto">
        <Calendar className="h-4 w-4 mr-2" />
        Add to Meal Plan
      </Button>

      {/* Ingredients */}
      <div>
        <h2 className="text-xl font-semibold text-olive-leaf mb-3">Ingredients</h2>
        <ul className="space-y-2">
          {recipe.ingredients.map((ingredient) => (
            <li
              key={ingredient.id}
              className="flex items-start gap-2 text-olive-leaf"
            >
              <span className="w-20 text-right font-medium shrink-0">
                {formatQuantity(ingredient.quantity)}
                {ingredient.unit && ` ${ingredient.unit}`}
              </span>
              <span>
                {ingredient.name}
                {ingredient.notes && (
                  <span className="text-olive-leaf/60"> ({ingredient.notes})</span>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Instructions */}
      <div>
        <h2 className="text-xl font-semibold text-olive-leaf mb-3">Instructions</h2>
        <ol className="space-y-4">
          {recipe.instructions.map((step, index) => (
            <li key={index} className="flex gap-4 text-olive-leaf">
              <span className="flex-shrink-0 w-8 h-8 bg-olive-leaf text-white rounded-full flex items-center justify-center font-semibold text-sm">
                {index + 1}
              </span>
              <p className="pt-1">{step}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Notes */}
      {recipe.notes && (
        <div className="p-4 bg-ivory-mist rounded-lg">
          <h3 className="font-semibold text-olive-leaf mb-1">Notes</h3>
          <p className="text-olive-leaf/80">{recipe.notes}</p>
        </div>
      )}

      {/* Add to meal plan modal */}
      {showAddModal && (
        <AddToMealPlanModal
          recipeId={recipe.id}
          servings={currentServings}
          onClose={() => setShowAddModal(false)}
        />
      )}
    </div>
  );
}
