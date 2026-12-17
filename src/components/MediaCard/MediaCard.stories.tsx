import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { consoles, sampleGame } from '../../stories/examples.js';
import { MediaCard } from './MediaCard.js';

const [nintendo64] = consoles;

const meta = {
  id: 'content-media-card',
  title: 'Содержимое/MediaCard',
  component: MediaCard,
  tags: ['autodocs'],
  args: {
    title: 'Nintendo 64',
    image: nintendo64?.image,
    eyebrow: 'Стационарная · 1996',
    description: 'Четыре порта для контроллеров и игры на картриджах.',
    metadata: 'Nintendo',
  },
  argTypes: {
    title: { control: 'text' },
    image: { control: 'object', description: 'Адрес изображения, alt и способ вписывания.' },
    eyebrow: { control: 'text', description: 'Рубрика или категория материала.' },
    description: { control: 'text' },
    metadata: { control: 'text' },
    href: { control: 'text', description: 'Адрес перехода по карточке.' },
    rating: { control: 'object', description: 'Оценка, максимум шкалы и источник.' },
    layout: { control: 'inline-radio', options: ['vertical', 'horizontal'] },
    variant: { control: 'inline-radio', options: ['framed', 'editorial'] },
    rank: { control: { type: 'number', min: 1 } },
  },
  parameters: {
    docs: { description: { component: 'Карточка приставки, игры или статьи. Может содержать изображение, рубрику, описание, факты, место и оценку. Если есть href, карточка целиком ведёт по ссылке с доступным названием.' } },
  },
} satisfies Meta<typeof MediaCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  name: 'Карточка приставки',
  render: args => <div className="kr-story-column"><MediaCard {...args} /></div>,
};
export const Horizontal: Story = {
  name: 'Журнальная строка',
  args: { layout: 'horizontal', variant: 'editorial' },
};
export const Review: Story = {
  name: 'Игра с местом и оценкой',
  args: { ...sampleGame, image: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: sampleGame.title })).toHaveAttribute('href', sampleGame.href);
    await expect(canvas.getByText('Metacritic', { exact: false })).toBeVisible();
  },
};
