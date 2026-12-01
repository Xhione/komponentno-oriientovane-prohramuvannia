import { useEffect, useState } from 'react';
import { fetchEarthquakesForDay } from '../api/usgsApi.js';
import { computeKpis } from '../utils/stats.js';
import KpiRow from '../components/widgets/KpiRow.jsx';
import ThemedSection from '../components/widgets/ThemedSection.jsx';
import SortableEarthquakeTable from '../components/table/SortableEarthquakeTable.jsx';
import Loader from '../components/status/Loader.jsx';
import ErrorMessage from '../components/status/ErrorMessage.jsx';
import EmptyState from '../components/status/EmptyState.jsx';

// Container: відповідає за дані (запит, стани), а відображення делегує presentational-компонентам.
function EarthquakeDashboardContainer() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetchEarthquakesForDay({ signal: controller.signal })
      .then((data) => setEvents(data))
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    // Скасовуємо запит при розмонтуванні / повторному запуску ефекту.
    return () => controller.abort();
  }, [reloadKey]);

  const handleRetry = () => setReloadKey((key) => key + 1);

  if (loading) return <Loader text="Завантажуємо землетруси за останню добу…" />;
  if (error) return <ErrorMessage message={error} onRetry={handleRetry} />;
  if (events.length === 0) return <EmptyState text="За останню добу подій не зафіксовано." />;

  return (
    <>
      <KpiRow kpis={computeKpis(events)} />
      <ThemedSection title={`Події за добу (${events.length})`}>
        <SortableEarthquakeTable events={events} />
      </ThemedSection>
    </>
  );
}

export default EarthquakeDashboardContainer;
