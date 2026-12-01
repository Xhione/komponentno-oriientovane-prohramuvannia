import { NavLink, Outlet } from 'react-router';
import ThemeToggle from './ThemeToggle.jsx';
import { useApplyTheme } from '../../hooks/useApplyTheme.js';
import { useDashboardStore } from '../../store/useDashboardStore.js';
import { selectFavoritesCount } from '../../store/selectors.js';

// Спільний каркас для всіх сторінок: шапка з навігацією та перемикачем теми + <Outlet/>.
function AppLayout() {
  useApplyTheme();
  const favoritesCount = useDashboardStore(selectFavoritesCount);

  return (
    <div className="dashboard">
      <header className="app-header">
        <NavLink to="/" className="app-header__brand">
          🌍 Моніторинг землетрусів
        </NavLink>
        <nav className="app-header__nav">
          <NavLink to="/" end className="app-header__link">
            Дашборд
          </NavLink>
          <span className="app-header__counter" title="Подій в обраному">
            ★ {favoritesCount}
          </span>
        </nav>
        <ThemeToggle />
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
