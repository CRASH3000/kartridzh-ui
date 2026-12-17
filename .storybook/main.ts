import type { StorybookConfig } from '@storybook/react-vite';
import { mergeConfig } from 'vite';

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: ['../src/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-vitest'],
  staticDirs: ['../public'],
  features: { docgenServer: false },
  typescript: { reactDocgen: false },
  viteFinal: config => mergeConfig(config, {
    build: {
      rolldownOptions: {
        onwarn(warning, handleWarning) {
          // Storybook builds a client-only preview, so Mantine's React Server Components directives do not apply.
          if (warning.code === 'MODULE_LEVEL_DIRECTIVE' && warning.message.includes('node_modules/@mantine/')) return;
          handleWarning(warning);
        },
      },
    },
  }),
};

export default config;
