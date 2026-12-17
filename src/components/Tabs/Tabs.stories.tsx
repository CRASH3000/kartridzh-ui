import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Tabs } from './Tabs.js';

const meta = {
  id: 'navigation-tabs',
  title: 'Навигация/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  args: {
    label: 'Тип приставки',
    variant: 'folder',
    items: [
      { value: 'all', label: 'Все', content: 'Nintendo 64 и Game Boy Color' },
      { value: 'home', label: 'Стационарные', content: 'Nintendo 64' },
      { value: 'handheld', label: 'Портативные', content: 'Game Boy Color' },
    ],
  },
  argTypes: {
    items: { control: 'object', description: 'Ключ, метка, содержимое и доступность каждой вкладки.' },
    label: { control: 'text' },
    variant: { control: 'inline-radio', options: ['folder', 'underline'] },
    defaultValue: { control: 'select', options: ['all', 'home', 'handheld'] },
    value: { control: false, description: 'Ключ выбранной вкладки в управляемом режиме.' },
    onValueChange: { control: false, description: 'Сообщает о выборе новой вкладки.' },
  },
  render: args => <Tabs key={args.defaultValue ?? 'initial'} {...args} />,
  parameters: {
    docs: { description: { component: 'Вкладки на базе Mantine с оформлением «Картриджа». Подходят для категорий каталога. Стрелки переключают вкладки, Home и End перемещают к краям списка.' } },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { name: 'Настройка' };
export const Underline: Story = { name: 'Подчёркивание', args: { variant: 'underline', defaultValue: 'handheld' } };
export const Keyboard: Story = {
  name: 'Управление стрелками',
  play: async ({ canvas, userEvent }) => {
    const all = canvas.getByRole('tab', { name: 'Все' });
    all.focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvas.getByRole('tab', { name: 'Стационарные' })).toHaveAttribute('aria-selected', 'true');
    await expect(canvas.getByRole('tabpanel', { name: 'Стационарные' })).toHaveTextContent('Nintendo 64');
  },
};
