import './AppHeader.css';

/**
 * Шапка застосунку: бренд (зліва), навігація та дії (справа).
 * Усі три зони — слоти (React-вузли), тому шапка не залежить від роутера чи store.
 */
function AppHeader({ brand, nav, actions }) {
  return (
    <header className="ds-app-header">
      <div className="ds-app-header__brand">{brand}</div>
      {nav && <nav className="ds-app-header__nav">{nav}</nav>}
      {actions && <div className="ds-app-header__actions">{actions}</div>}
    </header>
  );
}

export default AppHeader;
