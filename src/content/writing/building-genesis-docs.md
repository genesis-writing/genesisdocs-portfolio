---
title: "Building Genesis Docs"
description: "How a weekend portfolio consolidation project became an opportunity to explore Astro, collaborate with AI, and reflect on my evolving interests in technical communication."
publishDate: 2026-12-17
category: "Documentation Engineering"
tags: [docs-as-code, static-site-generators, ai, documentation-engineering, mcp]
---

In July 2024, I decided to move my technical writing portfolio off WordPress and use it as an opportunity to experiment with docs as code.

I'd been reading about the approach and wanted to get some hands-on experience with the tools involved. Around that time, I was also working through [Tom Johnson's API documentation course](https://idratherbewriting.com/learnapidoc/), where I learned about YAML by working with OpenAPI.

My first experiment was with Docusaurus, which led to the creation of [Gen Writes Docs](https://github.com/genesis-writing/gen-tech-writing-portfolio-and-blog).

The screenshots in this article show the opposite colour scheme to the one you're using. Switch the site theme to see the other versions.

<div class="theme-screenshot-pair">
<a class="media-link" data-screenshot-theme="light" href="/images/building-genesis-docs/genwritesdocs/homepage-light.png">
  <img src="/images/building-genesis-docs/genwritesdocs/homepage-light.png" alt="Gen Writes Docs homepage in light mode with a blue introductory banner and space-themed illustration." width="1962" height="1254" loading="lazy" decoding="async">
  <span>View full-size screenshot</span>
</a>
<a class="media-link" data-screenshot-theme="dark" href="/images/building-genesis-docs/genwritesdocs/homepage-dark.png">
  <img src="/images/building-genesis-docs/genwritesdocs/homepage-dark.png" alt="Gen Writes Docs homepage in dark mode with a pale lavender banner and dark navigation." width="2184" height="1412" loading="lazy" decoding="async">
  <span>View full-size screenshot</span>
</a>
</div>

A few days later, I started experimenting with MkDocs and the Material for MkDocs theme, which led to the creation of [Gen Writes](https://github.com/genesis-writing/gen-tech-writing-portfolio-and-blog-v2). That familiarity with YAML came in handy when I started configuring my site through `mkdocs.yml`. I was curious about what each framework offered, so I decided to maintain both and explore their different capabilities.

<div class="theme-screenshot-pair">
<a class="media-link" data-screenshot-theme="light" href="/images/building-genesis-docs/genwrites/homepage-light.png">
  <img src="/images/building-genesis-docs/genwrites/homepage-light.png" alt="Gen Writes homepage in light mode with Material for MkDocs navigation and a space-themed illustration." width="2180" height="1420" loading="lazy" decoding="async">
  <span>View full-size screenshot</span>
</a>
<a class="media-link" data-screenshot-theme="dark" href="/images/building-genesis-docs/genwrites/homepage-dark.png">
  <img src="/images/building-genesis-docs/genwrites/homepage-dark.png" alt="Gen Writes homepage in dark mode with a mint-green header and slate background." width="2174" height="1412" loading="lazy" decoding="async">
  <span>View full-size screenshot</span>
</a>
</div>

I wrote about some of my technical discoveries in [My Docs-as-Code Journey](/writing/my-docs-as-code-journey/), but what I remember most fondly is the excitement of building something locally and then making it available to anyone on the internet. I thought that was so cool!

## From two portfolios to one

Fast forward to December 2026. I had a bit of downtime over the weekend and thought it would be a good opportunity to finally consolidate my portfolios. Maintaining two websites no longer made much sense, especially with some of the other things I wanted to explore.

What started as a little weekend project turned into something a bit more involved.

As I explored my options, I was quite intrigued by Mintlify, particularly its machine-readable documentation and Model Context Protocol (MCP) capabilities.

I ultimately decided to go with Astro. I wanted more control over how I presented my work and structured my content, while keeping the flexibility to experiment with some of the technologies that interested me rather than relying on a managed documentation platform.

Astro's Markdown support and content collections appealed to me. I could have different layouts for my technical documentation, projects, and blog posts, with plenty of room to explore structured content and metadata.

For hosting, I initially considered Cloudflare Pages but ended up using Cloudflare Workers Static Assets. [Cloudflare recommends Workers for new projects](https://developers.cloudflare.com/workers/best-practices/#use-workers-static-assets-for-new-projects), as that's where its new features and optimizations are focused. I could serve Astro's static build without writing a Worker script and still have the option to introduce server-side functionality if I need it for future experiments. With Workers Builds, I also have a GitHub-connected deployment workflow. For now, Genesis Docs is a static site hosted on a free platform-provided subdomain.

Consolidating the portfolios also meant revisiting the content I'd accumulated over the years. Some of it still felt relevant, some needed a refresh, and other pieces had served their purpose. I didn't need to republish everything just because I'd written it.

That's how Genesis Docs came to be.

<div class="theme-screenshot-pair">
<a class="media-link" data-screenshot-theme="light" href="/images/building-genesis-docs/genesisdocs/homepage-light.png">
  <img src="/images/building-genesis-docs/genesisdocs/homepage-light.png" alt="Genesis Docs homepage in light mode with a cream background, planetary illustration, and selected work." width="2184" height="1420" loading="lazy" decoding="async">
  <span>View full-size screenshot</span>
</a>
<a class="media-link" data-screenshot-theme="dark" href="/images/building-genesis-docs/genesisdocs/homepage-dark.png">
  <img src="/images/building-genesis-docs/genesisdocs/homepage-dark.png" alt="Genesis Docs homepage in dark mode with a deep blue background and light blue accents." width="2186" height="1414" loading="lazy" decoding="async">
  <span>View full-size screenshot</span>
</a>
</div>

## My first time working with Astro

When I built my Docusaurus and MkDocs sites, I had a lot of flexibility through plugins, themes, and configuration. I especially enjoyed seeing how much I could customize MkDocs with the Material theme. I mostly relied on AI when I ran into issues.

With Astro, I started with a minimal foundation. I had to make decisions about features that I could previously add through an existing plugin or configuration option.

There was a lot I didn't know about Astro, which was part of its appeal. It gave me an opportunity to venture outside the documentation frameworks I'd become familiar with and learn more about how websites are put together.

This time, I worked alongside ChatGPT (GPT-6.2 Sol) throughout the project, from exploring frameworks and planning the migration to implementation and testing.

AI generated much of the code, but my input and judgement were important throughout the process. I established what I wanted to accomplish, evaluated the proposed approaches, and redirected the implementation when something didn't quite meet my expectations.

I ran commands locally, reviewed changes, and asked questions when I didn't understand something. Admittedly, some of the code went over my head. Maintaining this site gives me an opportunity to gradually build on what I've learned.

One thing I had to be mindful of was the scope of the project. We spent a fair amount of time planning the content architecture, including schemas and how I might model my content for future experiments. I find that stuff interesting, but I realized I was trying to tackle some of those problems before I'd even migrated my existing content!

I decided to focus on getting the portfolio up and running first. There'll be plenty of time to experiment with the content architecture later.

I also had a lot of fun with the design. I'd always enjoyed choosing colours and illustrations for my previous sites (I'm a fan of [unDraw](https://undraw.co/)), but this site feels a little more like me.

From the space-inspired colour palette to the little planetary emblem, I got to put more of my personality into the site.

And, of course, I had to find a way to incorporate my favourite dinosaur. Meet Lil Steggy, who makes a couple of appearances around the site. (See if you can find him! 🦕)

## Putting on my technical writer hat

One of the ways my scientific education has influenced my approach to technical writing is through testing. In a lab, you set up an experiment, work with variables, observe the outcome, and document your findings.

I applied a similar approach when testing Genesis Docs. For example, when I tested the original image enlargement feature, I found the interaction a little awkward. Clicking an image would take me away from the page I was reading, and getting back wasn't as intuitive as I'd hoped.

We changed the interaction to open the image in a dialog and tested things like keyboard navigation and focus restoration when the dialog closed. The original image link remained functional even without JavaScript.

<div class="theme-screenshot-pair">
<a class="media-link" data-screenshot-theme="light" href="/images/building-genesis-docs/genesisdocs/dialog-light.png">
  <img src="/images/building-genesis-docs/genesisdocs/dialog-light.png" alt="Light-mode screenshot dialog in the Kap Quick Start Guide, with a close button and a link to the original image." width="2178" height="1410" loading="lazy" decoding="async">
  <span>View full-size screenshot</span>
</a>
<a class="media-link" data-screenshot-theme="dark" href="/images/building-genesis-docs/genesisdocs/dialog-dark.png">
  <img src="/images/building-genesis-docs/genesisdocs/dialog-dark.png" alt="Dark-mode screenshot dialog in the Kap Quick Start Guide, with a visible focus outline around the close button." width="2182" height="1408" loading="lazy" decoding="async">
  <span>View full-size screenshot</span>
</a>
</div>

As technical writers, we're advocates for the people using the software. I enjoy exploring a product and asking questions about those experiences. Is what I'm seeing a bug? Is there something we could improve? Would documenting this behaviour actually address the problem?

It was fun to have my own website on which I could explore those questions.

## What do I want my portfolio to say about me?

Earlier this year, I wrote [The Soul of the Technical Writer](/writing/the-soul-of-the-technical-writer/), where I reflected on how my role was changing. More recently, I revisited [the documentation system I've been building](/writing/my-technical-writing-system-eight-months-later/).

So much of my work now involves directing AI, establishing standards, testing software, and reviewing the information AI produces. I still identify with technical communication, although I sometimes struggle with the word *writer* in my title.

Seeing a machine do something I'd spent years developing as a skill was a strange experience. And yes, I still have concerns about how organizations will value the role as AI-generated documentation becomes more commonplace. Documentation generated from source code can be useful, but the code alone doesn't necessarily tell us what users need to know or why they might struggle with a feature.

We're experiencing a fundamental shift in how we create, manage, and consume information. I'm particularly interested in what that means for the knowledge and skills I'll need to develop throughout the rest of my career.

Fabrizio Ferri Benedetti's article [Rethinking the tech writing portfolio in the AI age](https://passo.uno/tech-writing-portfolio-howto/) resonated with me. He encourages technical writers to explain the decisions behind their work and share the problems they enjoy solving instead of relying solely on finished writing samples.

I've been thinking about that in relation to my own portfolio. Genesis Docs gives me a place to share what I'm curious about, how I approach problems, and what I learn through my experiments.

## What's next?

Lately, I've been particularly interested in knowledge architecture. How can we connect different pieces of documentation, and how can that information serve other parts of an organization's operations?

There's also another audience to consider.

In September 2026, Cloudflare published [The Internet has a second audience](https://blog.cloudflare.com/agentic-web/). According to the article, daily requests from AI agents on Cloudflare's network grew by more than 1,700% over the preceding year. Cloudflare also reported that more than half of internet traffic was non-human, a category that includes automated traffic beyond AI agents.

Think about that from the perspective of a technical writer. Someone might never visit a documentation site themselves, but an agent could use its content to help them troubleshoot an issue or complete a task.

I'm interested in learning what makes information easier for agents to discover, interpret, and use. How can I structure my content differently? What role do taxonomy and metadata play? What guidelines should I consider when creating documentation for this additional audience, and how could I evaluate whether they help?

I've worked with MCP before, but I'd like to take that a step further by implementing my own MCP server. I'm curious about how I could make my public content available through MCP resources or tools and evaluate whether agents can retrieve the right information.

These are some of the experiments I'm looking forward to exploring on Genesis Docs.

It's a little bittersweet to be moving on from Gen Writes (`genwrites.com`) and Gen Writes Docs (`genwritesdocs.com`). Both sites gave me a place to experiment with technologies I was curious about and document what I learned along the way.

That's still what I want my portfolio to be. With everything that's happening in technical communication right now, I certainly won't be running out of things to experiment with anytime soon.