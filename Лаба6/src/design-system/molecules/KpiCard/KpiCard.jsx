import Text from '../../atoms/Text/Text.jsx';
import './KpiCard.css';

function detectTrend(change) {
  if (!change) return 'neutral';
  if (change.startsWith('+')) return 'up';
  if (change.startsWith('-') || change.startsWith('−')) return 'down';
  return 'neutral';
}

/**
 * KPI-картка: заголовок, значення, зміна (тренд) та підказка.
 * @param invertTrend  якщо зростання — це погано (напр. кількість землетрусів), колір тренду інвертується
 */
function KpiCard({ title, value, change, hint, invertTrend = false }) {
  const trend = detectTrend(change);
  const isPositive = trend === 'up' ? !invertTrend : trend === 'down' ? invertTrend : null;
  const trendTone = isPositive == null ? 'muted' : isPositive ? 'success' : 'danger';

  return (
    <article className="ds-kpi-card">
      <Text as="h3" size="sm" tone="muted" weight="medium">
        {title}
      </Text>
      <p className="ds-kpi-card__value">{value}</p>
      {change && (
        <Text as="span" size="sm" weight="semibold" tone={trendTone}>
          {change}
        </Text>
      )}
      {hint && (
        <Text as="span" size="xs" tone="muted" className="ds-kpi-card__hint">
          {hint}
        </Text>
      )}
    </article>
  );
}

export default KpiCard;
