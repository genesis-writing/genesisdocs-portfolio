# Genesis Docs

[![Cloudflare Build](https://img.shields.io/github/check-runs/genesis-writing/genesisdocs-portfolio/main?nameFilter=Workers%20Builds%3A%20portfolio&label=Cloudflare%20Build&logo=cloudflare)](https://github.com/genesis-writing/genesisdocs-portfolio/commits/main/)
[![Astro](https://img.shields.io/badge/Astro-8038CA?logo=astro&logoColor=white)](https://astro.build/)
[![Website](https://img.shields.io/badge/Website-live%20site-blue)](https://portfolio.genesisdocs.workers.dev/)

My personal technical writing portfolio and blog, where I share my work, what I'm learning, and my experiments with technology.

**[Visit Genesis Docs](https://portfolio.genesisdocs.workers.dev/)**

## About the project

I'm a Senior Technical Writer with a growing interest in documentation engineering, knowledge systems, and AI-assisted workflows.

Genesis Docs came about when I decided to consolidate my two previous portfolios, built with Docusaurus and MkDocs. I wanted a single place to showcase my work and write about my experiences, with enough flexibility to explore some of the technologies I've become interested in.

This was my first time working with Astro. I took a collaborative approach to development with AI, working through everything from architectural decisions and implementation to testing and refining the site.

I also had a lot of fun putting together the site's visual identity, from the space-inspired colour palette to incorporating my favourite dinosaur. (See if you can find Lil Steggy! 🦕)

I wrote more about the project, my experience working with Astro and AI, and what I'd like to explore next in [Building Genesis Docs](https://portfolio.genesisdocs.workers.dev/writing/building-genesis-docs/).

## Tech stack

- **Astro**: Static site generation, file-based routing, and content collections
- **Markdown**: Articles, technical documentation, and content metadata
- **TypeScript**: Content schemas, configuration, and supporting functionality
- **CSS**: Custom responsive layouts, styling, and light, dark, and system themes
- **Node.js and pnpm**: Local development and dependency management
- **Git and GitHub**: Version control and pull request workflow
- **Cloudflare Workers Static Assets**: Static site hosting
- **Cloudflare Workers Builds**: Automated builds and deployments from GitHub
- **Wrangler**: Cloudflare configuration and local deployment testing

## Site features

- Markdown-based content collections for writing and work samples
- Semantic callouts and theme-aware syntax highlighting
- Automatically generated tables of contents and estimated article reading times
- Expandable screenshots and diagrams with native link fallbacks
- Theme-aware illustrations and screenshot pairs
- Responsive navigation and persistent theme preferences
- Self-hosted fonts
- Canonical URLs, sitemap generation, and social sharing metadata

## Project status

Genesis Docs is live and maintained as an ongoing personal project.

I'd like to use future projects and experiments to learn more about taxonomy, metadata, knowledge architecture, and how we can structure information for both people and AI agents.

## Security maintenance

- Install the locked dependency graph with `pnpm install --frozen-lockfile`.
- Run `pnpm audit` periodically and after dependency changes. Review build and development dependencies as well as site dependencies.
- Verify changes with `pnpm build` and `pnpm exec wrangler dev --local` before merging.
- Review GitHub Dependabot alerts and secret scanning independently of the local audit.

Astro generates resource restrictions and script/style hashes for the built HTML. Cloudflare applies additional response headers from `public/_headers`, including frame-embedding protection. When adding external resources or changing browser scripts, check the policy against the built site.

The narrow Miniflare `ws` override in `pnpm-workspace.yaml` is temporary. Remove it when the upstream dependency resolves a patched version, then regenerate the lockfile and rerun the audit.

## Copyright

© 2026 Genesis. All rights reserved.

The source code, original written content, and original assets in this repository are not licensed for reuse or redistribution. Third-party components remain subject to their respective licences.

See [Third-party notices](THIRD-PARTY-NOTICES.md) for applicable upstream licence notices.
