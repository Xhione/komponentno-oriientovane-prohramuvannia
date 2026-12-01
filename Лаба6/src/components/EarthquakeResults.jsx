import { Button, Card, StatusMessage } from '../design-system/index.js';
import KpiRow from './widgets/KpiRow.jsx';
import SortableEarthquakeTable from './table/SortableEarthquakeTable.jsx';
import MagnitudeDistributionWidget from './charts/MagnitudeDistributionWidget.jsx';
import { computeKpis } from '../utils/stats.js';

// Presentational: вирішує, який стан показати (loading / error / empty / дані).
function EarthquakeResults({ events, loading, error, onRetry, periodLabel }) {
  if (error) {
    return (
      <StatusMessage
        variant="error"
        title="Не вдалося завантажити дані"
        description={error.message}
        action={<Button onClick={onRetry}>Спробувати ще раз</Button>}
      />
    );
  }
  // Поки немає попередніх даних — повний лоадер; інакше показуємо старі дані до приходу нових.
  if (loading && events.length === 0) return <StatusMessage variant="loading" title="Завантажуємо землетруси…" />;
  if (events.length === 0) {
    return <StatusMessage variant="empty" title="Подій не знайдено" description="Спробуйте змінити фільтри." />;
  }

  return (
    <>
      <KpiRow kpis={computeKpis(events, { periodLabel })} />
      <MagnitudeDistributionWidget events={events} />
      <Card title={`Події ${periodLabel} (${events.length})`} fullWidth>
        <SortableEarthquakeTable events={events} />
      </Card>
    </>
  );
}

export default EarthquakeResults;
