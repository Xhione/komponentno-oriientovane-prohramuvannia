import Spinner from './Spinner.jsx';
import Grid from '../Grid/Grid.jsx';

export default {
  title: 'Atoms/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  args: { size: 'md' },
};

export const Default = {};

export const Sizes = {
  render: () => (
    <Grid direction="row" gap="4" align="center">
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
    </Grid>
  ),
};
