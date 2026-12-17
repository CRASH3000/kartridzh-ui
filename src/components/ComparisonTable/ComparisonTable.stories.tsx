import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { revisionColumns, revisionRows } from '../../stories/examples.js';
import { ComparisonTable } from './ComparisonTable.js';

const meta = {
  id: 'content-comparison-table',
  title: 'Содержимое/ComparisonTable',
  component: ComparisonTable,
  tags: ['autodocs'],
  args: { caption: 'Издания Nintendo 64', columns: revisionColumns, rows: revisionRows },
  argTypes: {
    caption: { control: 'text', description: 'Подпись и доступное имя таблицы.' },
    columns: { control: 'object', description: 'Идентификаторы и заголовки сравниваемых моделей.' },
    rows: { control: 'object', description: 'Характеристики и их значения по идентификаторам столбцов.' },
    rowHeading: { control: 'text' },
    density: { control: 'inline-radio', options: ['standard', 'compact'] },
    highlight: { control: 'select', options: [undefined, 'standard', 'pikachu'] },
  },
  parameters: {
    docs: { description: { component: 'Таблица сравнения с заголовками строк и столбцов. На узком экране область таблицы прокручивается горизонтально и принимает фокус. highlight выделяет столбец, density меняет плотность.' } },
  },
} satisfies Meta<typeof ComparisonTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { name: 'Настройка' };
export const Compact: Story = { name: 'Компактная с акцентом', args: { density: 'compact', highlight: 'pikachu' } };
export const Narrow: Story = {
  name: 'Узкая область',
  render: args => <div style={{ maxWidth: '18rem' }}><ComparisonTable {...args} /></div>,
  play: async ({ canvas }) => {
    const region = canvas.getByRole('region', { name: 'Издания Nintendo 64' });
    await expect(region.scrollWidth).toBeGreaterThan(region.clientWidth);
    await expect(canvas.getByRole('columnheader', { name: 'Оригинальная модель' })).toBeVisible();
    await expect(canvas.getByRole('rowheader', { name: 'Корпус' })).toBeVisible();
  },
};
