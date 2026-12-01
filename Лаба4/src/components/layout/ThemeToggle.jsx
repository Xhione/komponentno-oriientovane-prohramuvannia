import Toggle from '../widgets/Toggle.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';

// Читає тему напряму з контексту — жодних props від батьків.
function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return <Toggle label={isDark ? '🌙 Темна' : '☀️ Світла'} checked={isDark} onChange={toggleTheme} />;
}

export default ThemeToggle;
