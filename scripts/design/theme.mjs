import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

import { COLOURS, describeTokens, MIXED } from '../../design/tokens.mjs';

const require = createRequire(import.meta.url);
const SUBSETS = /-(latin|latin-ext|cyrillic|cyrillic-ext)-wght-normal\.woff2$/;

const withoutComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');

/** The body of the first top-level rule that opens with `head`. */
function bodyOf(css, head) {
  const start = css.indexOf(`\n${head} {`);
  if (start === -1) throw new Error(`globals.css has no "${head}" rule`);
  const open = css.indexOf('{', start);
  let depth = 0;
  for (let end = open; end < css.length; end += 1) {
    if (css[end] === '{') depth += 1;
    if (css[end] === '}' && (depth -= 1) === 0) return css.slice(open + 1, end);
  }
  throw new Error(`globals.css never closes "${head}"`);
}

const variables = (body) =>
  Object.fromEntries([...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]));

const swap = (text, from, to) => {
  if (!text.includes(from)) throw new Error(`globals.css no longer has: ${from.slice(0, 80)}`);
  return text.replace(from, () => to);
};

const round = (value) => Number(value.toFixed(4));

function calculate(expression) {
  const [, left, unit, operator, right] = /^([\d.]+)(rem|px|em)? ([*/]) ([\d.]+)$/.exec(expression) ?? [];
  if (left === undefined) throw new Error(`Cannot work out calc(${expression})`);
  return `${round(operator === '*' ? left * right : left / right)}${unit ?? ''}`;
}

