import { useState } from 'react';
import EarthquakeTable from './EarthquakeTable.jsx';
import { DEFAULT_SORT, getNextSort, sortEvents } from '../../utils/sort.js';

// Стан сортування — лише тут, бо він потрібен тільки таблиці.
function SortableEarthquakeTable({ events }) {
  const [sort, setSort] = useState(DEFAULT_SORT);

  // Derived state: обчислюється на кожному рендері, вихідний масив не змінюється.
  const sortedEvents = sortEvents(events, sort);

  const handleSort = (field) => setSort((current) => getNextSort(current, field));

  return <EarthquakeTable events={sortedEvents} sort={sort} onSort={handleSort} />;
}

export default SortableEarthquakeTable;
