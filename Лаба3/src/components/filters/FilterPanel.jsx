import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import TextField from './TextField.jsx';
import SelectField from './SelectField.jsx';
import {
  DEFAULT_FILTERS,
  LIMIT_OPTIONS,
  MIN_MAGNITUDE_OPTIONS,
  PERIOD_OPTIONS,
} from '../../constants/filters.js';

/**
 * Панель фільтрів на react-hook-form. Кожне поле — контрольоване через <Controller>
 * (field.value + field.onChange). Про зміни повідомляє батька через onChange(values).
 */
function FilterPanel({ initialValues = DEFAULT_FILTERS, onChange, isUpdating = false }) {
  const { control, watch, reset, formState } = useForm({ defaultValues: initialValues });

  // Підписка на зміни форми → новий об'єкт фільтрів для батька (імутабельно).
  useEffect(() => {
    const subscription = watch((values) => onChange({ ...values }));
    return () => subscription.unsubscribe();
  }, [watch, onChange]);

  const handleReset = () => {
    reset(DEFAULT_FILTERS);
    onChange(DEFAULT_FILTERS);
  };

  return (
    <form className="filter-panel" onSubmit={(event) => event.preventDefault()}>
      <Controller
        name="search"
        control={control}
        render={({ field: { name, value, onChange: onFieldChange } }) => (
          <TextField
            label="Пошук за місцем"
            placeholder="напр. Alaska"
            name={name}
            value={value}
            onChange={onFieldChange}
          />
        )}
      />
      <Controller
        name="minMagnitude"
        control={control}
        render={({ field: { name, value, onChange: onFieldChange } }) => (
          <SelectField
            label="Мін. магнітуда"
            options={MIN_MAGNITUDE_OPTIONS}
            name={name}
            value={value}
            onChange={onFieldChange}
          />
        )}
      />
      <Controller
        name="period"
        control={control}
        render={({ field: { name, value, onChange: onFieldChange } }) => (
          <SelectField label="Період" options={PERIOD_OPTIONS} name={name} value={value} onChange={onFieldChange} />
        )}
      />
      <Controller
        name="limit"
        control={control}
        render={({ field: { name, value, onChange: onFieldChange } }) => (
          <SelectField label="Ліміт записів" options={LIMIT_OPTIONS} name={name} value={value} onChange={onFieldChange} />
        )}
      />

      <div className="filter-panel__actions">
        <button type="button" className="btn" onClick={handleReset} disabled={!formState.isDirty}>
          ↺ Скинути фільтри
        </button>
        {isUpdating && <span className="muted">оновлення…</span>}
      </div>
    </form>
  );
}

export default FilterPanel;
