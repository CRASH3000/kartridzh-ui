# Картридж UI

**Библиотека React-компонентов для игрового архива «Картридж».** Из восьми компонентов собран интерфейс сайта, от поля поиска до таблицы ревизий. В Storybook можно настроить каждый компонент и попробовать их вместе на журнальном развороте.

[Открыть Storybook](https://kartridzh-ui.vercel.app/?path=/story/kartridzh-overview--spread) · [Посмотреть сайт](https://kartridzh.vercel.app/) · [Скачать npm-пакет](https://github.com/CRASH3000/kartridzh-ui/releases/tag/v0.1.1)

[![Журнальный разворот с поиском и списком компонентов в Storybook](docs/screenshots/storybook.jpg)](https://kartridzh-ui.vercel.app/?path=/story/kartridzh-overview--spread)

## Запуск Storybook

Понадобятся Git и Node.js 24.

```sh
git clone https://github.com/CRASH3000/kartridzh-ui.git
cd kartridzh-ui
npm ci
npm run storybook
```

Открой [localhost:6006](http://localhost:6006/) и выбери «Интерактивный разворот». Попробуй найти `N64` или `GBC`. У отдельного компонента размеры, оформление и состояния доступны в панели **Controls**.

## Компоненты

| Компонент | Для чего нужен | Что можно настроить |
| --- | --- | --- |
| [Button](https://kartridzh-ui.vercel.app/?path=/docs/controls-button--docs) | Запустить поиск | Размер, акцент, загрузку, отключённое состояние и символ контроллера |
| [TextField](https://kartridzh-ui.vercel.app/?path=/docs/controls-text-field--docs) | Ввести название консоли | Размер, вид поля, подсказку и сообщение об ошибке |
| [Switch](https://kartridzh-ui.vercel.app/?path=/docs/controls-switch--docs) | Переключить тему | Размер, контур или заливку |
| [Accordion](https://kartridzh-ui.vercel.app/?path=/docs/content-accordion--docs) | Раскрыть историю и характеристики | Линии или рамки, открытую секцию и доступность разделов |
| [Tabs](https://kartridzh-ui.vercel.app/?path=/docs/navigation-tabs--docs) | Выбрать категорию приставок | Вкладки с подчёркиванием или в виде папок |
| [Navigation](https://kartridzh-ui.vercel.app/?path=/docs/navigation-links--docs) | Перейти по разделам | Оформление ссылок и текущий раздел |
| [ComparisonTable](https://kartridzh-ui.vercel.app/?path=/docs/content-comparison-table--docs) | Сравнить ревизии | Плотность строк и выделенный столбец |
| [MediaCard](https://kartridzh-ui.vercel.app/?path=/docs/content-media-card--docs) | Показать приставку или рецензию | Вертикальную или горизонтальную компоновку, рамку, место в рейтинге и оценку |

## Темы

«Бумага» и «Чернила» — светлая и тёмная темы с общими цветами Сандзо Вады. В Storybook тема меняется в верхней панели. В приложении за неё отвечает `ThemeProvider`.

[![Темы «Бумага» и «Чернила» рядом на одних и тех же элементах](docs/screenshots/themes.jpg)](https://kartridzh-ui.vercel.app/?path=/story/kartridzh-palette--themes)

Цвета хранятся в [DTCG-токенах](src/tokens/colors.tokens.json). После правок команда `npm run tokens` обновляет CSS-переменные. Стили компонентов отделены с помощью CSS Modules. [Референсы и лицензии](THIRD_PARTY_NOTICES.md)

## Подключение npm-пакета

Пакет рассчитан на React и React DOM 19.2 или новее в пределах ветки 19. Установи опубликованную версию из GitHub Releases.

```sh
npm install https://github.com/CRASH3000/kartridzh-ui/releases/download/v0.1.1/kartridzh-ui-0.1.1.tgz
```

Подключи стили один раз в приложении.

```tsx
import { Button, TextField, ThemeProvider } from 'kartridzh-ui';
import 'kartridzh-ui/styles.css';

export function SearchExample() {
  return (
    <ThemeProvider defaultTheme="paper">
      <TextField name="console" label="Название приставки" type="search" />
      <Button controller>Найти приставку</Button>
    </ThemeProvider>
  );
}
```

В пакете есть ESM-сборка, типы TypeScript, стили, шрифты и цветовые токены. Для локальной проверки можно собрать архив командой `npm pack` и установить полученный `.tgz` в отдельное приложение. [Код лендинга](https://github.com/CRASH3000/kartridzh) · [История версий](CHANGELOG.md)

## Проверки и публикация

```sh
npm run check
npx playwright install chromium --only-shell
npm test
npm run build
npm run build-storybook
```

Тесты в Chromium проверяют взаимодействие с компонентами и доступность. Для запуска с уже установленным браузером укажи путь к нему в `KR_TEST_CHROMIUM`. Основной Storybook собирается на Vercel по `vercel.json`, а GitHub Actions проверяет проект и обновляет [зеркало на GitHub Pages](https://crash3000.github.io/kartridzh-ui/).

Библиотека сделана для курса по дизайн-системам. События и типы опираются на вебинар 3, композиция — на 4, Storybook и CSS Modules — на 5, темы и Mantine — на 7–8, доступность и упаковка — на 9–12.
