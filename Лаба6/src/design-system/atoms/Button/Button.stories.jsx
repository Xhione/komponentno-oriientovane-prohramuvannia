import Button from './Button.jsx';
import Grid from '../Grid/Grid.jsx';

const VARIANTS = ['primary', 'secondary', 'ghost', 'danger'];

export default {
  title: 'Atoms/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'inline-radio', options: VARIANTS },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    onClick: { action: 'clicked' },
  },
  args: { children: 'Кнопка', variant: 'primary', size: 'md', disabled: false },
};

export const Primary = {};
export const Secondary = { args: { variant: 'secondary' } };
export const Ghost = { args: { variant: 'ghost' } };
export const Danger = { args: { variant: 'danger', children: 'Видалити' } };
export const WithIcon = { args: { variant: 'secondary', icon: '↺', children: 'Скинути фільтри' } };
export const Disabled = { args: { disabled: true } };

export const Sizes = {
  render: (args) => (
    <Grid direction="row" gap="3" align="center">
      <Button {...args} size="sm">Small</Button>
      <Button {...args} size="md">Medium</Button>
      <Button {...args} size="lg">Large</Button>
    </Grid>
  ),
};

export const AllVariants = {
  render: (args) => (
    <Grid direction="row" gap="3">
      {VARIANTS.map((variant) => (
        <Button key={variant} {...args} variant={variant}>
          {variant}
        </Button>
      ))}
    </Grid>
  ),
};
