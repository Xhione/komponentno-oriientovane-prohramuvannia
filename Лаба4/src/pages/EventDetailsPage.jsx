import { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { useEarthquakeDetails } from '../hooks/useEarthquakeDetails.js';
import EventDetails from '../components/details/EventDetails.jsx';
import Loader from '../components/status/Loader.jsx';
import ErrorMessage from '../components/status/ErrorMessage.jsx';
import EmptyState from '../components/status/EmptyState.jsx';

// Сторінка деталей (container): id береться з URL, а не з глобального стану.
function EventDetailsPage() {
  const { id } = useParams();
  const { data, loading, error, notFound, refetch } = useEarthquakeDetails(id);

  // Нова сторінка — починаємо зверху (при переході зі скроленої таблиці).
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  return (
    <div className="page">
      <Link to="/" className="btn back-link">
        ← Назад до дашборду
      </Link>

      {loading && <Loader text="Завантажуємо деталі події…" />}
      {!loading && notFound && <EmptyState text={`Подію з id «${id}» не знайдено.`} />}
      {!loading && error && <ErrorMessage message={error.message} onRetry={refetch} />}
      {!loading && data && <EventDetails event={data} />}
    </div>
  );
}

export default EventDetailsPage;
