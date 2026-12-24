import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://asad.nterco.id',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
