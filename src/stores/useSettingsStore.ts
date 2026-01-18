import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserSettings } from '../types';

interface SettingsState extends UserSettings {
  setHouseholdSize: (size: number) => void;
  setUnitSystem: (system: 'metric' | 'imperial') => void;
  toggleDarkMode: () => void;
  setLastExportDate: (date: string) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      householdSize: 2,
      unitSystem: 'metric',
      darkMode: false,
      lastExportDate: null,
      setHouseholdSize: (size) => set({ householdSize: size }),
      setUnitSystem: (system) => set({ unitSystem: system }),
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
      setLastExportDate: (date) => set({ lastExportDate: date }),
    }),
    {
      name: 'settings-storage',
    }
  )
);
