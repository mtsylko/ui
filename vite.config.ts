import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

import { SOURCE_ALIAS } from './scripts/source-alias.mjs';

// The test app on the sources, so a change shows without a build
export default defineConfig({
  root: 'test/consumer',
  plugins: [react(), tailwindcss()],
  server: { port: Number(process.env.PORT ?? 5190) },
  resolve: { alias: SOURCE_ALIAS }
});
