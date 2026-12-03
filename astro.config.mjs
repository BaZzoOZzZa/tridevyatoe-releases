import { defineConfig } from 'astro/config';

// Сайт на GitHub Pages: https://bazzoozzza.github.io/tridevyatoe-releases/
export default defineConfig({
  site: 'https://bazzoozzza.github.io',
  base: '/tridevyatoe-releases/',
  trailingSlash: 'always',
  i18n: { defaultLocale: 'ru', locales: ['ru', 'en'], routing: { prefixDefaultLocale: false } },
});
