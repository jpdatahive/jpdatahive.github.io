import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://jpdatahive.github.io',
  output: 'static',
  build: {
    format: 'directory',
  },
});
