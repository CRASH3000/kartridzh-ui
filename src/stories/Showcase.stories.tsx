import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Showcase } from './Showcase.js';

const meta = {
  id: 'kartridzh-overview',
  title: 'Картридж/Обзор',
  component: Showcase,
  parameters: { fullSpread: true, controls: { disable: true } },
} satisfies Meta<typeof Showcase>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Spread: Story = { name: 'Интерактивный разворот' };

export const SearchCase: Story = {
  name: 'Проверка поиска',
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('searchbox', { name: 'Название приставки' });
    const submit = canvas.getByRole('button', { name: 'Найти приставку' });
    await userEvent.type(input, 'Nintendo 46');
    await userEvent.click(submit);
    await expect(canvas.getByRole('alert')).toHaveTextContent('Приставка не найдена');
    await userEvent.clear(input);
    await userEvent.type(input, 'GBC');
    await userEvent.click(submit);
    await expect(canvas.getByRole('heading', { name: 'Game Boy Color', level: 2 })).toBeVisible();
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();
    const themeSwitch = canvas.getByRole('switch', { name: 'Тёмная тема' });
    const wrapper = themeSwitch.closest('[data-kr-theme]');
    const initialTheme = wrapper?.getAttribute('data-kr-theme');
    const nextTheme = initialTheme === 'ink' ? 'paper' : 'ink';
    await userEvent.click(themeSwitch);
    await expect(themeSwitch).toHaveProperty('checked', nextTheme === 'ink');
    await expect(wrapper).toHaveAttribute('data-kr-theme', nextTheme);
    await userEvent.click(themeSwitch);
    await expect(wrapper).toHaveAttribute('data-kr-theme', initialTheme);
  },
};
