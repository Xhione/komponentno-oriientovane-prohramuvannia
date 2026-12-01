import Text from './Text.jsx';
import Grid from '../Grid/Grid.jsx';

const TONES = ['default', 'muted', 'primary', 'danger', 'success'];

export default {
  title: 'Atoms/Text',
  component: Text,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['xs', 'sm', 'md', 'lg'] },
    tone: { control: 'select', options: TONES },
    weight: { control: 'inline-radio', options: ['regular', 'medium', 'semibold', 'bold'] },
  },
  args: { children: '12 km SW of Jal, New Mexico', size: 'md', tone: 'default', weight: 'regular' },
};

export const Default = {};
export const Muted = { args: { tone: 'muted', size: 'sm' } };

export const Tones = {
  render: (args) => (
    <Grid direction="column" gap="1">
      {TONES.map((tone) => (
        <Text key={tone} {...args} tone={tone}>
          tone = {tone}
        </Text>
      ))}
    </Grid>
  ),
};
