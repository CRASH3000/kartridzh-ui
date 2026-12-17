import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, TextField, ThemeProvider } from '../index.js';
import styles from './Palette.module.css';

const colors = [
  { token: 'canvas', title: 'Фон' },
  { token: 'surface', title: 'Поверхность' },
  { token: 'text', title: 'Текст' },
  { token: 'primary', title: 'Действие' },
  { token: 'salmon', title: 'Ochraceous Salmon' },
  { token: 'leaf', title: 'Night Green' },
];

function Palette() {
  return (
    <main className={styles.page}>
      <h1>Палитра «Картриджа»</h1>
      <p>
        Охристый лососевый и зелёный — из сочетания № 32. В каждой теме у текста, действий,
        фокуса и ошибок свои цветовые роли.
      </p>
      <div className={styles.grid}>
        {([{ theme: 'paper', title: 'Бумага' }, { theme: 'ink', title: 'Чернила' }] as const).map(item => (
          <ThemeProvider key={item.theme} theme={item.theme} className={styles.sheet}>
            <h2>{item.title}</h2>
            <ul className={styles.swatches}>
              {colors.map(color => (
                <li key={color.token}>
                  <span className={styles.swatch} style={{ backgroundColor: `var(--kr-color-${color.token})` }} />
                  <span>{color.title}</span>
                </li>
              ))}
            </ul>
            <TextField label="Название приставки" type="search" defaultValue="Nintendo 64" />
            <Button controller>Найти приставку</Button>
          </ThemeProvider>
        ))}
      </div>
      <p><a href="https://colorcombinations.org/palettes/wada-032-ochraceous-salmon-night-green/">Сочетание № 32 в цифровом каталоге Сандзо Вады</a></p>
    </main>
  );
}

const meta = {
  id: 'kartridzh-palette',
  title: 'Картридж/Палитра',
  component: Palette,
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof Palette>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Themes: Story = { name: 'Бумага и Чернила' };
