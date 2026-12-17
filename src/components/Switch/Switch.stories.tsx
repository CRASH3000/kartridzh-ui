import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Switch } from './Switch.js';
import { ThemeProvider, useTheme } from '../../theme/ThemeProvider.js';

const meta = {
  id: 'controls-switch',
  title: 'Управление/Switch',
  component: Switch,
  tags: ['autodocs'],
  args: { label: 'Тёмная тема', variant: 'solid', size: 'md' },
  argTypes: {
    label: { control: 'text', description: 'Название переключаемой настройки.' },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    variant: { control: 'inline-radio', options: ['solid', 'outline'] },
    defaultChecked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    onChange: { control: false, description: 'Для управляемого переключателя передайте checked и обработчик изменения.' },
  },
  render: args => <Switch key={String(args.defaultChecked)} {...args} />,
  parameters: {
    docs: { description: { component: 'Переключает двухпозиционную настройку. Для темы используйте checked и onChange вместе с ThemeProvider. Метка остаётся одинаковой в обоих состояниях.' } },
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

function ThemeExample() {
  const { theme, setTheme } = useTheme();
  return (
    <div style={{ background: 'var(--kr-color-canvas)', padding: 'var(--kr-space-4)' }}>
      <Switch
        label="Тёмная тема"
        checked={theme === 'ink'}
        onChange={event => setTheme(event.currentTarget.checked ? 'ink' : 'paper')}
      />
      <p>Текущая тема — {theme === 'ink' ? 'Чернила' : 'Бумага'}</p>
    </div>
  );
}

export const Playground: Story = { name: 'Настройка' };
export const Outline: Story = { name: 'Компактный контурный', args: { size: 'sm', variant: 'outline', defaultChecked: true } };
export const LiveTheme: Story = {
  name: 'Переключение темы',
  render: () => <ThemeProvider><ThemeExample /></ThemeProvider>,
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole('switch', { name: 'Тёмная тема' });
    await userEvent.click(toggle);
    await expect(toggle).toBeChecked();
    await expect(canvas.getByText('Текущая тема — Чернила')).toBeVisible();
    await userEvent.keyboard(' ');
    await expect(toggle).not.toBeChecked();
  },
};
