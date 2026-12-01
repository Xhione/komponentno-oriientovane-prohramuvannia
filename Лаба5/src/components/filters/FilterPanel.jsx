import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import TextField from './TextField.jsx';
import SelectField from './SelectField.jsx';
import { useDashboardStore } from '../../store/useDashboardStore.js';
import { selectFilters, selectResetFilters, selectSetFilters } from '../../store/selectors.js';
import {
  DEFAULT_FILTERS,
  LIMIT_OPTIONS,
  MIN_MAGNITUDE_OPTIONS,
  PERIOD_OPTIONS,
} from '../../constants/filters.js';

/**
 * Панель фільтрів на react-hook-form. Кожне поле — контрольоване через <Controller>
 * (field.value + field.onChange). Значення синхронізуються зі store (dispatch через дії setFilters / resetFilters).
 */
function FilterPanel({ isUpdating = false }) {
  const filters = useDashboardStore(selectFilters);
  const setFilters = useDashboardStore(selectSetFilters);
  const resetFilters = useDashboardStore(selectResetFilters);
  const { control, watch, reset } = useForm({ defaultValues: filters });

  // Підписка на зміни форми → дія store з новим об'єктом фільтрів.
  useEffect(() => {
    const subscription = watch((values) => setFilters(values));
    return () => subscription.unsubscribe();
  }, [watch, setFilters]);

  const handleReset = () => {
    reset(DEFAULT_FILTERS);
    resetFilters();
  };

  const isDefault = Object.keys(DEFAULT_FILTERS).every((key) => filters[key] === DEFAULT_FILTERS[key]);

  return (
    <form className="filter-panel" onSubmit={(event) => event.preventDefault()}>
      <Controller
        name="search"
        control={control}
        render={({ field: { name, value, onChange } }) => (
          <TextField label="Пошук за місцем" placeholder="напр. Alaska" name={name} value={value} onChange={onChange} />
        )}
      />
      <Controller
        name="minMagnitude"
        control={control}
        render={({ field: { name, value, onChange } }) => (
          <SelectField label="Мін. магнітуда" options={MIN_MAGNITUDE_OPTIONS} name={name} value={value} onChange={onChange} />
        )}
      />
      <Controller
        name="period"
        control={control}
        render={({ field: { name, value, onChange } }) => (
          <SelectField label="Період" options={PERIOD_OPTIONS} name={name} value={value} onChange={onChange} />
        )}
      />
      <Controller
        name="limit"
        control={control}
        render={({ field: { name, value, onChange } }) => (
          <SelectField label="Ліміт записів" options={LIMIT_OPTIONS} name={name} value={value} onChange={onChange} />
        )}
      />

      <div className="filter-panel__actions">
        <button type="button" className="btn" onClick={handleReset} disabled={isDefault}>
          ↺ Скинути фільтри
        </button>
        {isUpdating && <span className="muted">оновлення…</span>}
      </div>
    </form>
  );
}

export default FilterPanel;
