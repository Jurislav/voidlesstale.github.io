import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.voidlesstale.com',
  trailingSlash: 'always',
  redirects: { '/devlog/what-the-oak-remembers': '/devlog/lost-soul/' },
  output: 'static'
});
