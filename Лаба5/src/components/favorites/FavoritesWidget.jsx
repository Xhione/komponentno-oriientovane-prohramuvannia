import { Link } from 'react-router';
import Widget from '../layout/Widget.jsx';
import { useDashboardStore } from '../../store/useDashboardStore.js';
import { selectClearFavorites, selectFavorites, selectRemoveFavorite } from '../../store/selectors.js';
import { formatMagnitude, formatTime } from '../../utils/format.js';

function FavoritesWidget() {
  const favorites = useDashboardStore(selectFavorites);
  const removeFavorite = useDashboardStore(selectRemoveFavorite);
  const clearFavorites = useDashboardStore(selectClearFavorites);

  return (
    <Widget title={`★ Обране (${favorites.length})`} wide>
      {favorites.length === 0 ? (
        <p className="muted">Позначте події зірочкою ☆ у таблиці, щоб швидко повертатися до них.</p>
      ) : (
        <>
          <ul className="favorites-list">
            {favorites.map(({ id, place, magnitude, time }) => (
              <li key={id} className="favorites-list__item">
                <Link to={`/event/${id}`} className="favorites-list__link">
                  <strong>{formatMagnitude(magnitude)}</strong> {place}
                  <span className="muted"> · {formatTime(time)}</span>
                </Link>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => removeFavorite(id)}
                  aria-label={`Прибрати ${place} з обраного`}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
          <button type="button" className="btn btn--ghost" onClick={clearFavorites}>
            Очистити обране
          </button>
        </>
      )}
    </Widget>
  );
}

export default FavoritesWidget;
