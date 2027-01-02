// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import callouts from './src/plugins/callouts.mjs';
import copyCode from './src/plugins/copy-code.mjs';

export default defineConfig({
  site: 'https://portfolio.genesisdocs.workers.dev',
  trailingSlash: 'always',
  // Astro generates per-page hashes for inline scripts and styles.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "base-uri 'self'",
        "object-src 'none'",
        "form-action 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self' https://cloudflareinsights.com",
        "frame-src https://www.youtube-nocookie.com",
      ],
      styleDirective: {
        // Syntax highlighting and authored media use inline style attributes.
        resources: ["'self'", { resource: "'unsafe-inline'", kind: "attribute" }],
      },
      scriptDirective: {
        resources: ["'self'", "https://static.cloudflareinsights.com"],
      },
    },
  },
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
