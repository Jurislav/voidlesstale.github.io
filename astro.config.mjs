import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.voidlesstale.com',
  trailingSlash: 'always',
  redirects: {
    '/light-novel/prologue/1': '/light-novel/chapter-1/1/',
    '/light-novel/prologue/2': '/light-novel/chapter-1/2/',
    '/devlog/what-the-oak-remembers': '/light-novel/', '/devlog/lost-soul': '/light-novel/' },
  output: 'static'
});
