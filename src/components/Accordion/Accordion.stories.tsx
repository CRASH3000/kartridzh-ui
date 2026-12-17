import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Accordion } from './Accordion.js';

const meta = {
  id: 'content-accordion',
  title: 'Содержимое/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  args: { variant: 'lined', defaultValue: 'history' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['lined', 'boxed'] },
    defaultValue: { control: 'select', options: [null, 'history', 'specs'] },
    value: { control: false, description: 'Ключ открытого раздела или null в управляемом режиме.' },
    onValueChange: { control: false, description: 'Сообщает о раскрытии или закрытии.' },
  },
  render: args => (
    <div className="kr-story-column">
      <Accordion key={args.defaultValue ?? 'closed'} {...args}>
        <Accordion.Item value="history">
          <Accordion.Trigger>История</Accordion.Trigger>
          <Accordion.Panel>В 1996 году Nintendo представила Nintendo 64.</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="specs">
          <Accordion.Trigger>Характеристики</Accordion.Trigger>
          <Accordion.Panel>Четыре порта для контроллеров и игры на картриджах.</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="unavailable" disabled>
          <Accordion.Trigger>Дополнение к выпуску</Accordion.Trigger>
          <Accordion.Panel>Дополнительная секция.</Accordion.Panel>
        </Accordion.Item>
      </Accordion>
    </div>
  ),
  parameters: {
    docs: { description: { component: 'Составной компонент с одной открытой секцией. Соедините Accordion.Item, Trigger и Panel. У каждой секции свой value. Для управляемого состояния используйте value и onValueChange.' } },
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { name: 'Настройка' };
export const Boxed: Story = { name: 'Секции в рамках', args: { variant: 'boxed', defaultValue: null } };
export const Keyboard: Story = {
  name: 'Управление с клавиатуры',
  play: async ({ canvas, userEvent }) => {
    const history = canvas.getByRole('button', { name: 'История' });
    const specs = canvas.getByRole('button', { name: 'Характеристики' });
    await expect(history).toHaveAttribute('aria-expanded', 'true');
    specs.focus();
    await userEvent.keyboard('{Enter}');
    await expect(specs).toHaveAttribute('aria-expanded', 'true');
    await expect(history).toHaveAttribute('aria-expanded', 'false');
    await expect(canvas.getByRole('region', { name: 'Характеристики' })).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Дополнение к выпуску' })).toBeDisabled();
  },
};
