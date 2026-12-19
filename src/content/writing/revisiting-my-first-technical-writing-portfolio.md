---
title: "Revisiting My First Technical Writing Portfolio, Five Years Later"
description: "Five years after creating my first technical writing portfolio, I revisit my Kap documentation and reflect on how experience, systems thinking, and AI collaboration have changed the way I approach technical writing."
publishDate: 2026-12-19
category: "Documentation Engineering"
tags: [technical-writing, information-architecture, docs-as-code, ai]
---

In 2021, I was a training coordinator trying to break into technical writing. In hindsight, I'd already been doing technical writing for almost two years without realizing it was a profession I could pursue. I was creating internal knowledge base articles about our products, service offerings, standard operating procedures (SOPs), and everything in between. My goal was to empower my colleagues with the resources they needed to do their jobs.

As I started learning more about the discipline, I realized I needed a portfolio. The problem was I didn't have one. The documentation I'd created at work contained company-specific information intended for internal use, so I couldn't share it publicly.

Enter [Kap](https://github.com/wulkano/Kap), an open-source screen recorder for macOS that I was using at work. At the time, it didn't have user documentation, which gave me an opportunity to create my first technical writing sample while documenting a product I was already familiar with.

I was learning about technical writing as I was building my portfolio. I was also learning how to use GitHub, what open source was, and how to contribute to an open-source project. I remember feeling like a fish out of water when I [submitted my first pull request](https://github.com/wulkano/Kap/pull/1052) to the Kap repository. There was so much I didn't know!

Although the pull request wasn't ultimately merged, the documentation became part of the portfolio that helped me land my first technical writing job.

Fast-forward to December 2026. As part of rebuilding my portfolio, I decided to revisit my Kap documentation. Five years of professional experience later, I was curious to see how I'd approach the same product today.

## Hello again, Kap!

Looking through my original documentation, my first thought was, "Oh, young Gen, you did well!"

The documentation wasn't bad. It could use some editorial polish, and I was apparently very enthusiastic about screenshots in 2021. Some could've been cropped to focus on the relevant parts of the interface, while others didn't need to be there at all.

This time around, I wanted to build an independent knowledge base that extended my original work, with better information architecture, more comprehensive task coverage, and a structure that would make the documentation easier to maintain.

I also had something at my disposal that I didn't have in 2021: a large language model (LLM) to collaborate with.

## Every page is page one

Within the first few months of my first technical writing job, I read [*Every Page Is Page One*](https://xmlpress.net/publications/eppo/) by Mark Baker. I learned a lot from that book, and its principles continue to influence how I approach documentation today.

When designing a knowledge base, I don't know where a reader will enter it. They might be completely new to the product, an existing user exploring a feature they've never used, or a frazzled user trying to figure out why something isn't working.

The documentation needs to serve them at any of those stages.

For Kap, I wanted someone to be able to land directly on an article about recording permissions or plugins without having to read the quick-start guide first. Each article needed enough context to stand on its own, with links to other articles where additional information would be useful.

The resulting knowledge base consists of eight articles organized into four categories:

- Getting Started
- Recording and Exporting
- Customization
- Troubleshooting

The quick-start guide focuses on getting someone to their first successful recording and export. More detailed information about recording options, preferences, and plugins lives elsewhere. Someone who just wants to record their screen doesn't need to know everything Kap can do before getting started.

Another framework I borrow from in my writing is [Jobs to Be Done (JTBD)](https://www.christenseninstitute.org/theory/jobs-to-be-done/). I find it useful to think about why someone is interacting with a product in the first place.

Why does someone want to record their screen? Maybe they're demonstrating a workflow to a colleague, reporting a bug, or creating a tutorial. Depending on what they're trying to accomplish, they might need to record a specific window, capture microphone audio, or export their recording in a particular format.

The why is as important, if not more important, than the what or how.

Understanding what someone is trying to accomplish helps me determine what information they need, how to organize it, and what context to provide.

## Time to play with the product

One of my favourite parts of technical writing is getting to play with the product I'm documenting. I get to be curious, try things out, break things (sometimes unintentionally), and figure out what's happening.

It's also an opportunity to contribute to product development. When documenting a feature before it reaches end users, technical writers can catch potential bugs, identify confusing workflows, and suggest improvements. Sometimes the solution to a documentation problem is a change to the product itself.

For this project, I worked with ChatGPT (GPT-6.2) to explore Kap's source code, identify functionality, and prepare a product validation checklist. I worked through the testing in batches, using the repository and my original documentation as starting points.

A repository can tell you quite a bit about a product, but there are gaps that reading the code alone won't necessarily close. Testing helps me answer those questions, and sometimes it introduces questions I hadn't thought to ask.

While testing Kap's plugin functionality, for example, I encountered an error with the Hide Clock plugin when attempting to start a recording. Disabling the plugin resolved the issue in my testing environment. We subsequently reviewed the plugin's source code to better understand the error.

I also accidentally uninstalled a plugin when I intended to disable it. Oops.

That was a useful reminder to consider how clearly the documentation distinguishes between those two actions, particularly when someone is trying to troubleshoot an issue.

It's also important to distinguish between what I've personally tested, what I've confirmed through the interface, and what I've learned from reviewing the source code.

For example, I tested microphone capture, playback in Kap's editor, and audio retention in an exported H.264 MP4 recording. I could see options for alternative audio input devices in the interface, but I didn't test recording with those devices or audio retention across every export format.

I've included the product version, operating system, and validation date in the knowledge base to give readers context about my testing environment.

This approach isn't unique to my Kap project. It's something I do professionally, too. I use the information available to me, identify gaps in my understanding, and investigate those gaps before making editorial decisions.

## Do we really need that screenshot?

Apparently, younger Gen thought the answer was almost always yes.

During the modernization, we initially identified 22 potential screenshots. The final knowledge base uses 14 new screenshots, some of which are reused across articles.

For each screenshot, I considered whether it helped the reader locate a control, understand an unfamiliar interface, or recognize what they should expect to see. Sometimes a cropped screenshot of a particular control was more useful than one of the entire application. Other times, the written instructions were sufficient.

We left screenshots out of the recording permissions article entirely. The information could be communicated through text, and the screenshot required redactions that would've introduced unnecessary visual distractions.

ChatGPT also helped me evaluate screenshot usage, determine placement, and generate initial alt text that we could refine.

Beyond accessibility and readability, there's a maintenance consideration here. Every screenshot is another asset that may need updating when the product's interface changes. I want the screenshots I include to be worth that effort.

There's an interesting consideration for AI-assisted knowledge systems, too. If information essential to completing a task exists exclusively within a screenshot, how reliably can another system retrieve and communicate that information?

While some systems can interpret images, I want my procedures to remain understandable without their accompanying screenshots. That's something I already strive for when writing for humans.

## Building something I can maintain

Something I've grown increasingly interested in is the infrastructure that supports documentation.

With the new Kap knowledge base, I wanted to consider what would happen if I continued maintaining it as the product evolved. How easily could I add another article? What would I need to update if the navigation changed? Where could I avoid maintaining the same information in multiple places?

Since my portfolio is built with Astro, I created a dedicated [content collection](https://docs.astro.build/en/guides/content-collections/) for the Kap documentation. The articles are written in Markdown, with structured frontmatter containing information such as their titles and descriptions.

A shared navigation configuration determines how the articles are organized across the knowledge base overview, desktop sidebar, and mobile navigation. The articles use a reusable layout, and the product validation information is maintained centrally.

<a class="media-link" href="/images/revisiting-my-first-technical-writing-portfolio/kap-architecture-refined.svg">
  <img src="/images/revisiting-my-first-technical-writing-portfolio/kap-architecture-refined.svg" alt="Markdown articles and shared navigation and validation configuration feed Astro's content collection, static routes, and reusable layouts to generate the knowledge base overview and individual article pages." width="480" height="556" loading="lazy" decoding="async">
  <span>View full-size diagram</span>
</a>

*The modular architecture supporting the Kap knowledge base.*

If I want to add another article, I don't need to manually build a new page or update several separate navigation components.

Maintainability also influenced some smaller editorial decisions. When linking to Apple's documentation for macOS-related tasks, I opted to describe the information readers would find rather than reproduce the exact titles of Apple's knowledge base articles.

If Apple renames an article, I don't necessarily need to update my link text. It's a small consideration, but those considerations add up when you're maintaining a large body of documentation.

What excites me about building my own knowledge base is that I get to figure out how the whole thing works, where I can eliminate unnecessary maintenance, and how I can make it easier to build on what I've already created.

It's almost like building a little machine for my documentation.

## Technical writing in the AI era

The blank page has always been one of the scariest parts of writing for me.

One of the things I appreciated most about working with ChatGPT on this project was being able to offload some of that initial drafting. I could spend more time doing the fun stuff: playing with Kap, exploring its functionality, and figuring out how best to communicate what I'd learned.

In some respects, our working arrangement resembled delegating an initial assignment to a junior technical writer. ChatGPT helped me explore the repository, prepare first drafts, and organize testing activities. We then refined the documentation together as I supplied additional context, validation results, and editorial direction.

I still had decisions to make about terminology, article titles, information architecture, and how to communicate product behaviour accurately. Having a first draft gave me something concrete to work with.

I've also been reading about tools like [DeepWiki](https://deepwiki.com/), which use AI to help people understand and explore codebases. I'm curious about how these tools could complement the work we do as technical writers.

Rather than framing this as a competition between technical writers and LLMs, I'm more interested in how we can work together.

This article came together through a similar process. I reflected on my experience, discussed my observations and ideas with ChatGPT, and worked with it to develop and refine the draft.

## Agents are readers, too

I think technical writers will increasingly need to employ systems thinking. We're creating sources of knowledge that need to remain reliable and current as products evolve, and the ways in which that knowledge is consumed are changing.

Historically, I've thought primarily about the people who consume my documentation. Now, I'm also thinking about agents that might retrieve information from it to help someone accomplish a task.

What happens when an individual article is retrieved independently of the rest of the knowledge base? Does it contain enough context? Are its prerequisites clear? Can the information be understood without relying on the surrounding navigation or visual presentation?

Sound familiar?

I find it particularly interesting that principles I learned early in my career, including those from *Every Page Is Page One*, might also help us design documentation for AI-assisted knowledge systems.

We don't necessarily need to reinvent how we write documentation to accommodate this additional audience. There's a lot we can draw from the practices we've developed over the years.

And we can't forget our fellow humans in the process. Somewhere out there, there's still a frazzled user who just wants to know why their screen recording isn't working.

## Five years later

I think younger Gen would be pretty mind-blown by all of this.

The idea that I could get help overcoming the dreaded blank page, spend more time playing with a product, and build the infrastructure that supports an entire knowledge base would've been incredibly exciting to me in 2021.

I went from figuring out how to submit a pull request to building and maintaining my own documentation site.

And I became a senior technical writer! I think younger Gen would be pretty proud of that one.

Revisiting Kap reminded me of how much I've learned over the past five years, but also of how much there is still to learn. That's one of the things I love about this discipline.

If you're curious about what became of my original writing sample, you can explore the [modernized Kap knowledge base](/work/kap/docs/) here on Genesis Docs.

Who knows what it'll look like when I revisit it in another five years?
