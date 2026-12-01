import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { DEFAULT_FILTERS } from '../constants/filters.js';
import { CHART_TYPES } from '../constants/charts.js';
import { THEMES } from '../design-system/tokens/index.js';

const getSystemTheme = () =>
  window.matchMedia?.('(prefers-color-scheme: dark)').matches ? THEMES.DARK : THEMES.LIGHT;

// Мінімальний "знімок" події для списку обраного (щоб показувати його без повторного запиту).
const toFavorite = ({ id, place, magnitude, time }) => ({ id, place, magnitude, time });

/**
 * Єдиний store дашборду (single source of truth).
 * Усі зміни — лише через дії (actions), що повертають НОВІ об'єкти/масиви (імутабельно).
 */
export const useDashboardStore = create(
  persist(
    (set) => ({
      // ---- фільтри ----
      filters: DEFAULT_FILTERS,
      setFilters: (filters) => set({ filters: { ...filters } }),
      resetFilters: () => set({ filters: DEFAULT_FILTERS }),

      // ---- обране ----
      favorites: [],
      toggleFavorite: (event) =>
        set((state) => ({
          favorites: state.favorites.some((item) => item.id === event.id)
            ? state.favorites.filter((item) => item.id !== event.id)
            : [...state.favorites, toFavorite(event)],
        })),
      removeFavorite: (eventId) =>
        set((state) => ({ favorites: state.favorites.filter((item) => item.id !== eventId) })),
      clearFavorites: () => set({ favorites: [] }),

      // ---- тема ----
      theme: getSystemTheme(),
      toggleTheme: () => set((state) => ({ theme: state.theme === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK })),

      // ---- графік ----
      chartType: CHART_TYPES.BAR,
      setChartType: (chartType) => set({ chartType }),
    }),
    {
      name: 'eq-dashboard-store',
      storage: createJSONStorage(() => localStorage),
      // Зберігаємо між сесіями лише користувацькі налаштування, не фільтри.
      partialize: ({ favorites, theme, chartType }) => ({ favorites, theme, chartType }),
    },
  ),
);
