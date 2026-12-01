import { useMemo } from 'react';
import { Card, Chart, CHART_TYPES, SegmentedControl } from '../../design-system/index.js';
import { useDashboardStore } from '../../store/useDashboardStore.js';
import { selectChartType, selectSetChartType } from '../../store/selectors.js';
import { getMagnitudeDistribution } from '../../utils/distribution.js';

const CHART_TYPE_OPTIONS = [
  { value: CHART_TYPES.BAR, label: '📊 Стовпчики' },
  { value: CHART_TYPES.LINE, label: '📈 Лінія' },
  { value: CHART_TYPES.AREA, label: '⛰️ Область' },
];

// Connect-компонент: тип графіка — зі store, дані — вже відфільтровані події (через props).
function MagnitudeDistributionWidget({ events }) {
  const chartType = useDashboardStore(selectChartType);
  const setChartType = useDashboardStore(selectSetChartType);

  const distribution = useMemo(() => getMagnitudeDistribution(events), [events]);

  return (
    <Card
      title="Розподіл за магнітудою"
      fullWidth
      actions={
        <SegmentedControl
          options={CHART_TYPE_OPTIONS}
          value={chartType}
          onChange={setChartType}
          label="Тип графіка"
        />
      }
    >
      <Chart data={distribution} type={chartType} xKey="range" yKey="count" yLabel="Кількість подій" />
    </Card>
  );
}

export default MagnitudeDistributionWidget;
