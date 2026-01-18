import { useState } from 'react';
import { Download, LogOut, Moon, Sun, Users } from 'lucide-react';
import { db } from '../db/database';
import { Button } from '../components/ui/Button';
import { useSettingsStore } from '../stores/useSettingsStore';
import { useAuthStore } from '../stores/useAuthStore';

export function SettingsPage() {
  const { householdSize, unitSystem, darkMode, setHouseholdSize, setUnitSystem, toggleDarkMode } =
    useSettingsStore();
  const { user, logout } = useAuthStore();
  const [isExporting, setIsExporting] = useState(false);

  const exportData = async () => {
    setIsExporting(true);
    try {
      const recipes = await db.recipes.toArray();
      const mealPlans = await db.mealPlans.toArray();
      const pantryItems = await db.pantryItems.toArray();

      const data = {
        exportedAt: new Date().toISOString(),
        recipes,
        mealPlans,
        pantryItems,
        settings: {
          householdSize,
          unitSystem,
          darkMode,
        },
      };

      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `mise-export-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Export failed:', error);
      alert('Failed to export data. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-6 max-w-xl">
      <h1 className="text-2xl font-bold text-olive-leaf">Settings</h1>

      {/* User info */}
      {user && (
        <div className="bg-white rounded-lg border border-alabaster-grey p-4">
          <div className="flex items-center gap-4">
            {user.picture ? (
              <img
                src={user.picture}
                alt={user.name}
                className="h-12 w-12 rounded-full"
              />
            ) : (
              <div className="h-12 w-12 rounded-full bg-olive-leaf text-white flex items-center justify-center font-medium text-lg">
                {user.name.charAt(0)}
              </div>
            )}
            <div className="flex-1">
              <p className="font-semibold text-olive-leaf">{user.name}</p>
              <p className="text-sm text-olive-leaf/70">{user.email}</p>
            </div>
          </div>
        </div>
      )}

      {/* Household size */}
      <div className="bg-white rounded-lg border border-alabaster-grey p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Users className="h-5 w-5 text-palm-leaf" />
            <div>
              <p className="font-medium text-olive-leaf">Household Size</p>
              <p className="text-sm text-olive-leaf/70">
                Multiply recipe servings by this number
              </p>
            </div>
          </div>
          <select
            value={householdSize}
            onChange={(e) => setHouseholdSize(Number(e.target.value))}
            className="px-3 py-2 bg-ivory-mist border border-alabaster-grey rounded-lg text-olive-leaf focus:outline-none focus:ring-2 focus:ring-olive-leaf"
          >
            {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? 'person' : 'people'}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Unit system */}
      <div className="bg-white rounded-lg border border-alabaster-grey p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-olive-leaf">Unit System</p>
            <p className="text-sm text-olive-leaf/70">Display measurements in</p>
          </div>
          <div className="flex rounded-lg overflow-hidden border border-alabaster-grey">
            <button
              onClick={() => setUnitSystem('metric')}
              className={`px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                unitSystem === 'metric'
                  ? 'bg-olive-leaf text-white'
                  : 'bg-white text-olive-leaf hover:bg-ivory-mist'
              }`}
            >
              Metric
            </button>
            <button
              onClick={() => setUnitSystem('imperial')}
              className={`px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                unitSystem === 'imperial'
                  ? 'bg-olive-leaf text-white'
                  : 'bg-white text-olive-leaf hover:bg-ivory-mist'
              }`}
            >
              Imperial
            </button>
          </div>
        </div>
      </div>

      {/* Dark mode */}
      <div className="bg-white rounded-lg border border-alabaster-grey p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {darkMode ? (
              <Moon className="h-5 w-5 text-palm-leaf" />
            ) : (
              <Sun className="h-5 w-5 text-palm-leaf" />
            )}
            <div>
              <p className="font-medium text-olive-leaf">Dark Mode</p>
              <p className="text-sm text-olive-leaf/70">Coming soon</p>
            </div>
          </div>
          <button
            onClick={toggleDarkMode}
            disabled
            className={`w-12 h-6 rounded-full transition-colors cursor-not-allowed opacity-50 ${
              darkMode ? 'bg-olive-leaf' : 'bg-alabaster-grey'
            }`}
          >
            <div
              className={`w-5 h-5 bg-white rounded-full shadow transform transition-transform ${
                darkMode ? 'translate-x-6' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Export data */}
      <div className="bg-white rounded-lg border border-alabaster-grey p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Download className="h-5 w-5 text-palm-leaf" />
            <div>
              <p className="font-medium text-olive-leaf">Export Data</p>
              <p className="text-sm text-olive-leaf/70">
                Download all your recipes, meal plans, and settings
              </p>
            </div>
          </div>
          <Button variant="secondary" size="sm" onClick={exportData} disabled={isExporting}>
            {isExporting ? 'Exporting...' : 'Export'}
          </Button>
        </div>
      </div>

      {/* Sign out */}
      <div className="pt-4">
        <Button variant="ghost" onClick={logout} className="text-error hover:bg-error/10">
          <LogOut className="h-4 w-4 mr-2" />
          Sign Out
        </Button>
      </div>

      {/* Version */}
      <p className="text-center text-sm text-khaki-beige">Mise v1.0.0</p>
    </div>
  );
}
