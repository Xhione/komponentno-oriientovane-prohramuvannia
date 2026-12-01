import { Link } from 'react-router';
import { Button, Card, DataTable, IconButton, Text } from '../../design-system/index.js';
import MagnitudeBadge from '../MagnitudeBadge.jsx';
import { useDashboardStore } from '../../store/useDashboardStore.js';
import { selectClearFavorites, selectFavorites, selectRemoveFavorite } from '../../store/selectors.js';
import { formatTime } from '../../utils/format.js';

function FavoritesWidget() {
  const favorites = useDashboardStore(selectFavorites);
  const removeFavorite = useDashboardStore(selectRemoveFavorite);
  const clearFavorites = useDashboardStore(selectClearFavorites);

  const columns = [
    { key: 'magnitude', header: 'Магнітуда', render: (item) => <MagnitudeBadge magnitude={item.magnitude} /> },
    {
      key: 'place',
      header: 'Місце',
      render: (item) => (
        <Link to={`/event/${item.id}`} className="app-link">
          {item.place}
        </Link>
      ),
    },
    { key: 'time', header: 'Час', nowrap: true, render: (item) => formatTime(item.time) },
    {
      key: 'remove',
      header: '',
      align: 'right',
      render: (item) => (
        <IconButton icon="✕" size="sm" label={`Прибрати ${item.place} з обраного`} onClick={() => removeFavorite(item.id)} />
      ),
    },
  ];

  return (
    <Card
      title={`★ Обране (${favorites.length})`}
      fullWidth
      actions={
        favorites.length > 0 && (
          <Button variant="ghost" size="sm" onClick={clearFavorites}>
            Очистити обране
          </Button>
        )
      }
    >
      {favorites.length === 0 ? (
        <Text tone="muted">Позначте події зірочкою ☆ у таблиці, щоб швидко повертатися до них.</Text>
      ) : (
        <DataTable columns={columns} rows={favorites} />
      )}
    </Card>
  );
}

export default FavoritesWidget;
