// Presentational-компонент: показує один KPI. Жодного стану — лише props.
function getTrend(change) {
  if (change.startsWith('+')) return 'up';
  if (change.startsWith('-') || change.startsWith('−')) return 'down';
  return 'neutral';
}

function KpiCard({ title, value, change, hint }) {
  return (
    <article className="kpi-card">
      <h3 className="kpi-card__title">{title}</h3>
      <p className="kpi-card__value">{value}</p>
      {change && <span className={`kpi-card__change kpi-card__change--${getTrend(change)}`}>{change}</span>}
      {hint && <span className="kpi-card__hint">{hint}</span>}
    </article>
  );
}

export default KpiCard;
