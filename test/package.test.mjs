import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const work = mkdtempSync(join(tmpdir(), 'ui-package-'));
const app = join(work, 'app');

const run = (command, args, cwd) =>
  execFileSync(command, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] });

const asset = (extension) => {
  const folder = join(app, 'dist/assets');
  const name = readdirSync(folder).find((file) => file.endsWith(extension));
  return readFileSync(join(folder, name), 'utf8');
};

let files;

before(() => {
  const [packed] = JSON.parse(run('npm', ['pack', '--json', '--silent', '--pack-destination', work], root));
  files = packed.files.map((file) => file.path);
  cpSync(join(root, 'test/consumer'), app, {
    recursive: true,
    filter: (source) => !/node_modules|dist/.test(source.slice(root.length))
  });
  run('npm', ['install', '--no-audit', '--no-fund', '--silent', join(work, packed.filename)], app);
});

after(() => rmSync(work, { recursive: true, force: true }));

test('every entry of the exports is in the package', () => {
  const { exports } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
  const targets = Object.values(exports).flatMap((target) =>
    typeof target === 'string' ? [target] : Object.values(target)
  );
  for (const target of targets) {
    const [start, end = ''] = target.replace('./', '').split('*');
    assert.ok(files.some((file) => file.startsWith(start) && file.endsWith(end)), target);
  }
});

test('an app type-checks against the package', () => {
  run('node', ['node_modules/typescript/bin/tsc'], app);
});

test('an app builds with the package, its theme and its fonts', () => {
  run('node', ['node_modules/vite/bin/vite.js', 'build', '--logLevel', 'warn'], app);
  const css = asset('.css');
  assert.match(css, /--warm-bg:/);
  assert.match(css, /Golos Text Variable/);
  assert.match(asset('.js'), /House plants/);
});

test('utilities only the package uses reach the CSS of an app', () => {
  const own = 'shadow-popover';
  assert.ok(readFileSync(join(root, 'src/modal/Modal.tsx'), 'utf8').includes(own));
  assert.ok(asset('.css').includes(`.${own}`));
});
