// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import callouts from './src/plugins/callouts.mjs';
import copyCode from './src/plugins/copy-code.mjs';

export default defineConfig({
  site: 'https://portfolio.genesisdocs.workers.dev',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !/^\/404(?:\.html|\/)?$/.test(new URL(page).pathname),
    }),
  ],
  markdown: {
    processor: satteri({
      features: {
        directive: true,
      },
      mdastPlugins: [callouts, copyCode],
    }),
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
