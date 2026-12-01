import { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { Button, Grid, StatusMessage } from '../design-system/index.js';
import { useEarthquakeDetails } from '../hooks/useEarthquakeDetails.js';
import EventDetails from '../components/details/EventDetails.jsx';

// Сторінка деталей (container): id береться з URL, а не з глобального стану.
function EventDetailsPage() {
  const { id } = useParams();
  const { data, loading, error, notFound, refetch } = useEarthquakeDetails(id);

  // Нова сторінка — починаємо зверху (при переході зі скроленої таблиці).
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  return (
    <Grid direction="column" gap="4">
      <div>
        <Button as={Link} to="/" icon="←">
          Назад до дашборду
        </Button>
      </div>

      {loading && <StatusMessage variant="loading" title="Завантажуємо деталі події…" />}
      {!loading && notFound && (
        <StatusMessage variant="empty" title="Подію не знайдено" description={`Немає події з id «${id}».`} />
      )}
      {!loading && error && (
        <StatusMessage
          variant="error"
          title="Не вдалося завантажити подію"
          description={error.message}
          action={<Button onClick={refetch}>Спробувати ще раз</Button>}
        />
      )}
      {!loading && data && <EventDetails event={data} />}
    </Grid>
  );
}

export default EventDetailsPage;