function fade(hex, percent) {
  const [red, green, blue] = [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
  return `rgba(${red}, ${green}, ${blue}, ${percent / 100})`;
}

/** Reads the library's theme: its variables, the page's tokens and the CSS of the bundle. */
export function readTheme(root, version) {
  const source = readFileSync(join(root, 'src/styles/globals.css'), 'utf8');
  const css = withoutComments(source);
  const light = variables(bodyOf(css, ':root'));
  const dark = variables(bodyOf(css, '.dark'));
  const known = {
    ...variables(readFileSync(require.resolve('tailwindcss/theme.css'), 'utf8')),
    ...variables(bodyOf(css, '@theme inline')),
    ...light
  };

  const value = (name) => {
    let text = known[name];
    if (text === undefined) throw new Error(`The theme has no --${name}`);
    text = text.replace(/var\(--([\w-]+)\)/g, (_, inner) => value(inner));
    text = text.replace(/calc\(([^()]+)\)/g, (_, expression) => calculate(expression));
    return text.replace(/color-mix\(in srgb, (#\w{6}) (\d+)%, transparent\)/g, (_, hex, percent) => fade(hex, percent));
  };
  const number = (name) => Number(Number(value(name)).toFixed(2));

  const token = (text) => text?.replace(/^var\(--([\w-]+)\)$/, '{$1}');
  const isColour = (text) => /^(#|rgba?\(|var\(--|color-mix\()/.test(text);
  const undescribed = Object.keys(light).filter(
    (name) => isColour(light[name]) && !COLOURS[name] && !MIXED.includes(name)
  );
  if (undescribed.length) throw new Error(`Say in design/tokens.mjs what these colours are for: ${undescribed.join(', ')}`);

  const colours = Object.entries(COLOURS).map(([name, usage]) => {
    if (!light[name]) throw new Error(`design/tokens.mjs describes --${name}, which the theme does not have`);
    const themes = { light: token(light[name]) };
    if (dark[name] && dark[name] !== light[name]) themes.dark = token(dark[name]);
    return { name, value: themes, usage };
  });

  return {
    tokens: (fonts) => describeTokens({ value, number, colours, fonts, version }),
    css: bundleCss({ root, css, light, dark })
  };
}

/** The page writes the tokens to its own CSS; here they sit in a layer, so they lose to it and still work alone. */
function bundleCss({ root, css, light, dark }) {
  const held = [...Object.keys(COLOURS), 'radius', 'page-gutter'];
  const rest = (body) => body.replace(/--([\w-]+):[^;]+;/g, (line, name) => (held.includes(name) ? '' : line));
  const values = (from) => held.filter((name) => from[name]).map((name) => `--${name}: ${from[name]};`).join(' ');

  const lightBody = bodyOf(css, ':root');
  const darkBody = bodyOf(css, '.dark');
  const wide = /@media \(width >= theme\(--breakpoint-sm\)\) \{\s*:root \{ (--page-gutter: [^;]+;) \}\s*\}/.exec(css);
  if (!wide) throw new Error('globals.css no longer sets --page-gutter for wide screens');

  let own = swap(css, wide[0], '');
  own = swap(own, `:root {${lightBody}}`, `:root {${rest(lightBody)}}`);
  own = swap(own, `.dark {${darkBody}}`, `.dark, [data-theme="dark"] {${rest(darkBody)}}`);
  own = swap(own, `--sans:    ${light.sans};`, '--sans: var(--font-sans);');
  own = swap(own, `--mono:    ${light.mono};`, '--mono: var(--font-mono);');
  own = swap(own, '(&:is(.dark *))', '(&:is(.dark *, [data-theme="dark"], [data-theme="dark"] *))');
  own = swap(own, "@import 'tailwindcss';", "@import 'tailwindcss' source(none);");
  own = swap(own, "@source '..';", `@source "${root}/src";\n@source "${root}/design/components";`);
  own = own.replace(/@import '@fontsource[^;]+;\n/g, '');

  return `@layer token-values;
${own}
@layer token-values {
  :root { ${values(light)} }
  @media (width >= 40rem) { :root { ${wide[1]} } }
  .dark, [data-theme="dark"] { ${values(dark)} }
}
/* Tailwind points these at --sans and --mono, which read them here. */
@layer theme { :root { --font-sans: ${light.sans}; --font-mono: ${light.mono}; } }
@media (width < 40rem) { :root { --page-gutter: ${light['page-gutter']}; } }
${readFileSync(join(root, 'design/utilities.css'), 'utf8')}`;
}

/** The tokens as CSS, laid out as the page writes them; a read-only page never writes the file itself. */
export function tokensCss({ name, color, type, spacing, radius, shadow }) {
  const isAlias = (value) => value.startsWith('{');
  const declare = ({ name, value }) => `  --${name.replace('.', '\\.')}: ${value.replace(/^\{(.+)\}$/, 'var(--$1)')};`;
  const block = (selector, tokens) => `${selector} {\n${tokens.map(declare).join('\n')}\n}`;
  const [first, ...others] = color.themes.map((theme) => theme.id);
  const inTheme = (theme) =>
    color.tokens
      .filter(({ value }) => value[theme] ?? isAlias(value[first]))
      .map(({ name, value }) => ({ name, value: value[theme] ?? value[first] }));
  const families = Object.entries(type.families).map(([key, value]) => ({ name: `font-${key}`, value }));

  return `${[
    `/* ${name} \u2014 generated from tokens.json */`,
    block(`:root, [data-theme="${first}"]`, [...inTheme(first), ...shadow.tokens]),
    ...others.map((theme) => block(`[data-theme="${theme}"]`, inTheme(theme))),
    block(':root', [...spacing.tokens, ...radius.tokens, ...families]),
    ...type.fonts.map(
      (font) => `@font-face {
  font-family: "${font.family}";
  src: url("${font.file}") format("woff2");
  font-weight: ${font.weight};
  font-style: ${font.style};
  font-display: swap;
  unicode-range: ${font.unicodeRange};
}`
    )
  ].join('\n')}\n`;
}

/** Copies the font files the page serves and describes each one. */
export function copyFonts(target) {
  mkdirSync(target, { recursive: true });
  return ['golos-text', 'jetbrains-mono'].flatMap((font) => {
    const index = require.resolve(`@fontsource-variable/${font}/index.css`);
    return [...readFileSync(index, 'utf8').matchAll(/@font-face\s*\{([^}]+)\}/g)].flatMap(([, face]) => {
      const file = /files\/([\w-]+\.woff2)/.exec(face)[1];
      if (!SUBSETS.test(file)) return [];
      copyFileSync(join(dirname(index), 'files', file), join(target, file));
      const read = (property) => new RegExp(`${property}:\\s*([^;]+);`).exec(face)[1].trim();
      return {
        family: read('font-family').replaceAll("'", ''),
        file: `fonts/${file}`,
        weight: read('font-weight'),
        style: 'normal',
        unicodeRange: read('unicode-range')
      };
    });
  });
}
