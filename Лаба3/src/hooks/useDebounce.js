import { useEffect, useState } from 'react';

/**
 * Повертає значення, яке оновлюється лише після того, як `value`
 * не змінювалося протягом `delay` мс. Не прив'язаний до конкретного компонента.
 */
export function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timerId = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timerId);
  }, [value, delay]);

  return debouncedValue;
}
