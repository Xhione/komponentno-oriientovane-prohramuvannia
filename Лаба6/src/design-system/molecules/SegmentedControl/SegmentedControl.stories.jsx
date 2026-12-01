import { useState } from 'react';
import SegmentedControl from './SegmentedControl.jsx';

const OPTIONS = [
  { value: 'bar', label: '📊 Стовпчики' },
  { value: 'line', label: '📈 Лінія' },
  { value: 'area', label: '⛰️ Область' },
];

export default {
  title: 'Molecules/SegmentedControl',
  component: SegmentedControl,
  tags: ['autodocs'],
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md'] }, onChange: { action: 'changed' } },
  args: { options: OPTIONS, value: 'bar', label: 'Тип графіка', size: 'md' },
};

export const Default = {};
export const Small = { args: { size: 'sm' } };

export const Interactive = {
  render: (args) => {
    const [value, setValue] = useState('line');
    return <SegmentedControl {...args} value={value} onChange={setValue} />;
  },
};
