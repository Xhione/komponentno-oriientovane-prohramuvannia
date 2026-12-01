import Badge from './Badge.jsx';
import Grid from '../Grid/Grid.jsx';

const TONES = ['neutral', 'primary', 'success', 'warning', 'danger'];

export default {
  title: 'Atoms/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    tone: { control: 'select', options: TONES },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
  args: { children: 'M 4.6', tone: 'primary', size: 'md' },
};

export const Default = {};
export const Large = { args: { size: 'lg', tone: 'danger', children: 'M 6.8' } };

export const AllTones = {
  render: (args) => (
    <Grid direction="row" gap="2">
      {TONES.map((tone) => (
        <Badge key={tone} {...args} tone={tone}>
          {tone}
        </Badge>
      ))}
    </Grid>
  ),
};
