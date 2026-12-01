import { useDebounce } from '../hooks/useDebounce.js';
import { useEarthquakes } from '../hooks/useEarthquakes.js';
import { useDashboardStore } from '../store/useDashboardStore.js';
import { selectFilters } from '../store/selectors.js';
import FilterPanel from '../components/filters/FilterPanel.jsx';
import Widget from '../components/layout/Widget.jsx';
import EarthquakeResults from '../components/EarthquakeResults.jsx';
import FavoritesWidget from '../components/favorites/FavoritesWidget.jsx';
import { PERIOD_OPTIONS, SEARCH_DEBOUNCE_MS } from '../constants/filters.js';

// Головна сторінка (container): фільтри зі store → debounce → хук даних → в'юха (KPI, графік, таблиця).
function DashboardPage() {
  const filters = useDashboardStore(selectFilters);
  const debouncedFilters = useDebounce(filters, SEARCH_DEBOUNCE_MS);
  const { data, loading, error, refetch } = useEarthquakes(debouncedFilters);

  const periodLabel = PERIOD_OPTIONS.find((option) => option.value === debouncedFilters.period)?.shortLabel;
  const isUpdating = loading || filters !== debouncedFilters;

  return (
    <div className="dashboard__grid">
      <Widget title="Фільтри" wide>
        <FilterPanel isUpdating={isUpdating} />
      </Widget>
      <EarthquakeResults
        events={data}
        loading={loading}
        error={error}
        onRetry={refetch}
        periodLabel={periodLabel}
      />
      <FavoritesWidget />
    </div>
  );
}

export default DashboardPage;
