import KpiRow from './widgets/KpiRow.jsx';
import ThemedSection from './widgets/ThemedSection.jsx';
import SortableEarthquakeTable from './table/SortableEarthquakeTable.jsx';
import Loader from './status/Loader.jsx';
import ErrorMessage from './status/ErrorMessage.jsx';
import EmptyState from './status/EmptyState.jsx';
import { computeKpis } from '../utils/stats.js';

// Presentational: вирішує, який стан показати (loading / error / empty / дані).
function EarthquakeResults({ events, loading, error, onRetry, periodLabel }) {
  if (error) return <ErrorMessage message={error.message} onRetry={onRetry} />;
  // Поки немає попередніх даних — повний лоадер; інакше показуємо старі дані до приходу нових.
  if (loading && events.length === 0) return <Loader text="Завантажуємо землетруси…" />;
  if (events.length === 0) return <EmptyState text="За обраними фільтрами подій не знайдено." />;

  return (
    <>
      <KpiRow kpis={computeKpis(events, { periodLabel })} />
      <ThemedSection title={`Події ${periodLabel} (${events.length})`}>
        <SortableEarthquakeTable events={events} />
      </ThemedSection>
    </>
  );
}

export default EarthquakeResults;
