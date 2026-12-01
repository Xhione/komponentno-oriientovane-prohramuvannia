import DescriptionList from './DescriptionList.jsx';
import Badge from '../../atoms/Badge/Badge.jsx';

export default {
  title: 'Molecules/DescriptionList',
  component: DescriptionList,
  tags: ['autodocs'],
  args: {
    items: [
      { label: 'Регіон', value: 'south of the Fiji Islands' },
      { label: 'Координати', value: '23.50° пд. ш., 179.00° сх. д.' },
      { label: 'Глибина', value: '576.4 км ± 9.5 км' },
      { label: 'Магнітуда', value: <Badge tone="warning">M 5.0</Badge> },
      { label: 'PAGER alert', value: null },
    ],
  },
};

export const Default = {};
export const CustomPlaceholder = { args: { placeholder: 'немає даних' } };
