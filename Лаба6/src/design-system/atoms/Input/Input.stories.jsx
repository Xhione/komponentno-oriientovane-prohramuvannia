import { useState } from 'react';
import Input from './Input.jsx';

export default {
  title: 'Atoms/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  args: { placeholder: 'напр. Alaska', size: 'md', invalid: false, disabled: false },
};

export const Default = {};
export const Invalid = { args: { invalid: true, defaultValue: 'неправильне значення' } };
export const Disabled = { args: { disabled: true } };

// Контрольований варіант: значення живе у стані, поле — value + onChange.
export const Controlled = {
  render: (args) => {
    const [value, setValue] = useState('');
    return (
      <div>
        <Input {...args} value={value} onChange={(event) => setValue(event.target.value)} />
        <p>Значення у стані: «{value}»</p>
      </div>
    );
  },
};
