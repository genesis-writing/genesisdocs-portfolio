---
title: "My Technical Writing System, Eight Months Later"
description: "How I orchestrate AI agents, maintain reusable documentation workflows, and review their outputs for style and accuracy."
publishDate: 2026-10-12
category: "Documentation Engineering"
tags: [ai, claude-code, documentation-engineering, mcp]
---

Years ago, I launched my portfolio on WordPress with a set of knowledge base articles I wrote by hand to showcase my technical writing skills. Later, I [moved off WordPress](/writing/my-docs-as-code-journey/) and dove into [docs as code](/writing/2024-year-in-review/). These days, I haven't written a first draft of documentation at work in a long time. Instead, I build, maintain, and run the system that does.

In [My First Week with Claude Code](/writing/my-first-week-with-claude-code/), I said I'd build that system brick by brick.

## How the system fits together

Claude Code is the harness I use today, the infrastructure that connects the model to my files and other tools. The system is organized in a local repository:

- A `CLAUDE.md` file that tells each session how we work
- Agent skills and scripts for repeatable tasks
- Context files, including reference documentation in Markdown, writing guidelines, and audience personas
- Model Context Protocol (MCP) connections to the tools around it

Not every prompt became a skill. Some are still standalone prompts that skills invoke, with a lot of stitching between the pieces.

A session starts when I speak a prompt into speech-to-text, something like "let's work on XYZ," with the context already available. My mechanical keyboard has taken this personally.

Sometimes the work starts with an issue from an issue tracker, sometimes it's a project already underway, and for a large new project, I seed the session with more context. I've also automated the generation of release notes using issue information and audience-specific writing instructions.

The details belong to my employer, so I'm sharing the shape of the workflow and keeping the specifics out.

<a class="media-link" href="/images/diagrams/technical-writing-workflow.svg">
  <img src="/images/diagrams/technical-writing-workflow.svg" alt="Conceptual workflow: the technical writer directs AI-assisted drafting supported by reference context, reusable skills and scripts, and connected tools, then reviews style, duplication, and accuracy before SME handoff." width="450" height="474" loading="lazy" decoding="async">
  <span>View full-size diagram</span>
</a>

## Many arms, one writer

I keep several sessions open at once and guide each one like a junior technical writer. I give feedback in one window, jump to the next, and circle back when the first one finishes.

It reminds me of Doc Ock with his mechanical arms, or Kamaji in *Spirited Away*, with all those arms working on different jobs at once. Doc Ock needed an inhibitor chip to keep his arms in line. I have a style guide.

The system speeds up information gathering, drafting, editorial review, and handoff for subject matter expert (SME) review.

The payoff is a shorter time to SME handoff and the ability to keep up with frequent releases. With several sessions running at once, I can also work on multiple documentation projects in parallel.

The trade-off is focus, though a big project that has cooked enough lets me juggle more documents at once. I also pick the model for the job, using a more capable one for work that needs more context and careful planning and a lighter one for routine tasks.

## What I check every time

The first draft isn't ready for SME review. My review has three parts:

- **Style:** Proofreading agents check the draft against my style guide.
- **Duplication:** Nothing should say the same thing twice.
- **Accuracy:** Every factual claim must be supported by a source, usually a ticket or another source of truth. If I ask "where did you source that?" and there's no answer, the claim comes out.

The accuracy check is my guard against the ["documentation theatre"](https://passo.uno/letter-those-who-fired-tech-writers-ai/) Fabrizio Ferri-Benedetti warns about, which I wrote about in [The Soul of the Technical Writer](/writing/the-soul-of-the-technical-writer/).

## Where the human still shows up

Specs and product requirements only tell you so much. Once I have a build, I walk through the feature as a real user, following a testing checklist, narrating each action, and sharing UI screenshots.

When the LLM is missing context, it can fill the gap with something plausible that isn't always correct. My narration helps close those gaps.

Walking through a feature in an actual user's shoes gives me a perspective that's easy to miss. It sometimes turns up edge cases on paths nobody had thought to try, and I'm usually the one clicking the weird thing.

Then I mark up the first draft with a figurative red pen. Editing turned out to be a different skill than drafting, and I think that's where this role is heading.

## Improving the system

While I'm directing that small team, I'm also improving the tooling. When I spot a pattern or a mistake, I talk it through with the model: what went wrong, what did it learn, and how do we do better on the next run?

The fix goes where the weakness was found, whether that's an agent, `CLAUDE.md`, a skill, or a script.

Harnesses and models will keep changing, and the system will change with them. I'll be here with my red pen and my many arms 🐙
