---
title: "2024 Year in Review"
description: "A year of learning about AI, completing CS50, exploring API documentation, and experimenting with docs as code."
publishDate: 2025-02-22
category: "Learning & Experiments"
tags: [writing, learning, ai]
---

In 2024, I focused on levelling up my technical writing skills. Here are four highlights from my year.

## Made AI my superpower

One of my priorities was learning how to use AI to become a more efficient technical writer. So I took an AI course for technical writers, offered by [Technical Writer HQ](https://technicalwriterhq.com/ai-writer-certification/).

The course helped me learn how to write effective prompts and significantly cut down my proofreading time. Up until then, I had been experimenting with ChatGPT for a few months but didn't fully understand what I could do with it.

After completing the course, I started building custom GPTs and was mind-blown at how I essentially had my own technical editor by my side at all times. Taking the course had a snowball effect, leading me to explore even more ways AI could help me with technical writing.

## Completed CS50

Shortly after the AI course, I took on a massive challenge: CS50, Harvard's [Introduction to Computer Science](https://pll.harvard.edu/course/cs50-introduction-computer-science). I wanted to deepen my technical knowledge so I could better understand software engineers and ask the right questions when writing documentation.

I won't go into much detail here since I already wrote a [blog post](/writing/completing-cs50/) about my experience, but I will say that completing the course is one of the proudest achievements of my life. It was so hard, but I did it anyway.

## Learned how to document APIs

Another priority for 2024 was learning how to write API documentation. Ever since I learned what an API was, I've been fascinated by how a simple request can return useful data for applications.

In the technical writing community, one resource is recommended time and time again for learning API documentation: [Tom Johnson's course](https://idratherbewriting.com/learnapidoc/).

Tom structured the course neatly, starting with foundational API knowledge before having you step into the role of a developer. This hands-on approach was fun because I got to experiment with API calls using curl and Postman.

The course also introduced me to the OpenAPI Specification and interactive documentation tools. A great side effect was deepening my understanding of docs as code. While I had heard of the concept before, I didn't truly grasp its significance until then.

One of the course activities challenges you to contribute documentation to an open-source API project. Finding the right project was tough because some seemed intimidating, while many already had technical writers assigned.

Eventually, I found a small project with a couple of endpoints for fetching publicly available data about The Ohio State University. What excited me most was that the project involved moving from the standard Swagger UI to Docusaurus for a more user-friendly and customizable documentation experience. Since one of my portfolio sites also used Docusaurus, I was eager to explore new plugins and see what I could build.

I ended up [forking](https://github.com/genesis-writing/dev-api) the repo and creating a site with future versioning in mind as the endpoints evolved. Although the repository was eventually archived by the owner, I'm proud of what I accomplished. You can check out my [pull request](https://github.com/devosu/dev-api/pull/4) if you're curious.

Also, huge thanks to Tom for this invaluable course!

## Embraced docs as code and static site generators

Before taking Tom's API documentation course, I had never worked with static site generators. Learning about them was a game-changer. The idea that I could write lightweight Markdown files and render them beautifully on a static site blew my mind.

At the time, I was also considering migrating my portfolio off WordPress (the editor was cumbersome). That's when it clicked. Why not use a static site generator and fully embrace a docs-as-code workflow? With Git for version control, I could manage my content more efficiently and get comfortable using the terminal.

I experimented with both Docusaurus and MkDocs, two fantastic open-source site generators. Getting a site running in under five minutes was shockingly easy. Long story short, I ended up with two sites, just [for fun](/writing/my-docs-as-code-journey/).

My docs-as-code workflow at the time of writing was basic, but perfect for my needs:

1. Draft Markdown docs in VS Code.
2. Commit and push changes to a GitHub repo.
3. Auto-deploy to production with Netlify.

Along the way, I picked up other nuggets of learning. [Mermaid diagrams](/writing/my-docs-as-code-journey/) are created from words? WOW. YAML indentation issues? One wrong space, and suddenly, a broken deployment sends me down a troubleshooting rabbit hole.

## Building on 2024 in 2025

I can't wait to build on everything I learned last year, diving deeper into new AI applications for technical writing and API docs. Here's to another year of growth ⭐️.
