import Heading from './Heading.jsx';
import Grid from '../Grid/Grid.jsx';

export default {
  title: 'Atoms/Heading',
  component: Heading,
  tags: ['autodocs'],
  argTypes: {
    level: { control: 'inline-radio', options: [1, 2, 3, 4] },
    size: { control: 'select', options: [undefined, 'sm', 'md', 'lg', 'xl', '2xl'] },
  },
  args: { level: 2, children: 'Розподіл за магнітудою' },
};

export const Default = {};

export const Scale = {
  render: () => (
    <Grid direction="column" gap="3">
      <Heading level={1} size="2xl">2xl — заголовок сторінки</Heading>
      <Heading level={1}>xl — h1</Heading>
      <Heading level={2}>lg — h2</Heading>
      <Heading level={3}>md — h3</Heading>
      <Heading level={4}>sm — h4 (підпис)</Heading>
    </Grid>
  ),
};
