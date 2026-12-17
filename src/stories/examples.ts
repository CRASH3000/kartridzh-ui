import type { ComparisonColumn, ComparisonRow, MediaCardProps } from '../index.js';
import nintendo64 from './assets/nintendo-64.webp';
import gameBoyColor from './assets/game-boy-color.webp';

type ConsoleExample = Pick<MediaCardProps, 'title' | 'image' | 'eyebrow' | 'description' | 'metadata'> & {
  id: string;
  year: number;
  aliases: readonly string[];
  category: 'home' | 'handheld';
};

export const consoles: readonly ConsoleExample[] = [
  {
    id: 'nintendo-64',
    title: 'Nintendo 64',
    year: 1996,
    category: 'home',
    aliases: ['nintendo 64', 'nintendo64', 'n64', 'нинтендо 64'],
    image: { src: nintendo64, alt: 'Чёрная Nintendo 64 с серым контроллером', fit: 'contain' },
    eyebrow: 'Стационарная · 1996',
    description: 'Картриджи, аналоговый стик и четыре порта для игры на одном экране.',
    metadata: 'Nintendo',
  },
  {
    id: 'game-boy-color',
    title: 'Game Boy Color',
    year: 1998,
    category: 'handheld',
    aliases: ['game boy color', 'gameboy color', 'gameboycolor', 'gbc', 'гейм бой колор'],
    image: { src: gameBoyColor, alt: 'Game Boy Color в полупрозрачном фиолетовом корпусе', fit: 'contain' },
    eyebrow: 'Портативная · 1998',
    description: 'Цветной экран и знакомая форма Game Boy, которую легко узнать в прозрачном корпусе.',
    metadata: 'Nintendo',
  },
];

export const nintendo64Image = nintendo64;

export const sampleGame: MediaCardProps = {
  title: 'The Legend of Zelda: Ocarina of Time',
  rank: 1,
  eyebrow: 'Приключение · 1998',
  description: 'Между детством и взрослой жизнью Линка лежит один прыжок во времени. Возвращаться в знакомые места интересно ради того, как изменился Хайрул и что теперь можно в нём открыть.',
  metadata: 'Nintendo 64 · Nintendo',
  rating: { score: 99, outOf: 100, source: 'Metacritic' },
  href: 'https://www.metacritic.com/game/the-legend-of-zelda-ocarina-of-time-1998/',
  variant: 'editorial',
};

export const revisionColumns: ComparisonColumn[] = [
  { id: 'standard', title: 'Оригинальная модель' },
  { id: 'pikachu', title: 'Pokémon Special Edition' },
];

export const revisionRows: ComparisonRow[] = [
  { id: 'color', title: 'Корпус', values: { standard: 'Чёрный', pikachu: 'Сине-жёлтый' } },
  { id: 'case', title: 'Детали дизайна', values: { standard: 'Ровная верхняя панель', pikachu: 'Фигурка Пикачу на панели' } },
  { id: 'controllers', title: 'Разъёмы контроллеров', values: { standard: '4', pikachu: '4' } },
];
