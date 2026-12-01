import { Link } from 'react-router';
import { DataTable } from '../../design-system/index.js';
import FavoriteButton from '../favorites/FavoriteButton.jsx';
import MagnitudeBadge from '../MagnitudeBadge.jsx';
import { formatCoordinates, formatDepth, formatTime } from '../../utils/format.js';

// Доменна конфігурація колонок для узагальненого DataTable.
const COLUMNS = [
  { key: 'favorite', header: '★', align: 'center', render: (event) => <FavoriteButton event={event} /> },
  { key: 'time', header: 'Час', sortable: true, nowrap: true, render: (event) => formatTime(event.time) },
  {
    key: 'place',
    header: 'Місце',
    sortable: true,
    render: (event) => (
      // Link — для доступності з клавіатури; клік по рядку робить те саме
      <Link to={`/event/${event.id}`} className="app-link" onClick={(e) => e.stopPropagation()}>
        {event.place}
      </Link>
    ),
  },
  {
    key: 'magnitude',
    header: 'Магнітуда',
    sortable: true,
    nowrap: true,
    render: (event) => (
      <>
        <MagnitudeBadge magnitude={event.magnitude} /> {event.magType}
      </>
    ),
  },
  { key: 'depth', header: 'Глибина', sortable: true, nowrap: true, render: (event) => formatDepth(event.depth) },
  {
    key: 'coordinates',
    header: 'Координати',
    nowrap: true,
    render: (event) => formatCoordinates(event.latitude, event.longitude),
  },
  { key: 'tsunami', header: 'Цунамі', render: (event) => (event.tsunami ? '🌊 так' : 'ні') },
];

// Presentational: отримує вже відсортовані дані та callbacks.
function EarthquakeTable({ events, sort, onSort, onSelect }) {
  return (
    <DataTable
      columns={COLUMNS}
      rows={events}
      sort={sort}
      onSortChange={onSort}
      onRowClick={(event) => onSelect(event.id)}
      scrollable
    />
  );
}

export default EarthquakeTable;
