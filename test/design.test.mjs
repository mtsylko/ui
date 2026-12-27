import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { createContext, runInContext } from 'node:vm';
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { renderToString } from 'react-dom/server';

import { GROUPS } from '../design/cards.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const page = (file) => readFileSync(join(root, 'design/dist/project', file), 'utf8');
const cards = GROUPS.flatMap((group) => group.cards);

let bundle;

before(() => {
  execFileSync('node', ['scripts/design/build.mjs'], { cwd: root, stdio: ['ignore', 'ignore', 'inherit'] });
  bundle = page('components/bundle.js');
});

const node = { appendChild: () => {}, dataset: {}, getAttribute: () => null };
const BROWSER = {
  React: { ...React, useSyncExternalStore: (subscribe, read) => React.useSyncExternalStore(subscribe, read, read) },
  document: {
    documentElement: node,
    createElement: () => node,
    createTextNode: () => node,
    getElementById: () => node,
    getElementsByTagName: () => [node]
  },
  getComputedStyle: () => ({ fontSize: '17px' }),
  HTMLElement: class {},
  localStorage: { getItem: () => null },
  navigator
};

/** Runs scripts of the page in a stand-in for a browser and gives back what they draw. */
function drawnBy(...scripts) {
  let drawn;
  const createRoot = () => ({ render: (element) => (drawn = element) });
  const window = { ...BROWSER, ReactDOM: { ...ReactDOM, createRoot } };
  const context = createContext({ ...window, window });
  for (const script of scripts) runInContext(script, context);
  return { drawn, UI: runInContext('UI', context) };
}

test('the design page has every component it lists', () => {
  const { components } = JSON.parse(/@ds-bundle: (.+) \*\//.exec(bundle)[1]);
  const { UI } = drawnBy(bundle);
  assert.ok(components.length > 0);
  for (const { name } of components) assert.ok(UI[name], name);
});

for (const { name } of cards.filter((card) => card.example !== false)) {
  test(`the ${name} example draws on the design page`, () => {
    const [, script] = /<script>([\s\S]+)<\/script>/.exec(page(`components/${name}/preview.html`));
    assert.doesNotThrow(() => renderToString(drawnBy(bundle, script).drawn));
  });
}

test('the design page names no value it cannot read', () => {
  const { color, type } = JSON.parse(page('tokens.json'));
  const names = new Set(color.tokens.map((token) => token.name));
  for (const { name, value } of color.tokens) {
    for (const colour of Object.values(value)) {
      const [, alias] = /^\{(.+)\}$/.exec(colour) ?? [];
      assert.ok(alias ? names.has(alias) : /^(#|rgba\()/.test(colour), `${name}: ${colour}`);
    }
  }
  for (const { file } of type.fonts) assert.ok(existsSync(join(root, 'design/dist/project', file)), file);
});

test('the design page has every token in its CSS', () => {
  const { color, spacing, radius, shadow, type } = JSON.parse(page('tokens.json'));
  const css = page('tokens.css');
  for (const { name } of [color, spacing, radius, shadow].flatMap((family) => family.tokens)) {
    assert.ok(css.includes(`--${name.replace('.', '\\.')}: `), name);
  }
  for (const { file } of type.fonts) assert.ok(css.includes(`url("${file}")`), file);
});

test('the design page says which version it shows', () => {
  const { version } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
  assert.ok(page('README.md').includes(`version ${version}`));
  assert.equal(JSON.parse(page('tokens.json')).meta.ref, `v${version}`);
});
