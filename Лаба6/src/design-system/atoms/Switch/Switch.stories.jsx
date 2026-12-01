import { useState } from 'react';
import Switch from './Switch.jsx';

export default {
  title: 'Atoms/Switch',
  component: Switch,
  tags: ['autodocs'],
  argTypes: { onChange: { action: 'changed' } },
  args: { label: 'Темна тема', checked: false, disabled: false },
};

export const Off = {};
export const On = { args: { checked: true } };
export const Disabled = { args: { disabled: true } };

export const Interactive = {
  render: (args) => {
    const [checked, setChecked] = useState(false);
    return <Switch {...args} checked={checked} onChange={setChecked} label={checked ? '🌙 Темна' : '☀️ Світла'} />;
  },
};
