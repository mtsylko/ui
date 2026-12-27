import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';
import tailwindcss from '@tailwindcss/vite';

import * as icons from '../../design/bundle/icons.js';
import { GROUPS } from '../../design/cards.mjs';
import { SOURCE_ALIAS } from '../source-alias.mjs';
import { copyFonts, readTheme, tokensCss } from './theme.mjs';
import { componentTypes } from './types.mjs';

const root = fileURLToPath(new URL('../..', import.meta.url)).replace(/\/$/, '');
const design = join(root, 'design');
const out = join(design, 'dist/project');
const { version } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));

const cards = GROUPS.flatMap(({ group, cards }) => cards.map((card) => ({ group, ...card })));
const components = cards.filter((card) => !card.page).map((card) => card.name);

const write = (file, text) => {
  mkdirSync(dirname(join(out, file)), { recursive: true });
  writeFileSync(join(out, file), text);
};
/** Text inside a script must not close it or open a comment. */
const forScript = (code) => code.replaceAll('</script', '<\\/script').replaceAll('<!--', '\\x3C!--');

const VITE = {
  configFile: false,
  root: design,
  logLevel: 'warn',
  define: { 'process.env.NODE_ENV': '"production"' }
};

async function buildLibrary() {
  const bundled = (file) => join(design, 'bundle', file);
  const [{ output }] = await build({
    ...VITE,
    plugins: [tailwindcss()],
    resolve: {
      alias: [
        { find: /^react$/, replacement: bundled('react.cjs') },
        { find: /^react-dom(\/client)?$/, replacement: bundled('react-dom.cjs') },
        { find: /^react\/jsx(-dev)?-runtime$/, replacement: bundled('jsx-runtime.js') },
        ...SOURCE_ALIAS
      ]
    },
    build: {
      write: false,
      target: 'es2022',
      minify: true,
      lib: { entry: bundled('index.js'), formats: ['iife'], name: 'UI', cssFileName: 'bundle' },
      rolldownOptions: {
        // 'use client' means nothing in a browser script.
        onLog: (level, log, report) => log.code === 'MODULE_LEVEL_DIRECTIVE' || report(level, log)
      }
    }
  });
  const script = output.find((file) => file.type === 'chunk').code;
  const styles = output.find((file) => file.fileName.endsWith('.css')).source;
  const header = JSON.stringify({ format: 4, namespace: 'UI', components: components.map((name) => ({ name })) });
  write('components/bundle.js', `/* @ds-bundle: ${header} */\n${forScript(script)}`);
  write('components/bundle.css', styles);
}

/** Where an example's import is on the page. */
function globalFor(id) {
  if (id === 'react') return 'React';
  if (id === 'lucide-react') return 'UI.Icons';
  if (id.startsWith('@mtsylko/ui/') || ['sonner', '@tanstack/react-table'].includes(id)) return 'UI';
  throw new Error(`An example imports ${id}, which the page does not have`);
}

async function buildExample({ name, group, height, width, page, opens }) {
  const [{ output }] = await build({
    ...VITE,
    oxc: { jsx: { runtime: 'classic' } },
    build: {
      write: false,
      target: 'es2022',
      minify: false,
      lib: { entry: join(design, 'components', `${name}.tsx`), formats: ['iife'], name: 'Card' },
      rolldownOptions: { external: (id) => !/^[./]/.test(id), output: { globals: globalFor } }
    }
  });
  const { code, moduleIds } = output[0];
  const missing = [...code.matchAll(/\blucide_react\.(\w+)/g)].map(([, icon]) => icon).filter((icon) => !icons[icon]);
  if (missing.length) throw new Error(`Add to design/bundle/icons.js, for the ${name} example: ${missing.join(', ')}`);
  const size = [`height=${height}`, width && `width=${width}`, page && 'page'].filter(Boolean).join(' ');
  write(
    `components/${name}/preview.html`,
    `<!-- @dsCard group="${group}" ${size} -->
<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${name}</title></head>
<body>
<div id="root"></div>
<script>
${opens ? KEEP_FOCUS : ''}${forScript(code)}ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(Card.Example));
</script>
</body>
</html>
`
  );
  return moduleIds.filter((id) => id.startsWith(join(design, 'components/shared/'))).sort();
}

const KEEP_FOCUS = `// The example opens by itself, so it must not take the reader's focus.
const focus = HTMLElement.prototype.focus;
HTMLElement.prototype.focus = function (options) { if (navigator.userActivation?.hasBeenActive) focus.call(this, options); };
`;

function writeGuide({ name, example }, shared) {
  const read = (file) => readFileSync(join(design, 'components', file), 'utf8').trim();
  const code = (file) => `\`\`\`tsx\n${read(file)}\n\`\`\`\n`;
  const parts = shared.map((id) => `\nIts \`./shared/${basename(id).replace(/\.tsx?$/, '')}\`:\n\n${code(`shared/${basename(id)}`)}`);
  const source = example === false ? '' : `\n## Example\n\n${code(`${name}.tsx`)}${parts.join('')}`;
  write(`components/${name}/README.md`, `${read(`${name}.md`)}\n${source}`);
}

/** The components the examples use, so each of them gets its props listed. */
const usedInExamples = () =>
  cards
    .filter((card) => card.example !== false)
    .flatMap(({ name }) => [
      ...readFileSync(join(design, 'components', `${name}.tsx`), 'utf8').matchAll(
        /import \{([^}]+)\} from '@mtsylko\/ui\/[^']+'/g
      )
    ])
    .flatMap(([, names]) => names.split(',').map((name) => name.trim()))
    .filter((name) => /^[A-Z][a-z]/.test(name));

rmSync(join(design, 'dist'), { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const theme = readTheme(root, version);
writeFileSync(join(design, 'dist/theme.css'), theme.css);
const tokens = theme.tokens(copyFonts(join(out, 'fonts')));
write('tokens.json', `${JSON.stringify(tokens, null, 1)}\n`);
write('tokens.css', tokensCss(tokens));
write('README.md', readFileSync(join(design, 'README.md'), 'utf8').replaceAll('{{version}}', version));
write('components/index.d.ts', componentTypes(root, [...new Set([...components, ...usedInExamples()])]));
mkdirSync(join(out, 'components/Cover'), { recursive: true });
cpSync(join(design, 'cover.html'), join(out, 'components/Cover/preview.html'));

await buildLibrary();
await Promise.all(
  cards.map(async (card) => writeGuide(card, card.example === false ? [] : await buildExample(card)))
);

console.log(`The design page for v${version}: ${cards.length} cards in ${out.slice(root.length + 1)}`);
