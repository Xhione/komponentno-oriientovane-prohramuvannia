import { useState } from 'react';
import Select from './Select.jsx';

const OPTIONS = [
  { value: 'hour', label: 'Остання година' },
  { value: 'day', label: 'Остання доба' },
  { value: 'week', label: 'Останній тиждень' },
];

export default {
  title: 'Atoms/Select',
  component: Select,
  tags: ['autodocs'],
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  args: { options: OPTIONS, size: 'md', disabled: false, invalid: false },
};

export const Default = {};
export const Small = { args: { size: 'sm' } };
export const Disabled = { args: { disabled: true } };

export const Controlled = {
  render: (args) => {
    const [value, setValue] = useState('day');
    return (
      <div>
        <Select {...args} value={value} onChange={(event) => setValue(event.target.value)} />
        <p>Обрано: {value}</p>
      </div>
    );
  },
};
