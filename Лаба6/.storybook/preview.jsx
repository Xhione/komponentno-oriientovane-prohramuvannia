import { useEffect } from 'react';
import '../src/design-system/tokens/index.js';

/** Декоратор: перемикає тему через data-theme на <html> — так само, як у застосунку. */
function ThemeDecorator(Story, context) {
  const { theme } = context.globals;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return <Story />;
}

const preview = {
  decorators: [ThemeDecorator],
  globalTypes: {
    theme: {
      description: 'Тема дизайн-токенів',
      toolbar: {
        title: 'Тема',
        icon: 'mirror',
        items: [
          { value: 'light', title: '☀️ Світла' },
          { value: 'dark', title: '🌙 Темна' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  parameters: {
    layout: 'padded',
    controls: { expanded: true },
  },
  tags: ['autodocs'],
};

export default preview;
