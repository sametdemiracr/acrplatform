import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://acrplatform.com',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },
});
