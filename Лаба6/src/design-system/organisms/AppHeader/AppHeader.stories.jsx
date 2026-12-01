import { useState } from 'react';
import AppHeader from './AppHeader.jsx';
import Switch from '../../atoms/Switch/Switch.jsx';
import Badge from '../../atoms/Badge/Badge.jsx';

export default {
  title: 'Organisms/AppHeader',
  component: AppHeader,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export const Default = {
  render: () => {
    const [dark, setDark] = useState(false);
    return (
      <AppHeader
        brand="🌍 Моніторинг землетрусів"
        nav={
          <>
            <a href="#dashboard" aria-current="page">
              Дашборд
            </a>
            <a href="#about">Про проєкт</a>
            <Badge tone="primary" size="sm">
              ★ 3
            </Badge>
          </>
        }
        actions={<Switch checked={dark} onChange={setDark} label={dark ? '🌙 Темна' : '☀️ Світла'} />}
      />
    );
  },
};

export const BrandOnly = { args: { brand: '🌍 Моніторинг землетрусів' } };
