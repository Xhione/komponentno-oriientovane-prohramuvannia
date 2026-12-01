import { Switch, THEMES } from '../../design-system/index.js';
import { useDashboardStore } from '../../store/useDashboardStore.js';
import { selectTheme, selectToggleTheme } from '../../store/selectors.js';

// Connect-компонент: читає тему селектором, змінює — дією store.
function ThemeToggle() {
  const theme = useDashboardStore(selectTheme);
  const toggleTheme = useDashboardStore(selectToggleTheme);
  const isDark = theme === THEMES.DARK;

  return <Switch label={isDark ? '🌙 Темна' : '☀️ Світла'} checked={isDark} onChange={toggleTheme} />;
}

export default ThemeToggle;
