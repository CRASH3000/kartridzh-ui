import type { Preview } from '@storybook/react-vite';
import { useGlobals } from 'storybook/preview-api';
import { ThemeProvider, type Theme } from '../src/index.js';
import '../src/styles/index.css';
import './preview.css';

const preview: Preview = {
  initialGlobals: { krTheme: 'paper' },
  globalTypes: {
    krTheme: {
      description: 'Цветовая схема компонентов',
      toolbar: {
        title: 'Тема',
        icon: 'paintbrush',
        dynamicTitle: true,
        items: [
          { value: 'paper', title: 'Бумага' },
          { value: 'ink', title: 'Чернила' },
        ],
      },
    },
  },
  decorators: [
    (Story, { parameters }) => {
      const [globals, updateGlobals] = useGlobals();
      return (
        <ThemeProvider
          theme={globals.krTheme as Theme}
          onThemeChange={theme => updateGlobals({ krTheme: theme })}
          className={parameters.fullSpread ? 'kr-preview kr-preview-spread' : 'kr-preview'}
        >
          <Story />
        </ThemeProvider>
      );
    },
  ],
  parameters: {
    layout: 'fullscreen',
    a11y: { test: 'error' },
    options: {
      storySort: { order: ['Картридж', ['Обзор', 'Палитра'], 'Управление', 'Содержимое', 'Навигация'] },
    },
  },
};

export default preview;
