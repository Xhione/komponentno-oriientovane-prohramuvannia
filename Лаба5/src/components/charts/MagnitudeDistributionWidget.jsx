import { useMemo } from 'react';
import Widget from '../layout/Widget.jsx';
import Chart from './Chart.jsx';
import ChartTypeSwitcher from './ChartTypeSwitcher.jsx';
import { useDashboardStore } from '../../store/useDashboardStore.js';
import { CHART_TYPES } from '../../constants/charts.js';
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
    <Widget title="Розподіл за магнітудою" wide>
      <div className="widget__toolbar">
        <ChartTypeSwitcher options={CHART_TYPE_OPTIONS} value={chartType} onChange={setChartType} />
      </div>
      <Chart data={distribution} type={chartType} xKey="range" yKey="count" yLabel="Кількість подій" />
    </Widget>
  );
}

export default MagnitudeDistributionWidget;
