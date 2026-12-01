import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export const CHART_TYPES = { BAR: 'bar', LINE: 'line', AREA: 'area' };

// Кольори графіка — лише семантичні токени (працюють і у світлій, і в темній темі).
const COLORS = {
  series: 'var(--ds-color-primary)',
  grid: 'var(--ds-color-border)',
  axis: 'var(--ds-color-text-muted)',
};
const TOOLTIP_STYLE = {
  background: 'var(--ds-color-surface)',
  border: 'var(--ds-size-border) solid var(--ds-color-border)',
  borderRadius: 'var(--ds-radius-md)',
  color: 'var(--ds-color-text)',
};
const AXIS_TICK = { fontSize: 'var(--ds-font-size-xs)', fill: COLORS.axis };

const SERIES_BY_TYPE = {
  [CHART_TYPES.BAR]: {
    Container: BarChart,
    renderSeries: (key, name) => <Bar dataKey={key} name={name} fill={COLORS.series} radius={[4, 4, 0, 0]} />,
  },
  [CHART_TYPES.LINE]: {
    Container: LineChart,
    renderSeries: (key, name) => (
      <Line type="monotone" dataKey={key} name={name} stroke={COLORS.series} strokeWidth={2} dot={{ r: 4 }} />
    ),
  },
  [CHART_TYPES.AREA]: {
    Container: AreaChart,
    renderSeries: (key, name) => (
      <Area type="monotone" dataKey={key} name={name} stroke={COLORS.series} fill={COLORS.series} fillOpacity={0.25} />
    ),
  },
};

/**
 * Графік з перемиканням типу через props.
 * @param data   масив обʼєктів
 * @param type   'bar' | 'line' | 'area'
 * @param xKey   ключ для осі X (категорія)
 * @param yKey   ключ для значення
 * @param yLabel підпис серії у tooltip
 * @param height висота у px
 */
function Chart({ data, type = CHART_TYPES.BAR, xKey, yKey, yLabel, height = 300 }) {
  const { Container, renderSeries } = SERIES_BY_TYPE[type] ?? SERIES_BY_TYPE[CHART_TYPES.BAR];

  return (
    <ResponsiveContainer width="100%" height={height}>
      <Container data={data} margin={{ top: 8, right: 16, bottom: 0, left: -8 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={COLORS.grid} />
        <XAxis dataKey={xKey} stroke={COLORS.axis} tick={AXIS_TICK} />
        <YAxis allowDecimals={false} stroke={COLORS.axis} tick={AXIS_TICK} />
        <Tooltip contentStyle={TOOLTIP_STYLE} labelStyle={{ color: 'var(--ds-color-text)' }} />
        {renderSeries(yKey, yLabel)}
      </Container>
    </ResponsiveContainer>
  );
}

export default Chart;
