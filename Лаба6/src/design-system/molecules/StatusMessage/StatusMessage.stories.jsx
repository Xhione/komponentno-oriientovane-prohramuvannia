import StatusMessage from './StatusMessage.jsx';
import Button from '../../atoms/Button/Button.jsx';

export default {
  title: 'Molecules/StatusMessage',
  component: StatusMessage,
  tags: ['autodocs'],
  argTypes: { variant: { control: 'inline-radio', options: ['loading', 'empty', 'error'] } },
};

export const Loading = { args: { variant: 'loading', title: 'Завантажуємо землетруси…' } };
export const Empty = {
  args: { variant: 'empty', title: 'Подій не знайдено', description: 'Спробуйте змінити фільтри.' },
};
export const ErrorState = {
  args: {
    variant: 'error',
    title: 'Не вдалося завантажити дані',
    description: 'HTTP 503 Service Unavailable',
    action: <Button>Спробувати ще раз</Button>,
  },
};
