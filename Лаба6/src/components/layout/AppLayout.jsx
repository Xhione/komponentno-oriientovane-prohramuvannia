import { NavLink, Outlet } from 'react-router';
import { AppHeader, Badge } from '../../design-system/index.js';
import ThemeToggle from './ThemeToggle.jsx';
import { useApplyTheme } from '../../hooks/useApplyTheme.js';
import { useDashboardStore } from '../../store/useDashboardStore.js';
import { selectFavoritesCount } from '../../store/selectors.js';

// Спільний каркас для всіх сторінок: шапка (організм AppHeader) + <Outlet/>.
function AppLayout() {
  useApplyTheme();
  const favoritesCount = useDashboardStore(selectFavoritesCount);

  return (
    <div className="app-shell">
      <AppHeader
        brand={<NavLink to="/">🌍 Моніторинг землетрусів</NavLink>}
        nav={
          <>
            <NavLink to="/" end>
              Дашборд
            </NavLink>
            <Badge tone="primary" size="sm">
              ★ {favoritesCount}
            </Badge>
          </>
        }
        actions={<ThemeToggle />}
      />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
