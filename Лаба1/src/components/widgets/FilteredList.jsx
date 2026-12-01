import { useState } from 'react';
import CategorySelect from './CategorySelect.jsx';
import EventListItem from './EventListItem.jsx';
import { ALL_CATEGORIES, MAGNITUDE_CATEGORIES, getMagnitudeCategory } from '../../utils/magnitude.js';

// Стан категорії піднято саме сюди — до найближчого спільного батька для select і списку.
function FilteredList({ items }) {
  const [category, setCategory] = useState(ALL_CATEGORIES);

  // Похідні дані: фільтр не змінює вихідний масив.
  const visibleItems =
    category === ALL_CATEGORIES
      ? items
      : items.filter((item) => getMagnitudeCategory(item.magnitude) === category);

  return (
    <div className="filtered-list">
      <CategorySelect categories={MAGNITUDE_CATEGORIES} value={category} onChange={setCategory} />
      <p className="filtered-list__count">Знайдено: {visibleItems.length}</p>
      {visibleItems.length > 0 ? (
        <ul className="event-list">
          {visibleItems.map((item) => (
            <EventListItem key={item.id} {...item} />
          ))}
        </ul>
      ) : (
        <p className="empty">Немає подій у цій категорії.</p>
      )}
    </div>
  );
}

export default FilteredList;
