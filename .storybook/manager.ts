import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Картридж · UI-kit',
    colorPrimary: '#283823',
    colorSecondary: '#304b27',
    appBg: '#f4ecdb',
    appContentBg: '#fffaf0',
    appBorderColor: '#d2c5aa',
    appBorderRadius: 4,
    textColor: '#25281b',
    textMutedColor: '#565744',
    barBg: '#fffaf0',
    barTextColor: '#565744',
    barSelectedColor: '#304b27',
    inputBorder: '#827452',
  }),
});
