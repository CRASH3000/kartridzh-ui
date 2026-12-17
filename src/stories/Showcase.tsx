import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Accordion, Button, ComparisonTable, MediaCard, Navigation, Switch, Tabs, TextField, useTheme,
} from '../index.js';
import { consoles, nintendo64Image, revisionColumns, revisionRows, sampleGame } from './examples.js';
import styles from './Showcase.module.css';

const sections = [
  { href: '#catalog', label: 'Каталог' },
  { href: '#console-details', label: 'Досье' },
  { href: '#game-review', label: 'Во что поиграть' },
] as const;

const categories = [
  { value: 'all', label: 'Все' },
  { value: 'home', label: 'Стационарные' },
  { value: 'handheld', label: 'Портативные' },
] as const;

function normalize(value: string) {
  return value.trim().toLocaleLowerCase('ru').replace(/\s+/g, ' ');
}

export function Showcase() {
  const { theme, setTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');
  const [selection, setSelection] = useState<{ id: string }>();
  const [section, setSection] = useState<string>('#catalog');
  const detailsRef = useRef<HTMLElement>(null);
  const console = consoles.find(entry => entry.id === selection?.id) ?? consoles[0];

  useEffect(() => {
    if (selection) detailsRef.current?.focus();
  }, [selection]);

  function openConsole(id: string) {
    setSection('#console-details');
    setSelection({ id });
  }

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = normalize(query);
    const match = consoles.find(entry => entry.aliases.includes(name));
    if (!match) {
      setError(name
        ? 'Приставка не найдена. Проверьте название или покажите весь каталог.'
        : 'Введите название приставки, например Nintendo 64.');
      return;
    }

    setError('');
    openConsole(match.id);
  }

  function showCatalog() {
    setSection('#catalog');
    document.getElementById('catalog')?.focus();
  }

  return (
    <main className={styles.spread} id="top">
      <header className={styles.masthead}>
        <a className={styles.wordmark} href="#top">Картридж</a>
        <Navigation
          variant="quiet"
          label="Разделы разворота"
          items={sections.map(item => ({ ...item, current: item.href === section ? 'location' : undefined }))}
          onNavigate={item => setSection(item.href)}
        />
        <Switch
          label="Тёмная тема"
          size="sm"
          checked={theme === 'ink'}
          onChange={event => setTheme(event.currentTarget.checked ? 'ink' : 'paper')}
        />
      </header>

      <section className={styles.hero} aria-labelledby="archive-title">
        <div className={styles.lead}>
          <p className={styles.kicker}>Демонстрация UI-kit</p>
          <h1 id="archive-title">Архив<br />приставок</h1>
          <p className={styles.dek}>Попробуйте найти консоль, сравнить издания и открыть рекомендацию игры.</p>
          <form className={styles.search} onSubmit={search} noValidate>
            <TextField
              label="Название приставки"
              type="search"
              size="lg"
              value={query}
              error={error}
              placeholder="Nintendo 64 или Game Boy Color"
              onChange={event => {
                setQuery(event.currentTarget.value);
                setError('');
              }}
            />
            <div className={styles.actions}>
              <Button type="submit" controller>Найти приставку</Button>
              <Button variant="outline" onClick={showCatalog}>Показать весь каталог</Button>
            </div>
          </form>
        </div>

        <figure className={styles.cover}>
          <div className={styles.coverImage}>
            <img src={nintendo64Image} alt="Чёрная Nintendo 64 с серым контроллером" fetchPriority="high" />
          </div>
          <figcaption className={styles.caption}>
            <strong>Nintendo 64</strong>
            <span>Стационарная консоль · 1996</span>
          </figcaption>
        </figure>
      </section>

      <section className={styles.section} id="catalog" tabIndex={-1} aria-labelledby="catalog-title">
        <h2 id="catalog-title">Каталог приставок</h2>
        <Tabs
          label="Тип приставки"
          items={categories.map(category => ({
            ...category,
            content: (
              <div className={styles.cards}>
                {consoles.filter(entry => category.value === 'all' || entry.category === category.value).map(entry => (
                  <MediaCard
                    key={entry.id}
                    title={entry.title}
                    image={entry.image}
                    eyebrow={entry.eyebrow}
                    description={entry.description}
                    metadata={entry.metadata}
                    href="#console-details"
                    onFollow={event => {
                      event.preventDefault();
                      openConsole(entry.id);
                    }}
                  />
                ))}
              </div>
            ),
          }))}
        />
      </section>

      <section className={styles.section} ref={detailsRef} id="console-details" tabIndex={-1} aria-labelledby="details-title">
        {console && (
          <>
            <p className={styles.kicker}>{console.eyebrow}</p>
            <h2 id="details-title">{console.title}</h2>
            <div className={styles.details}>
              <Accordion defaultValue="history" variant="lined" key={console.id}>
                <Accordion.Item value="history">
                  <Accordion.Trigger>История</Accordion.Trigger>
                  <Accordion.Panel>
                    <p>{console.description}</p>
                    <p>Год выпуска — {console.year}.</p>
                    <a href="https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Nintendo-History-625945.html">История Nintendo</a>
                  </Accordion.Panel>
                </Accordion.Item>
                <Accordion.Item value="specs">
                  <Accordion.Trigger>Характеристики</Accordion.Trigger>
                  <Accordion.Panel>
                    {console.id === 'nintendo-64'
                      ? 'Стационарная консоль с четырьмя портами для контроллеров.'
                      : 'Портативная консоль с цветным экраном и картриджами Game Boy.'}
                  </Accordion.Panel>
                </Accordion.Item>
              </Accordion>
              {console.id === 'nintendo-64' && (
                <ComparisonTable caption="Два издания Nintendo 64" columns={revisionColumns} rows={revisionRows} highlight="pikachu" />
              )}
            </div>
          </>
        )}
      </section>

      <section className={styles.section} id="game-review" aria-labelledby="review-title">
        <h2 id="review-title">Во что поиграть на Nintendo 64</h2>
        <div className={styles.review}>
          <MediaCard {...sampleGame} />
        </div>
      </section>
    </main>
  );
}
