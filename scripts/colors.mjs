import { readFileSync, writeFileSync } from 'node:fs';

const source = new URL('../src/tokens/colors.tokens.json', import.meta.url);
const target = new URL('../src/styles/colors.css', import.meta.url);
const { wada, paper, ink } = JSON.parse(readFileSync(source, 'utf8'));

function toHex(token) {
  const value = typeof token.$value === 'string'
    ? wada[token.$value.slice('{wada.'.length, -1)].$value
    : token.$value;
  const channels = value.components.map(channel =>
    Math.round(channel * 255).toString(16).padStart(2, '0'),
  );
  return `#${channels.join('')}`;
}

function colorRules(selector, theme) {
  const rules = Object.entries(theme)
    .filter(([name]) => !name.startsWith('$'))
    .map(([name, token]) => `  --kr-color-${name}: ${toHex(token)};`);
  return [`${selector} {`, ...rules, '}'].join('\n');
}

const css = [
  '/* Generated from colors.tokens.json. Run npm run tokens to update. */',
  colorRules(':where(:root, [data-kr-theme="paper"])', paper),
  colorRules(':where([data-kr-theme="ink"])', ink),
].join('\n\n') + '\n';

if (process.argv.includes('--check')) {
  if (readFileSync(target, 'utf8') !== css) {
    console.error('Цвета изменились. Выполните npm run tokens.');
    process.exitCode = 1;
  }
} else {
  writeFileSync(target, css);
}
