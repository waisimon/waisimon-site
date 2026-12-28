import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://waisimon.com',
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'directory',
  },
});
