import { useEffect } from 'react';
import { useDashboardStore } from '../store/useDashboardStore.js';
import { selectTheme } from '../store/selectors.js';

// Синхронізує тему зі store з атрибутом data-theme на <html>:
// дизайн-токени перевизначають семантичні кольори для [data-theme='dark'].
export function useApplyTheme() {
  const theme = useDashboardStore(selectTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
}
