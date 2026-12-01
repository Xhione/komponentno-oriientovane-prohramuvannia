import { cx } from '../../utils/cx.js';
import './DataTable.css';

const SORT_ICONS = { asc: '▲', desc: '▼' };
const ARIA_SORT = { asc: 'ascending', desc: 'descending' };

/**
 * Узагальнена таблиця даних. Не знає нічого про предметну область:
 * колонки описуються конфігурацією, сортування і клік по рядку — через callbacks.
 *
 * @param columns      [{ key, header, sortable?, render?(row), nowrap?, align? }]
 * @param rows         масив обʼєктів
 * @param getRowKey    (row) => унікальний key (за замовчуванням row.id)
 * @param sort         { field, direction: 'asc' | 'desc' } | undefined
 * @param onSortChange (field) => void
 * @param onRowClick   (row) => void — робить рядки клікабельними
 * @param scrollable   обмежити висоту таблиці з прокруткою та "липкою" шапкою
 */
function DataTable({
  columns,
  rows,
  getRowKey = (row) => row.id,
  sort,
  onSortChange,
  onRowClick,
  emptyText = 'Немає даних',
  scrollable = false,
  caption,
}) {
  const renderHeader = (column) => {
    if (!column.sortable || !onSortChange) {
      return (
        <th key={column.key} scope="col" className={cx(column.align && `ds-table__cell--${column.align}`)}>
          {column.header}
        </th>
      );
    }

    const isActive = sort?.field === column.key;
    return (
      <th key={column.key} scope="col" aria-sort={isActive ? ARIA_SORT[sort.direction] : 'none'}>
        <button
          type="button"
          className={cx('ds-table__sort', isActive && 'ds-table__sort--active')}
          onClick={() => onSortChange(column.key)}
        >
          {column.header}
          <span aria-hidden="true">{isActive ? SORT_ICONS[sort.direction] : '↕'}</span>
        </button>
      </th>
    );
  };

  return (
    <div className={cx('ds-table-wrapper', scrollable && 'ds-table-wrapper--scrollable')}>
      <table className="ds-table">
        {caption && <caption className="ds-table__caption">{caption}</caption>}
        <thead>
          <tr>{columns.map(renderHeader)}</tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="ds-table__empty">
                {emptyText}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr
                key={getRowKey(row)}
                className={cx(onRowClick && 'ds-table__row--clickable')}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={cx(
                      column.nowrap && 'ds-table__cell--nowrap',
                      column.align && `ds-table__cell--${column.align}`,
                    )}
                  >
                    {column.render ? column.render(row) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;
