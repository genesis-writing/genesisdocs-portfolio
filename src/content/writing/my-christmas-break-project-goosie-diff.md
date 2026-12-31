---
title: "My Christmas Break Project: Goosie Diff"
description: "Reflections on building and releasing a small MCP utility, revisiting API documentation, and developing my technical skills through AI-assisted development."
publishDate: 2026-12-31
category: "Learning & Experiments"
tags: [learning, programming, ai, mcp, api-documentation]
---

After quite a few Christmas celebrations with family, I finally had some time to slow down. You know that awkward stretch between Christmas and New Year's Eve? I wanted to use some of it to make something cool.

As I mentioned in my [2025 Year in Review](/writing/2025-year-in-review/), adopting the Model Context Protocol (MCP) changed how I worked with AI. Instead of manually preparing and supplying documentation as context, I could give AI access to tools that retrieved relevant information. Since then, MCP has become part of my professional documentation workflows.

I'd become familiar with using MCP integrations, but I was curious about how agents actually interact with the tools available to them.

That curiosity eventually led to Goosie Diff, a little utility that compares two saved lists of MCP tools. It identifies which tools have been added or removed and whether their descriptions or input schemas have changed. An input schema defines what information a tool expects to receive, including which inputs are required.

I also got to experiment with [MCP Inspector](https://github.com/modelcontextprotocol/inspector), a developer tool for inspecting and testing MCP servers.

Naturally, I named the project after my dog, Goose. Her little pink robot counterpart even has a goose sticker!

## Hello again, API documentation!

In my [2024 Year in Review](/writing/2024-year-in-review/), I wrote about working through Tom Johnson's API documentation course. I had so much fun experimenting with curl, Postman, and OpenAPI.

As part of the course, I also contributed to a small open-source API project by creating a Docusaurus site with support for versioned documentation. Although my [pull request](https://github.com/devosu/dev-api/pull/4) wasn't merged, I learned a lot from the experience.

This time, I got to explore those concepts from a different perspective. We were creating a REST API for Goosie Diff using [FastAPI](https://fastapi.tiangolo.com/), a Python framework that can automatically generate an OpenAPI description from information defined in the application.

I thought that was pretty cool! The framework could describe much of our API without someone having to write the entire specification manually.

But there was a catch.

As part of a guided API documentation exercise, I worked on describing the endpoint, request, and response. While testing the API, we discovered that the generated OpenAPI schema didn't fully express every validation rule enforced by the application. For example, each tool within an inventory had to have a unique name.

If a developer or an AI agent relied solely on that schema, they could construct a request that appeared valid but would ultimately be rejected by the application.

That's when it clicked for me. Automatically generated documentation gives us a useful starting point, but someone still needs to investigate the API's behaviour, identify gaps in the documentation, and make sure consumers have the information they need.

I loved seeing a practical example of why technical documentation matters, even when we have frameworks that can generate much of it for us.

## What AI did (and what I did)

I collaborated with ChatGPT (GPT-6.2) throughout the project. I defined the scope and requirements, made technical and creative decisions, established acceptance criteria, and directed development. ChatGPT generated the implementation, automated tests, tooling, release workflows, initial documentation, and artwork.

I reviewed the documentation, ran tests locally, interpreted results, investigated issues with ChatGPT, and managed the release process.

I chose to delegate much of the implementation to AI so I could explore the broader software development lifecycle within the time I had. I wanted to understand what it takes to turn a Python script into something another person could install and use.

One of my favourite parts of this collaboration was being able to ask questions throughout the process. Why did we need separate environments? How could we be confident that the package we published was the same one we'd tested? What did a passing test actually tell us?

I wanted to understand why we were doing these things.

## An even greater appreciation for software engineers

One of the things I love most about my job is working with software engineers. I get to ask them questions and learn how the products I'm documenting actually work.

Going through the process of releasing even a small utility gave me a different perspective on their work. There was so much to consider beyond getting the code to run. Would it work in another environment? Did the documented examples produce the expected results? How could we make the release process repeatable?

As a technical writer, I'm accustomed to investigating product behaviour and validating documentation against it. It was interesting to apply that same mindset to a project at different stages of development.

Installing [Goosie Diff from the Python Package Index (PyPI)](https://pypi.org/project/goosie-diff/) was a particularly exciting milestone for me. It was my first time publishing a Python package!

## Building on what I know

In 2024, I completed [Harvard's CS50: Introduction to Computer Science](/writing/completing-cs50/), which remains one of my proudest accomplishments. It gave me a foundation in computer science and a different way of approaching problems.

When I reflected on the Goosie Diff project, I was pleasantly surprised by how much I could reason through. I understood why we wanted the command-line interface and API to share the same comparison logic, why a successful HTTP response didn't necessarily mean no changes were found, and why passing automated tests didn't guarantee we'd accounted for every possible scenario.

At the same time, the project reminded me how important regular practice is. I hadn't spent much time writing code since completing CS50, and I could see the difference between my conceptual understanding and my fluency with Python.

I'd love to build on that foundation by getting more comfortable reading code, writing small scripts, and investigating errors. When something goes wrong, I want to spend more time forming my own hypotheses and use AI to help me work through them.

I'm excited to see how these skills could complement my experience as a technical writer, especially as I continue exploring documentation engineering.

For now, I'm pretty happy with what became of my little Christmas break project. If you're curious about the technical side of things, you can explore the [Goosie Diff case study](/work/goosie-diff/), including the API documentation and the results of our MCP experiment.

Not a bad way to wrap up 2026!
