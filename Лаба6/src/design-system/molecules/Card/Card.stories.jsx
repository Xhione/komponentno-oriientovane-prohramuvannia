import Card from './Card.jsx';
import Button from '../../atoms/Button/Button.jsx';
import Text from '../../atoms/Text/Text.jsx';

export default {
  title: 'Molecules/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: { padding: { control: 'inline-radio', options: ['none', 'md', 'lg'] } },
  args: {
    title: 'Заголовок картки',
    padding: 'md',
    children: <Text tone="muted">Будь-який вміст передається через children.</Text>,
  },
};

export const Default = {};
export const WithActions = {
  args: {
    actions: (
      <Button size="sm" variant="ghost">
        Дія
      </Button>
    ),
  },
};
export const WithoutTitle = { args: { title: undefined } };
export const LargePadding = { args: { padding: 'lg' } };
