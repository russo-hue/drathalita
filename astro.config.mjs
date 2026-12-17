import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  devToolbar: { enabled: false },
  trailingSlash: 'always',
  base: process.env.PUBLIC_BASE_PATH || '/',
  build: { inlineStylesheets: 'auto' },
});
