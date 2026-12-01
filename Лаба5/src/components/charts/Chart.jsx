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
import { CHART_TYPES } from '../../constants/charts.js';

const COLOR = 'var(--primary)';

// Кожен тип графіка — окремий "рендерер" з однаковим контрактом.
const SERIES_BY_TYPE = {
  [CHART_TYPES.BAR]: { Container: BarChart, renderSeries: (key, name) => <Bar dataKey={key} name={name} fill={COLOR} radius={[4, 4, 0, 0]} /> },
  [CHART_TYPES.LINE]: {
    Container: LineChart,
    renderSeries: (key, name) => <Line type="monotone" dataKey={key} name={name} stroke={COLOR} strokeWidth={2} dot={{ r: 4 }} />,
  },
  [CHART_TYPES.AREA]: {
    Container: AreaChart,
    renderSeries: (key, name) => <Area type="monotone" dataKey={key} name={name} stroke={COLOR} fill={COLOR} fillOpacity={0.25} />,
  },
};

/**
 * Переюзабельний графік: тип задається через props (bar / line / area).
 * Не знає нічого про землетруси — лише data + ключі осей.
 */
function Chart({ data, type = CHART_TYPES.BAR, xKey, yKey, yLabel, height = 300 }) {
  const { Container, renderSeries } = SERIES_BY_TYPE[type] ?? SERIES_BY_TYPE[CHART_TYPES.BAR];

  return (
    <ResponsiveContainer width="100%" height={height}>
      <Container data={data} margin={{ top: 8, right: 16, bottom: 0, left: -8 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis dataKey={xKey} stroke="var(--text-muted)" tick={{ fontSize: 12 }} />
        <YAxis allowDecimals={false} stroke="var(--text-muted)" tick={{ fontSize: 12 }} />
        <Tooltip
          contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8 }}
          labelStyle={{ color: 'var(--text)' }}
        />
        {renderSeries(yKey, yLabel)}
      </Container>
    </ResponsiveContainer>
  );
}

export default Chart;
