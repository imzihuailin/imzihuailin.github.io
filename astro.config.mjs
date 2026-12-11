import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://imzihuailin.github.io',
  devToolbar: { enabled: false },
  markdown: {
    shikiConfig: { theme: 'github-dark' },
  },
});
