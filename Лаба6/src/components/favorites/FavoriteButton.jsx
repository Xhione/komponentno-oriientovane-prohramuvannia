import { Button, IconButton } from '../../design-system/index.js';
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
  const icon = isFavorite ? '★' : '☆';

  if (withLabel) {
    return (
      <Button variant={isFavorite ? 'primary' : 'secondary'} icon={icon} onClick={handleClick} aria-pressed={isFavorite}>
        {label}
      </Button>
    );
  }

  return <IconButton icon={icon} label={label} active={isFavorite} size="sm" onClick={handleClick} />;
}

export default FavoriteButton;
