import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { TextField } from './TextField.js';

const meta = {
  id: 'controls-text-field',
  title: 'Управление/TextField',
  component: TextField,
  tags: ['autodocs'],
  args: { label: 'Название приставки', placeholder: 'Например, Nintendo 64', type: 'search', onChange: fn() },
  decorators: [Story => <div className="kr-story-column"><Story /></div>],
  argTypes: {
    label: { control: 'text', description: 'Видимая метка поля.' },
    placeholder: { control: 'text' },
    variant: { control: 'inline-radio', options: ['outline', 'filled'] },
    size: { control: 'inline-radio', options: ['md', 'lg'] },
    type: { control: 'select', options: ['text', 'search', 'email', 'tel', 'number'] },
    error: { control: 'text' },
    hint: { control: 'text' },
    defaultValue: { control: 'text' },
    onChange: { control: false, description: 'Обработчик изменения нативного поля.' },
  },
  render: args => <TextField key={String(args.defaultValue)} {...args} />,
  parameters: {
    docs: { description: { component: 'Нативное поле с постоянной меткой, подсказкой и сообщением об ошибке. Поддерживает value/onChange и defaultValue. Передавайте понятное исправление через error.' } },
  },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { name: 'Настройка' };
export const Filled: Story = {
  name: 'Заполненное поле',
  args: { variant: 'filled', defaultValue: 'Game Boy Color', hint: 'Можно ввести сокращение GBC.' },
};
export const Invalid: Story = {
  name: 'Ошибка поиска',
  args: { defaultValue: 'Nintendo 46', error: 'Приставка не найдена. Проверьте название или откройте каталог.' },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('searchbox', { name: 'Название приставки' });
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(input).toHaveAccessibleDescription(/Проверьте название/);
    await expect(canvas.getByRole('alert')).toBeVisible();
  },
};
export const Editing: Story = {
  name: 'Ввод текста',
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole('searchbox', { name: 'Название приставки' });
    await userEvent.type(input, 'N64');
    await expect(input).toHaveValue('N64');
    await expect(args.onChange).toHaveBeenCalled();
  },
};
