import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.voidlesstale.com',
  trailingSlash: 'always',
  redirects: { '/devlog/what-the-oak-remembers': '/light-novel/', '/devlog/lost-soul': '/light-novel/' },
  output: 'static'
});
