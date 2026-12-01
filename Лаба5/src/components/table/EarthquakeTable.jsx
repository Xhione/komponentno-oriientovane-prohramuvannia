import SortableHeader from './SortableHeader.jsx';
import EarthquakeRow from './EarthquakeRow.jsx';

const COLUMNS = [
  { key: 'favorite', label: '★', sortable: false },
  { key: 'time', label: 'Час', sortable: true },
  { key: 'place', label: 'Місце', sortable: true },
  { key: 'magnitude', label: 'Магнітуда', sortable: true },
  { key: 'depth', label: 'Глибина', sortable: true },
  { key: 'coordinates', label: 'Координати', sortable: false },
  { key: 'tsunami', label: 'Цунамі', sortable: false },
];

// Presentational: отримує вже відсортовані дані та callback сортування.
function EarthquakeTable({ events, sort, onSort, onSelect }) {
  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            {COLUMNS.map(({ key, label, sortable }) =>
              sortable ? (
                <SortableHeader key={key} field={key} label={label} sort={sort} onSort={onSort} />
              ) : (
                <th key={key}>{label}</th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {events.map((event) => (
            <EarthquakeRow key={event.id} event={event} onSelect={onSelect} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EarthquakeTable;
