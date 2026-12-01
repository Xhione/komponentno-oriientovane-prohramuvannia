import { SORT_DIRECTIONS } from '../../utils/sort.js';

function SortableHeader({ label, field, sort, onSort }) {
  const isActive = sort.field === field;
  const arrow = isActive ? (sort.direction === SORT_DIRECTIONS.ASC ? '▲' : '▼') : '↕';
  const ariaSort = isActive ? (sort.direction === SORT_DIRECTIONS.ASC ? 'ascending' : 'descending') : 'none';

  return (
    <th aria-sort={ariaSort}>
      <button
        type="button"
        className={`sort-button ${isActive ? 'sort-button--active' : ''}`}
        onClick={() => onSort(field)}
      >
        {label} <span aria-hidden="true">{arrow}</span>
      </button>
    </th>
  );
}

export default SortableHeader;
