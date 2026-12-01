/** Конфігурація Storybook: шукаємо stories лише в дизайн-системі. */
const config = {
  stories: ['../src/design-system/**/*.stories.@(js|jsx)'],
  addons: ['@storybook/addon-docs'],
  core: { disableTelemetry: true },
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
};

export default config;
