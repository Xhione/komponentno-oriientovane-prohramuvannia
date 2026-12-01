import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { DEFAULT_FILTERS } from '../constants/filters.js';

const FiltersContext = createContext(null);

// Активні фільтри живуть тут — панель фільтрів і сторінка дашборду читають їх без prop drilling.
// Завдяки провайдеру на рівні застосунку фільтри зберігаються при переході на сторінку деталей і назад.
export function FiltersProvider({ children }) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const resetFilters = useCallback(() => setFilters(DEFAULT_FILTERS), []);

  const value = useMemo(() => ({ filters, setFilters, resetFilters }), [filters, resetFilters]);

  return <FiltersContext.Provider value={value}>{children}</FiltersContext.Provider>;
}

export function useFilters() {
  const context = useContext(FiltersContext);
  if (!context) throw new Error('useFilters має використовуватися всередині <FiltersProvider>');
  return context;
}
