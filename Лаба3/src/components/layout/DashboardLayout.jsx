// Каркас сторінки: шапка + сітка віджетів. Вміст передається через children.
function DashboardLayout({ title, subtitle, children }) {
  return (
    <div className="dashboard">
      <header className="dashboard__header">
        <h1 className="dashboard__title">{title}</h1>
        {subtitle && <p className="dashboard__subtitle">{subtitle}</p>}
      </header>
      <main className="dashboard__grid">{children}</main>
    </div>
  );
}

export default DashboardLayout;
