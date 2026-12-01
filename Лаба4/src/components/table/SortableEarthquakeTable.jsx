import { useState } from 'react';
import { useNavigate } from 'react-router';
import EarthquakeTable from './EarthquakeTable.jsx';
import { DEFAULT_SORT, getNextSort, sortEvents } from '../../utils/sort.js';

// Стан сортування — лише тут, бо він потрібен тільки таблиці.
function SortableEarthquakeTable({ events }) {
  const [sort, setSort] = useState(DEFAULT_SORT);
  const navigate = useNavigate();

  // Derived state: обчислюється на кожному рендері, вихідний масив не змінюється.
  const sortedEvents = sortEvents(events, sort);

  const handleSort = (field) => setSort((current) => getNextSort(current, field));
  const handleSelect = (eventId) => navigate(`/event/${eventId}`);

  return <EarthquakeTable events={sortedEvents} sort={sort} onSort={handleSort} onSelect={handleSelect} />;
}

export default SortableEarthquakeTable;
