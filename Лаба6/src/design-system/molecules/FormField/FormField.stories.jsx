import FormField from './FormField.jsx';
import Input from '../../atoms/Input/Input.jsx';
import Select from '../../atoms/Select/Select.jsx';

export default {
  title: 'Molecules/FormField',
  component: FormField,
  tags: ['autodocs'],
  args: { label: 'Пошук за місцем' },
};

export const WithInput = { args: { children: <Input placeholder="напр. Alaska" /> } };
export const WithHint = {
  args: { hint: 'Пошук без урахування регістру', children: <Input placeholder="напр. Alaska" /> },
};
export const WithError = {
  args: { error: 'Введіть щонайменше 2 символи', children: <Input invalid defaultValue="A" /> },
};
export const WithSelect = {
  args: {
    label: 'Мін. магнітуда',
    children: (
      <Select
        options={[
          { value: '', label: 'Будь-яка' },
          { value: '4.5', label: 'M 4.5+' },
        ]}
      />
    ),
  },
};
