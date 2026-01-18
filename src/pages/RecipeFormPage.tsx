import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm, useFieldArray } from 'react-hook-form';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../db/database';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { CUISINES, MEAL_TYPES, FOOD_TYPES, AISLES, UNITS } from '../constants';
import type { Recipe, Cuisine, MealType, FoodType, Aisle, Unit } from '../types';

interface RecipeFormData {
  name: string;
  cuisine: Cuisine;
  mealType: MealType;
  foodType: FoodType;
  servings: number;
  prepTimeMinutes: number | null;
  cookTimeMinutes: number | null;
  ovenTempCelsius: number | null;
  ingredients: {
    id: string;
    name: string;
    quantity: number | null;
    unit: Unit | null;
    aisle: Aisle;
    notes: string | null;
  }[];
  instructions: { step: string }[];
  notes: string | null;
}

export function RecipeFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = Boolean(id) && id !== 'new';
  const [isLoading, setIsLoading] = useState(isEditing);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RecipeFormData>({
    defaultValues: {
      name: '',
      cuisine: 'other',
      mealType: 'dinner',
      foodType: 'vegetarian',
      servings: 4,
      prepTimeMinutes: null,
      cookTimeMinutes: null,
      ovenTempCelsius: null,
      ingredients: [{ id: uuidv4(), name: '', quantity: null, unit: null, aisle: 'other', notes: null }],
      instructions: [{ step: '' }],
      notes: null,
    },
  });

  const {
    fields: ingredientFields,
    append: appendIngredient,
    remove: removeIngredient,
  } = useFieldArray({ control, name: 'ingredients' });

  const {
    fields: instructionFields,
    append: appendInstruction,
    remove: removeInstruction,
  } = useFieldArray({ control, name: 'instructions' });

  // Load existing recipe for editing
  useEffect(() => {
    const loadRecipe = async () => {
      if (isEditing && id) {
        const recipe = await db.recipes.get(id);
        if (recipe) {
          reset({
            name: recipe.name,
            cuisine: recipe.cuisine,
            mealType: recipe.mealType,
            foodType: recipe.foodType,
            servings: recipe.servings,
            prepTimeMinutes: recipe.prepTimeMinutes,
            cookTimeMinutes: recipe.cookTimeMinutes,
            ovenTempCelsius: recipe.ovenTempCelsius,
            ingredients: recipe.ingredients,
            instructions: recipe.instructions.map((step) => ({ step })),
            notes: recipe.notes,
          });
        }
        setIsLoading(false);
      }
    };
    loadRecipe();
  }, [id, isEditing, reset]);

  const onSubmit = async (data: RecipeFormData) => {
    const recipe: Recipe = {
      id: isEditing && id ? id : uuidv4(),
      name: data.name,
      cuisine: data.cuisine,
      mealType: data.mealType,
      foodType: data.foodType,
      servings: data.servings,
      prepTimeMinutes: data.prepTimeMinutes,
      cookTimeMinutes: data.cookTimeMinutes,
      ovenTempCelsius: data.ovenTempCelsius,
      ingredients: data.ingredients.filter((i) => i.name.trim()),
      instructions: data.instructions.map((i) => i.step).filter((s) => s.trim()),
      notes: data.notes || null,
      imageUrl: null,
      isSeeded: false,
      createdAt: isEditing ? new Date().toISOString() : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (isEditing) {
      await db.recipes.put(recipe);
    } else {
      await db.recipes.add(recipe);
    }

    navigate(`/recipes/${recipe.id}`);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-olive-leaf">Loading recipe...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1 text-olive-leaf hover:text-olive-leaf/70 transition-colors cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <h1 className="text-2xl font-bold text-olive-leaf">
        {isEditing ? 'Edit Recipe' : 'Add Recipe'}
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Basic info */}
        <div className="space-y-4">
          <Input
            label="Recipe Name"
            {...register('name', { required: 'Recipe name is required' })}
            error={errors.name?.message}
            placeholder="e.g., Spaghetti Bolognese"
          />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-olive-leaf mb-1">
                Cuisine
              </label>
              <select
                {...register('cuisine')}
                className="w-full px-3 py-2 bg-white border border-alabaster-grey rounded-lg text-olive-leaf focus:outline-none focus:ring-2 focus:ring-olive-leaf"
              >
                {CUISINES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-olive-leaf mb-1">
                Meal Type
              </label>
              <select
                {...register('mealType')}
                className="w-full px-3 py-2 bg-white border border-alabaster-grey rounded-lg text-olive-leaf focus:outline-none focus:ring-2 focus:ring-olive-leaf"
              >
                {MEAL_TYPES.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-olive-leaf mb-1">
                Food Type
              </label>
              <select
                {...register('foodType')}
                className="w-full px-3 py-2 bg-white border border-alabaster-grey rounded-lg text-olive-leaf focus:outline-none focus:ring-2 focus:ring-olive-leaf"
              >
                {FOOD_TYPES.map((f) => (
                  <option key={f.value} value={f.value}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>

            <Input
              label="Servings"
              type="number"
              min={1}
              max={20}
              {...register('servings', { valueAsNumber: true, min: 1, max: 20 })}
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <Input
              label="Prep Time (min)"
              type="number"
              min={0}
              {...register('prepTimeMinutes', { valueAsNumber: true })}
            />
            <Input
              label="Cook Time (min)"
              type="number"
              min={0}
              {...register('cookTimeMinutes', { valueAsNumber: true })}
            />
            <Input
              label="Oven Temp (°C)"
              type="number"
              min={0}
              {...register('ovenTempCelsius', { valueAsNumber: true })}
            />
          </div>
        </div>

        {/* Ingredients */}
        <div>
          <h2 className="text-lg font-semibold text-olive-leaf mb-3">Ingredients</h2>
          <div className="space-y-3">
            {ingredientFields.map((field, index) => (
              <div key={field.id} className="flex gap-2 items-start">
                <div className="grid grid-cols-12 gap-2 flex-1">
                  <input
                    {...register(`ingredients.${index}.quantity`, { valueAsNumber: true })}
                    type="number"
                    step="0.1"
                    placeholder="Qty"
                    className="col-span-2 px-2 py-2 bg-white border border-alabaster-grey rounded-lg text-olive-leaf text-sm focus:outline-none focus:ring-2 focus:ring-olive-leaf"
                  />
                  <select
                    {...register(`ingredients.${index}.unit`)}
                    className="col-span-2 px-2 py-2 bg-white border border-alabaster-grey rounded-lg text-olive-leaf text-sm focus:outline-none focus:ring-2 focus:ring-olive-leaf"
                  >
                    <option value="">-</option>
                    {UNITS.map((u) => (
                      <option key={u.value} value={u.value}>
                        {u.label}
                      </option>
                    ))}
                  </select>
                  <input
                    {...register(`ingredients.${index}.name`)}
                    placeholder="Ingredient name"
                    className="col-span-4 px-2 py-2 bg-white border border-alabaster-grey rounded-lg text-olive-leaf text-sm focus:outline-none focus:ring-2 focus:ring-olive-leaf"
                  />
                  <select
                    {...register(`ingredients.${index}.aisle`)}
                    className="col-span-3 px-2 py-2 bg-white border border-alabaster-grey rounded-lg text-olive-leaf text-sm focus:outline-none focus:ring-2 focus:ring-olive-leaf"
                  >
                    {AISLES.map((a) => (
                      <option key={a.value} value={a.value}>
                        {a.label}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => removeIngredient(index)}
                    className="col-span-1 p-2 text-khaki-beige hover:text-error transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() =>
              appendIngredient({
                id: uuidv4(),
                name: '',
                quantity: null,
                unit: null,
                aisle: 'other',
                notes: null,
              })
            }
            className="mt-2"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Ingredient
          </Button>
        </div>

        {/* Instructions */}
        <div>
          <h2 className="text-lg font-semibold text-olive-leaf mb-3">Instructions</h2>
          <div className="space-y-3">
            {instructionFields.map((field, index) => (
              <div key={field.id} className="flex gap-2 items-start">
                <span className="flex-shrink-0 w-8 h-8 bg-olive-leaf text-white rounded-full flex items-center justify-center font-semibold text-sm mt-1">
                  {index + 1}
                </span>
                <textarea
                  {...register(`instructions.${index}.step`)}
                  placeholder="Describe this step..."
                  rows={2}
                  className="flex-1 px-3 py-2 bg-white border border-alabaster-grey rounded-lg text-olive-leaf resize-none focus:outline-none focus:ring-2 focus:ring-olive-leaf"
                />
                <button
                  type="button"
                  onClick={() => removeInstruction(index)}
                  className="p-2 text-khaki-beige hover:text-error transition-colors cursor-pointer mt-1"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => appendInstruction({ step: '' })}
            className="mt-2"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Step
          </Button>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-olive-leaf mb-1">
            Notes (optional)
          </label>
          <textarea
            {...register('notes')}
            placeholder="Tips, substitutions, etc."
            rows={3}
            className="w-full px-3 py-2 bg-white border border-alabaster-grey rounded-lg text-olive-leaf resize-none focus:outline-none focus:ring-2 focus:ring-olive-leaf"
          />
        </div>

        {/* Submit */}
        <div className="flex gap-3">
          <Button type="button" variant="secondary" onClick={() => navigate(-1)}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : isEditing ? 'Save Changes' : 'Add Recipe'}
          </Button>
        </div>
      </form>
    </div>
  );
}
