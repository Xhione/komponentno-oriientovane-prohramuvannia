export const SORT_DIRECTIONS = { ASC: 'asc', DESC: 'desc' };

export const DEFAULT_SORT = { field: 'time', direction: SORT_DIRECTIONS.DESC };

// Порівняння з урахуванням null/undefined — такі значення завжди в кінці.
function compareValues(a, b) {
  if (a == null && b == null) return 0;
  if (a == null) return 1;
  if (b == null) return -1;
  if (typeof a === 'string') return a.localeCompare(b, 'uk');
  return a - b;
}

// Повертає НОВИЙ відсортований масив — оригінал не мутується.
export function sortEvents(events, { field, direction }) {
  const factor = direction === SORT_DIRECTIONS.ASC ? 1 : -1;

  return [...events].sort((left, right) => {
    const leftValue = left[field];
    const rightValue = right[field];
    if (leftValue == null || rightValue == null) return compareValues(leftValue, rightValue);
    return compareValues(leftValue, rightValue) * factor;
  });
}

// Наступний стан сортування при кліку на заголовок колонки (імутабельно).
export function getNextSort(current, field) {
  if (current.field !== field) {
    return { field, direction: SORT_DIRECTIONS.DESC };
  }
  return {
    field,
    direction: current.direction === SORT_DIRECTIONS.ASC ? SORT_DIRECTIONS.DESC : SORT_DIRECTIONS.ASC,
  };
}
