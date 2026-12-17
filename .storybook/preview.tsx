import type { Preview } from '@storybook/react-vite';
import { useEffect, useState, type PropsWithChildren } from 'react';
import { useGlobals } from 'storybook/preview-api';
import { ThemeProvider, type Theme } from '../src/index.js';
import '../src/styles/index.css';
import './preview.css';

interface PreviewThemeProps {
  toolbarTheme: Theme;
  onThemeChange: (theme: Theme) => void;
  className: string;
}

function PreviewTheme({ toolbarTheme, onThemeChange, className, children }: PropsWithChildren<PreviewThemeProps>) {
  const [theme, setTheme] = useState(toolbarTheme);

  useEffect(() => {
    setTheme(toolbarTheme);
  }, [toolbarTheme]);

  return (
    <ThemeProvider
      theme={theme}
      onThemeChange={nextTheme => {
        setTheme(nextTheme);
        onThemeChange(nextTheme);
      }}
      className={className}
    >
      {children}
    </ThemeProvider>
  );
}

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
        <PreviewTheme
          toolbarTheme={globals.krTheme === 'ink' ? 'ink' : 'paper'}
          onThemeChange={theme => updateGlobals({ krTheme: theme })}
          className={parameters.fullSpread ? 'kr-preview kr-preview-spread' : 'kr-preview'}
        >
          <Story />
        </PreviewTheme>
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
