import { useState } from 'react';
import { useDebounce } from '../hooks/useDebounce.js';
import { useEarthquakes } from '../hooks/useEarthquakes.js';
import FilterPanel from '../components/filters/FilterPanel.jsx';
import Widget from '../components/layout/Widget.jsx';
import EarthquakeResults from '../components/EarthquakeResults.jsx';
import { DEFAULT_FILTERS, PERIOD_OPTIONS, SEARCH_DEBOUNCE_MS } from '../constants/filters.js';

// Container: тримає стан фільтрів і з'єднує форму → debounce → хук даних → в'юху.
// Жодних прямих fetch / setTimeout — лише виклики хуків.
function EarthquakeDashboardContainer() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const debouncedFilters = useDebounce(filters, SEARCH_DEBOUNCE_MS);
  const { data, loading, error, refetch } = useEarthquakes(debouncedFilters);

  const periodLabel = PERIOD_OPTIONS.find((option) => option.value === debouncedFilters.period)?.shortLabel;
  const isUpdating = loading || filters !== debouncedFilters;

  return (
    <>
      <Widget title="Фільтри" wide>
        <FilterPanel initialValues={DEFAULT_FILTERS} onChange={setFilters} isUpdating={isUpdating} />
      </Widget>
      <EarthquakeResults
        events={data}
        loading={loading}
        error={error}
        onRetry={refetch}
        periodLabel={periodLabel}
      />
    </>
  );
}

export default EarthquakeDashboardContainer;
