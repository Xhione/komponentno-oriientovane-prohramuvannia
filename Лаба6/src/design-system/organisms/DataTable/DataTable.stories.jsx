import { useState } from 'react';
import DataTable from './DataTable.jsx';
import Badge from '../../atoms/Badge/Badge.jsx';

const ROWS = [
  { id: 'a', place: 'Fiji region', magnitude: 5.7, depth: 560.2 },
  { id: 'b', place: 'Central Alaska', magnitude: 2.1, depth: 12.4 },
  { id: 'c', place: 'Southern Sumatra', magnitude: 4.8, depth: 98.0 },
  { id: 'd', place: 'The Geysers, CA', magnitude: 0.9, depth: 2.1 },
];

const COLUMNS = [
  { key: 'place', header: 'Місце', sortable: true },
  {
    key: 'magnitude',
    header: 'Магнітуда',
    sortable: true,
    render: (row) => <Badge tone={row.magnitude >= 4.5 ? 'danger' : 'success'}>M {row.magnitude.toFixed(1)}</Badge>,
  },
  { key: 'depth', header: 'Глибина', sortable: true, nowrap: true, align: 'right', render: (row) => `${row.depth} км` },
];

export default {
  title: 'Organisms/DataTable',
  component: DataTable,
  tags: ['autodocs'],
  argTypes: { onRowClick: { action: 'row clicked' } },
  args: { columns: COLUMNS, rows: ROWS },
};

export const Default = {};
export const Empty = { args: { rows: [], emptyText: 'За обраними фільтрами подій не знайдено' } };

// Сортування — це derived state у батьківському компоненті; таблиця лише показує стрілку.
export const Sortable = {
  render: (args) => {
    const [sort, setSort] = useState({ field: 'magnitude', direction: 'desc' });
    const handleSort = (field) =>
      setSort((current) => ({
        field,
        direction: current.field === field && current.direction === 'desc' ? 'asc' : 'desc',
      }));
    const factor = sort.direction === 'asc' ? 1 : -1;
    const sortedRows = [...args.rows].sort((a, b) =>
      typeof a[sort.field] === 'string'
        ? a[sort.field].localeCompare(b[sort.field]) * factor
        : (a[sort.field] - b[sort.field]) * factor,
    );
    return <DataTable {...args} rows={sortedRows} sort={sort} onSortChange={handleSort} />;
  },
};
