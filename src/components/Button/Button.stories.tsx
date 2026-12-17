import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { Button } from './Button.js';

const meta = {
  id: 'controls-button',
  title: 'Управление/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Открыть выпуск', variant: 'solid', size: 'md', onClick: fn() },
  argTypes: {
    children: { control: 'text', description: 'Видимая подпись и доступное имя кнопки.' },
    variant: { control: 'inline-radio', options: ['solid', 'outline', 'quiet'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    controller: { control: 'boolean' },
    loading: { control: 'boolean' },
    disabled: { control: 'boolean' },
    type: { control: 'select', options: ['button', 'submit', 'reset'] },
    onClick: { control: false, description: 'Обработчик нативной активации.' },
  },
  parameters: {
    docs: { description: { component: 'Вызывает действие или отправляет форму с type="submit". Стиль и размер задаются независимо. Символ контроллера декоративный, доступное имя остаётся стабильным.' } },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { name: 'Настройка' };

export const Variants: Story = {
  name: 'Варианты и состояния',
  render: args => (
    <div className="kr-story-row">
      <Button {...args} variant="solid">Открыть выпуск</Button>
      <Button {...args} variant="outline">Весь каталог</Button>
      <Button {...args} variant="quiet" size="sm">Назад</Button>
      <Button {...args} disabled>Недоступно</Button>
      <Button {...args} loading>Загрузка</Button>
    </div>
  ),
};

export const Controller: Story = {
  name: 'Символ контроллера',
  args: { controller: true, size: 'lg' },
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole('button', { name: 'Открыть выпуск' });
    await expect(button).toHaveTextContent('×');
    await userEvent.hover(button);
    await expect(button).toHaveTextContent('A');
    await userEvent.unhover(button);
    await userEvent.hover(button);
    await expect(button).toHaveTextContent('B');
    await expect(button).toHaveAccessibleName('Открыть выпуск');
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

export const Busy: Story = {
  name: 'Повторное действие во время загрузки',
  args: { loading: true },
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole('button', { name: 'Открыть выпуск' });
    await expect(button).toHaveAttribute('aria-busy', 'true');
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};
