import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Plus, Trash2, Search, Package } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../db/database';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export function PantryPage() {
  const [newItem, setNewItem] = useState('');
  const [search, setSearch] = useState('');

  const pantryItems = useLiveQuery(async () => {
    return db.pantryItems.orderBy('ingredientName').toArray();
  }, []);

  const filteredItems = pantryItems?.filter((item) =>
    item.ingredientName.toLowerCase().includes(search.toLowerCase())
  );

  const addItem = async () => {
    if (!newItem.trim()) return;

    const exists = pantryItems?.some(
      (item) => item.ingredientName.toLowerCase() === newItem.toLowerCase().trim()
    );

    if (exists) {
      alert('This item is already in your pantry.');
      return;
    }

    await db.pantryItems.add({
      id: uuidv4(),
      ingredientName: newItem.toLowerCase().trim(),
      addedAt: new Date().toISOString(),
    });

    setNewItem('');
  };

  const removeItem = async (id: string) => {
    await db.pantryItems.delete(id);
  };

  const clearAll = async () => {
    if (confirm('Are you sure you want to clear all pantry items?')) {
      await db.pantryItems.clear();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-olive-leaf">Pantry</h1>
          <p className="text-sm text-olive-leaf/70">
            Mark ingredients you already have at home
          </p>
        </div>
        {pantryItems && pantryItems.length > 0 && (
          <Button variant="ghost" size="sm" onClick={clearAll}>
            Clear All
          </Button>
        )}
      </div>

      {/* Add new item */}
      <div className="flex gap-2">
        <Input
          placeholder="Add ingredient to pantry..."
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addItem()}
          className="flex-1"
        />
        <Button onClick={addItem} disabled={!newItem.trim()}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {/* Search */}
      {pantryItems && pantryItems.length > 5 && (
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-khaki-beige" />
          <Input
            type="text"
            placeholder="Search pantry..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
      )}

      {/* Pantry items list */}
      {filteredItems && filteredItems.length > 0 ? (
        <div className="bg-white rounded-lg border border-alabaster-grey divide-y divide-alabaster-grey">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-4 hover:bg-ivory-mist transition-colors"
            >
              <div className="flex items-center gap-3">
                <Package className="h-5 w-5 text-palm-leaf" />
                <span className="text-olive-leaf capitalize">{item.ingredientName}</span>
              </div>
              <button
                onClick={() => removeItem(item.id)}
                className="p-2 text-khaki-beige hover:text-error transition-colors cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Package className="h-12 w-12 text-khaki-beige mx-auto mb-4" />
          <p className="text-olive-leaf/70">
            {search
              ? 'No matching items found.'
              : 'Your pantry is empty. Add ingredients you have at home.'}
          </p>
        </div>
      )}

      {/* Info */}
      <div className="p-4 bg-ivory-mist rounded-lg">
        <p className="text-sm text-olive-leaf/70">
          Items in your pantry will be marked on your shopping list so you know what
          you already have.
        </p>
      </div>
    </div>
  );
}
