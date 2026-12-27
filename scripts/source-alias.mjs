import { fileURLToPath } from 'node:url';

const src = fileURLToPath(new URL('../src', import.meta.url));

/** Points the package's own name at its sources, for Vite. */
export const SOURCE_ALIAS = [
  { find: '@mtsylko/ui/globals.css', replacement: `${src}/styles/globals.css` },
  { find: /^@mtsylko\/ui\/(components|hooks|lib)\/(.+)$/, replacement: `${src}/$1/$2` },
  { find: /^@mtsylko\/ui\/([a-z-]+)$/, replacement: `${src}/$1/index.ts` }
];
