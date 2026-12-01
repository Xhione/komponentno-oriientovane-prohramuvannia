import KpiCard from './KpiCard.jsx';
import Grid from '../../atoms/Grid/Grid.jsx';

export default {
  title: 'Molecules/KpiCard',
  component: KpiCard,
  tags: ['autodocs'],
  args: { title: 'Землетрусів за добу', value: '251', change: '+3.2%', invertTrend: false },
};

export const TrendUp = {};
export const TrendDown = { args: { change: '−1.5%' } };
export const InvertedTrend = { args: { change: '+12', invertTrend: true } };
export const WithHint = { args: { title: 'Макс. магнітуда', value: 'M 6.8', change: undefined, hint: 'south of the Fiji Islands' } };

export const Row = {
  render: () => (
    <Grid minItemWidth="sm">
      <KpiCard title="Землетрусів за добу" value="251" change="+7" invertTrend />
      <KpiCard title="Макс. магнітуда" value="M 6.8" hint="Fiji region" />
      <KpiCard title="Подій M ≥ 4.5" value="16" change="−2" invertTrend />
      <KpiCard title="Середня глибина" value="21.7 км" />
    </Grid>
  ),
};
