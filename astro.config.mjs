import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://pawsitivehope.org',
  trailingSlash: 'never',
  build: { format: 'file' },
});
