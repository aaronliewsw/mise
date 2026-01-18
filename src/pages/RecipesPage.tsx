import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, X } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';
import { seedRecipes } from '../db/seed';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { useUIStore } from '../stores/useUIStore';
import { CUISINES, MEAL_TYPES, FOOD_TYPES } from '../constants';
import type { Recipe } from '../types';

function RecipeCard({ recipe }: { recipe: Recipe }) {
  const ingredientPreview = recipe.ingredients
    .slice(0, 3)
    .map((i) => i.name)
    .join(', ');
  const moreCount = recipe.ingredients.length - 3;

  return (
    <Link to={`/recipes/${recipe.id}`}>
      <Card hoverable className="h-full">
        <h3 className="text-lg font-semibold text-olive-leaf mb-1">{recipe.name}</h3>
        <div className="flex gap-2 mb-2">
          <span className="text-xs px-2 py-0.5 bg-ivory-mist text-palm-leaf rounded-full capitalize">
            {recipe.cuisine}
          </span>
          <span className="text-xs px-2 py-0.5 bg-ivory-mist text-palm-leaf rounded-full capitalize">
            {recipe.mealType}
          </span>
        </div>
        <p className="text-sm text-olive-leaf/70">
          {ingredientPreview}
          {moreCount > 0 && `, +${moreCount} more`}
        </p>
      </Card>
    </Link>
  );
}

function FilterChip({
  label,
  isActive,
  onClick,
}: {
  label: string;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 text-sm rounded-full transition-colors cursor-pointer ${
        isActive
          ? 'bg-olive-leaf text-white'
          : 'bg-white border border-alabaster-grey text-olive-leaf hover:border-olive-leaf'
      }`}
    >
      {label}
    </button>
  );
}

export function RecipesPage() {
  const [isSeeding, setIsSeeding] = useState(false);
  const {
    recipeFilters,
    setRecipeSearch,
    toggleCuisineFilter,
    toggleMealTypeFilter,
    toggleFoodTypeFilter,
    clearFilters,
  } = useUIStore();

  // Seed database on first load if empty
  useEffect(() => {
    const seedDatabase = async () => {
      const count = await db.recipes.count();
      if (count === 0) {
        setIsSeeding(true);
        await db.recipes.bulkAdd(seedRecipes);
        setIsSeeding(false);
      }
    };
    seedDatabase();
  }, []);

  const recipes = useLiveQuery(async () => {
    let query = db.recipes.orderBy('name');
    const allRecipes = await query.toArray();

    // Apply filters
    return allRecipes.filter((recipe) => {
      // Search filter
      if (
        recipeFilters.search &&
        !recipe.name.toLowerCase().includes(recipeFilters.search.toLowerCase())
      ) {
        return false;
      }
      // Cuisine filter
      if (
        recipeFilters.cuisines.length > 0 &&
        !recipeFilters.cuisines.includes(recipe.cuisine)
      ) {
        return false;
      }
      // Meal type filter
      if (
        recipeFilters.mealTypes.length > 0 &&
        !recipeFilters.mealTypes.includes(recipe.mealType)
      ) {
        return false;
      }
      // Food type filter
      if (
        recipeFilters.foodTypes.length > 0 &&
        !recipeFilters.foodTypes.includes(recipe.foodType)
      ) {
        return false;
      }
      return true;
    });
  }, [recipeFilters]);

  const hasActiveFilters =
    recipeFilters.search ||
    recipeFilters.cuisines.length > 0 ||
    recipeFilters.mealTypes.length > 0 ||
    recipeFilters.foodTypes.length > 0;

  if (isSeeding) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-olive-leaf">Loading recipes...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-olive-leaf">Recipes</h1>
        <Link to="/recipes/new">
          <Button size="sm">
            <Plus className="h-4 w-4 mr-1" />
            Add Recipe
          </Button>
        </Link>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-khaki-beige" />
        <Input
          type="text"
          placeholder="Search recipes..."
          value={recipeFilters.search}
          onChange={(e) => setRecipeSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Filters */}
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {CUISINES.map((cuisine) => (
            <FilterChip
              key={cuisine.value}
              label={cuisine.label}
              isActive={recipeFilters.cuisines.includes(cuisine.value)}
              onClick={() => toggleCuisineFilter(cuisine.value)}
            />
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {MEAL_TYPES.map((mealType) => (
            <FilterChip
              key={mealType.value}
              label={mealType.label}
              isActive={recipeFilters.mealTypes.includes(mealType.value)}
              onClick={() => toggleMealTypeFilter(mealType.value)}
            />
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {FOOD_TYPES.map((foodType) => (
            <FilterChip
              key={foodType.value}
              label={foodType.label}
              isActive={recipeFilters.foodTypes.includes(foodType.value)}
              onClick={() => toggleFoodTypeFilter(foodType.value)}
            />
          ))}
        </div>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1 text-sm text-olive-leaf hover:text-olive-leaf/70 cursor-pointer"
          >
            <X className="h-4 w-4" />
            Clear filters
          </button>
        )}
      </div>

      {/* Recipe grid */}
      {recipes && recipes.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-olive-leaf/70">
            {hasActiveFilters
              ? 'No recipes match your filters.'
              : 'No recipes yet. Add your first recipe!'}
          </p>
        </div>
      )}
    </div>
  );
}
