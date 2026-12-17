---
title: "My Docs-as-Code Journey"
description: "From migrating off WordPress to experimenting with static site generators, troubleshooting deployments, and creating Mermaid diagrams."
publishDate: 2024-10-01
category: "Documentation Engineering"
tags: [docs-as-code, static-site-generators, documentation]
---

In July 2024, I started experimenting with [Docusaurus](https://docusaurus.io/). My original plan was to use it to host my knowledge base portfolio pieces, but by the following day, I had decided to take the plunge and move my entire portfolio off WordPress. Yup, everything! I even got to perform my very first Netlify deployment to production.

## Wait, words can create diagrams?

A couple of days into experimenting with Docusaurus, I discovered a technology called [Mermaid](https://mermaid.js.org/intro/). It turns words into diagrams? How? My mind was blown!

As a technical writer, creating diagrams can be pretty time-consuming. At first, I thought Mermaid could only handle flowcharts, but it could also create Gantt charts and user journey maps. I couldn't wait to see how I could use it to speed up that process 🤯.

## MkDocs is also pretty cool

Within a few days, I discovered another static site generator called [MkDocs](https://www.mkdocs.org/), coupled it with the incredible [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/) framework and, bam, I had another version of my portfolio.

So much for choosing a static site generator.

Just like my Docusaurus site, I used Netlify to deploy my builds. I also liked that MkDocs supported [Jinja](https://jinja.palletsprojects.com/).

## Important lessons: YAML and Python

It didn't take long for me to learn how finicky YAML is when it comes to indentation. One wrong move and nothing works. It turns out I needed to change my indentation levels to get various plugins to work on my site.

I also learned that I needed to update my `requirements.txt` file to include new dependencies. This was the reason my Netlify builds had failed earlier that day. I'll remember this for next time!

If you're wondering what a `requirements.txt` file is, check out [this article](https://www.freecodecamp.org/news/python-requirementstxt-explained/) by Tantoluwa Heritage Alabi at freeCodeCamp.

Oh yeah, here's the command I hadn't run before my build to update my file (it records the packages in the active Python environment and overwrites the existing file):

```bash
pip3 freeze > requirements.txt
```

Almost a week into my journey, I was still unsure which generator I'd stick with, as I had much to learn about both. All I knew was that both Docusaurus and MkDocs were much better than WordPress 🤭 (for my portfolio, I mean—no disrespect to WordPress 😬).

## Experimenting with environment variables

Fast forward to September. The leaves were falling, the sun was setting earlier, and it was time to roast some pumpkin seeds. So naturally, I thought, hey, I should go back and experiment with Google Analytics.

When I originally added Google Analytics to my MkDocs site, I had put my property ID directly in my `mkdocs.yml` file. I wanted to try managing it through an environment variable instead.

Since I was deploying my site using Netlify, I learned about a pretty cool feature! Turns out, you can add environment variables directly in Netlify.

I added an environment variable called `GOOGLE_ANALYTICS_KEY` with my Google Analytics property ID as its value.

I then updated the analytics configuration in my `mkdocs.yml` file:

```yaml
analytics:
  provider: google
  property: !ENV GOOGLE_ANALYTICS_KEY
```

I committed my changes and pushed them.

Bada bing bada boom!

But wait, there's more! VS Code flagged `!ENV` in my YAML file. What did this mean? My tag worked correctly. I had even tested it out.

It turned out the issue was likely related to an extension or linter I was using. All I did to resolve it was add `!ENV` to the list of recognized tags in VS Code's YAML settings.

Ok, now I can say bada bing bada boom!

## My first Mermaid diagram

By October, almost three months after I first discovered Mermaid, I finally took a stab at creating my own diagram.

I based it on a swimlane diagram I had originally developed with draw.io for one of my standard operating procedure (SOP) samples. However, I learned that Mermaid didn't support swimlane diagrams at the time. In fact, there was an open [GitHub issue](https://github.com/mermaid-js/mermaid/issues/2028) with a growing list of requests for swimlane functionality.

Since swimlanes were crucial for showing the transfer of information between five departments in my case, I opted for a sequence diagram. I figured this would at least show the interactions between the different parties.

---

*Originally published as a series of blog posts between July and October 2024. Consolidated in December 2026. The examples reflect my portfolio setup in 2024.*
