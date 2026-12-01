import IconButton from './IconButton.jsx';

export default {
  title: 'Atoms/IconButton',
  component: IconButton,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    onClick: { action: 'clicked' },
  },
  args: { icon: '☆', label: 'Додати в обране', active: false, size: 'md' },
};

export const Default = {};
export const Active = { args: { icon: '★', label: 'Прибрати з обраного', active: true } };
export const Small = { args: { size: 'sm', icon: '✕', label: 'Видалити' } };
