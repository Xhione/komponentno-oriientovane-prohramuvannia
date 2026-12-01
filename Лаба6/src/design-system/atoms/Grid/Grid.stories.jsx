import Grid from './Grid.jsx';

const Box = ({ children }) => (
  <div
    style={{
      padding: 'var(--ds-space-4)',
      borderRadius: 'var(--ds-radius-md)',
      background: 'var(--ds-color-primary-soft)',
      color: 'var(--ds-color-primary)',
      fontWeight: 'var(--ds-font-weight-semibold)',
    }}
  >
    {children}
  </div>
);

export default {
  title: 'Atoms/Grid',
  component: Grid,
  tags: ['autodocs'],
  argTypes: {
    direction: { control: 'inline-radio', options: ['auto', 'row', 'column'] },
    minItemWidth: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    gap: { control: 'select', options: ['1', '2', '3', '4', '6', '8'] },
    align: { control: 'select', options: [undefined, 'start', 'center', 'end', 'stretch'] },
    justify: { control: 'select', options: [undefined, 'start', 'center', 'end', 'between'] },
  },
  args: { direction: 'auto', minItemWidth: 'sm', gap: '4' },
  render: (args) => (
    <Grid {...args}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Box key={n}>Елемент {n}</Box>
      ))}
    </Grid>
  ),
};

export const AutoGrid = {};
export const Row = { args: { direction: 'row', gap: '2' } };
export const Column = { args: { direction: 'column', gap: '2' } };
