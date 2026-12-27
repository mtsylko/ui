import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const src = fileURLToPath(new URL('src', import.meta.url));

// The test app on the sources, so a change shows without a build
export default defineConfig({
  root: 'test/consumer',
  plugins: [react(), tailwindcss()],
  server: { port: Number(process.env.PORT ?? 5190) },
  resolve: {
    alias: [
      { find: '@mtsylko/ui/globals.css', replacement: `${src}/styles/globals.css` },
      { find: /^@mtsylko\/ui\/(components|hooks|lib)\/(.+)$/, replacement: `${src}/$1/$2` },
      { find: /^@mtsylko\/ui\/([a-z-]+)$/, replacement: `${src}/$1/index.ts` }
    ]
  }
});
