import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Button, Card, FormField, Grid, Input, Select, Spinner, Text } from '../../design-system/index.js';
import { useDashboardStore } from '../../store/useDashboardStore.js';
import { selectFilters, selectResetFilters, selectSetFilters } from '../../store/selectors.js';
import {
  DEFAULT_FILTERS,
  LIMIT_OPTIONS,
  MIN_MAGNITUDE_OPTIONS,
  PERIOD_OPTIONS,
} from '../../constants/filters.js';

const SELECT_FIELDS = [
  { name: 'minMagnitude', label: 'Мін. магнітуда', options: MIN_MAGNITUDE_OPTIONS },
  { name: 'period', label: 'Період', options: PERIOD_OPTIONS },
  { name: 'limit', label: 'Ліміт записів', options: LIMIT_OPTIONS },
];

/**
 * Панель фільтрів (організм рівня застосунку), зібрана з компонентів дизайн-системи.
 * Форма — react-hook-form, кожне поле контрольоване через <Controller> (value + onChange).
 * Значення синхронізуються зі store (дії setFilters / resetFilters).
 */
function FilterPanel({ isUpdating = false }) {
  const filters = useDashboardStore(selectFilters);
  const setFilters = useDashboardStore(selectSetFilters);
  const resetFilters = useDashboardStore(selectResetFilters);
  const { control, watch, reset } = useForm({ defaultValues: filters });

  // Підписка на зміни форми → дія store з новим обʼєктом фільтрів.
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
    <Card title="Фільтри" fullWidth>
      <Grid as="form" minItemWidth="sm" align="end" onSubmit={(event) => event.preventDefault()}>
        <Controller
          name="search"
          control={control}
          render={({ field: { name, value, onChange } }) => (
            <FormField label="Пошук за місцем">
              <Input name={name} value={value} onChange={onChange} placeholder="напр. Alaska" />
            </FormField>
          )}
        />
        {SELECT_FIELDS.map(({ name: fieldName, label, options }) => (
          <Controller
            key={fieldName}
            name={fieldName}
            control={control}
            render={({ field: { name, value, onChange } }) => (
              <FormField label={label}>
                <Select name={name} value={value} onChange={onChange} options={options} />
              </FormField>
            )}
          />
        ))}
        <Grid direction="row" gap="3" align="center">
          <Button icon="↺" onClick={handleReset} disabled={isDefault}>
            Скинути фільтри
          </Button>
          {isUpdating && (
            <Grid direction="row" gap="2" align="center">
              <Spinner size="sm" label="Оновлення" />
              <Text as="span" size="sm" tone="muted">
                оновлення…
              </Text>
            </Grid>
          )}
        </Grid>
      </Grid>
    </Card>
  );
}

export default FilterPanel;
