// Початковий стан форми фільтрів — використовується і для ініціалізації, і для скидання.
export const DEFAULT_FILTERS = {
  search: '',
  minMagnitude: '',
  period: 'day',
  limit: '1000',
};

export const PERIOD_OPTIONS = [
  { value: 'hour', label: 'Остання година', shortLabel: 'за годину', hours: 1 },
  { value: 'day', label: 'Остання доба', shortLabel: 'за добу', hours: 24 },
  { value: 'week', label: 'Останній тиждень', shortLabel: 'за тиждень', hours: 24 * 7 },
  { value: 'month', label: 'Останні 30 днів', shortLabel: 'за 30 днів', hours: 24 * 30 },
];

export const MIN_MAGNITUDE_OPTIONS = [
  { value: '', label: 'Будь-яка' },
  { value: '1', label: 'M 1+' },
  { value: '2.5', label: 'M 2.5+' },
  { value: '4.5', label: 'M 4.5+' },
  { value: '6', label: 'M 6+' },
];

export const LIMIT_OPTIONS = [
  { value: '100', label: '100' },
  { value: '500', label: '500' },
  { value: '1000', label: '1000' },
  { value: '2000', label: '2000' },
];

export const SEARCH_DEBOUNCE_MS = 400;
