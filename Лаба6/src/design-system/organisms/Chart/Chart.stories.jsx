import Chart, { CHART_TYPES } from './Chart.jsx';

const DATA = [
  { range: '< 1', count: 38 },
  { range: '1–2', count: 104 },
  { range: '2–3', count: 46 },
  { range: '3–4', count: 27 },
  { range: '4–5', count: 30 },
  { range: '5–6', count: 5 },
  { range: '6–7', count: 1 },
  { range: '7+', count: 0 },
];

export default {
  title: 'Organisms/Chart',
  component: Chart,
  tags: ['autodocs'],
  argTypes: { type: { control: 'inline-radio', options: Object.values(CHART_TYPES) } },
  args: { data: DATA, xKey: 'range', yKey: 'count', yLabel: 'Кількість подій', type: CHART_TYPES.BAR, height: 300 },
};

export const Bar = {};
export const Line = { args: { type: CHART_TYPES.LINE } };
export const Area = { args: { type: CHART_TYPES.AREA } };
