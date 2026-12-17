import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { Navigation } from './Navigation.js';

const meta = {
  id: 'navigation-links',
  title: 'Навигация/Navigation',
  component: Navigation,
  tags: ['autodocs'],
  args: {
    label: 'Разделы выпуска',
    items: [
      { href: '#navigation-catalog', label: 'Каталог', current: 'location' },
      { href: '#navigation-revisions', label: 'Ревизии' },
    ],
  },
  argTypes: {
    items: { control: 'object', description: 'Адрес, подпись и признак текущего пункта.' },
    label: { control: 'text', description: 'Доступное имя навигации.' },
    variant: { control: 'inline-radio', options: ['strip', 'quiet'] },
    onNavigate: { control: false, description: 'Получает выбранный пункт и событие ссылки.' },
  },
  render: args => (
    <div>
      <Navigation {...args} />
      <h2 id="navigation-catalog">Каталог</h2>
      <h2 id="navigation-revisions">Ревизии</h2>
    </div>
  ),
  parameters: {
    docs: { description: { component: 'Группа обычных ссылок для переходов по страницам или якорям. Передавайте current только текущему пункту. onNavigate подходит для адаптера маршрутизатора.' } },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { name: 'Настройка' };
export const Quiet: Story = { name: 'Без разделительных линий', args: { variant: 'quiet' } };
export const Current: Story = {
  name: 'Текущий раздел',
  args: { onNavigate: fn((_item, event) => event.preventDefault()) },
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByRole('link', { name: 'Каталог' })).toHaveAttribute('aria-current', 'location');
    await userEvent.click(canvas.getByRole('link', { name: 'Ревизии' }));
    await expect(args.onNavigate).toHaveBeenCalledOnce();
  },
};
