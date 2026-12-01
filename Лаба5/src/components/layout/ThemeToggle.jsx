import Toggle from '../widgets/Toggle.jsx';
import { useDashboardStore, THEMES } from '../../store/useDashboardStore.js';
import { selectTheme, selectToggleTheme } from '../../store/selectors.js';

// Connect-компонент: читає тему селектором, змінює — дією store.
function ThemeToggle() {
  const theme = useDashboardStore(selectTheme);
  const toggleTheme = useDashboardStore(selectToggleTheme);
  const isDark = theme === THEMES.DARK;

  return <Toggle label={isDark ? '🌙 Темна' : '☀️ Світла'} checked={isDark} onChange={toggleTheme} />;
}

export default ThemeToggle;
