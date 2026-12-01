import { useDashboardStore } from '../../store/useDashboardStore.js';
import { selectIsFavorite, selectToggleFavorite } from '../../store/selectors.js';

// Connect-компонент: "обраність" читається селектором, зміна — через дію toggleFavorite.
function FavoriteButton({ event, withLabel = false }) {
  const isFavorite = useDashboardStore(selectIsFavorite(event.id));
  const toggleFavorite = useDashboardStore(selectToggleFavorite);

  const handleClick = (clickEvent) => {
    clickEvent.stopPropagation(); // щоб клік по зірці в рядку таблиці не відкривав деталі
    toggleFavorite(event);
  };

  const label = isFavorite ? 'Прибрати з обраного' : 'Додати в обране';

  return (
    <button
      type="button"
      className={`favorite-button ${isFavorite ? 'favorite-button--active' : ''}`}
      onClick={handleClick}
      aria-pressed={isFavorite}
      aria-label={label}
      title={label}
    >
      {isFavorite ? '★' : '☆'}
      {withLabel && <span className="favorite-button__label">{label}</span>}
    </button>
  );
}

export default FavoriteButton;
