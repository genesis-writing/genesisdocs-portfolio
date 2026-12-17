---
title: Crowrite
description: "A Flask web application I built as my final project for Harvard's CS50x: Introduction to Computer Science course in July 2024."
projectType: Independent software development project
technologies:
- Python
- Flask
- Jinja
- Bootstrap
- SQLite
- Beautiful Soup
- APIs
---

## Why I built it

When it came time to decide what to build for my final project, I had a hard time settling on an idea. I ended up combining a few things I was interested in with some of the things I wanted to practise as a new programmer.

As a technical writer, I thought it would be neat to build something that could extract headings from a webpage so I could get a better look at its information structure. I also wanted more experience working with APIs.

Somewhere along the way, I added a dictionary, a Write the Docs newsletter feed, and random pictures of birds. Because why not?

And that's how Crowrite came to be. I also thought the name sounded pretty neat. 😎

## What I built

Crowrite brings together a handful of features that I thought would be useful (or just fun to have).

| Feature | Description |
|---|---|
| Page outline | Submit a webpage URL to extract its headings and get an overview of its content structure. |
| Dictionary | Look up definitions for user-submitted words. |
| Newsletter | View newsletter titles, publication timestamps, and links from an Atom feed. |
| Random bird pictures | View a random bird picture on the home page after logging in. Because why not? |
| User authentication | Register and log in to the application. |

## How I built it

<a class="media-link" href="/images/diagrams/crowrite-architecture.svg">
  <img src="/images/diagrams/crowrite-architecture.svg" alt="High-level Crowrite architecture: browser, Jinja and Bootstrap presentation, Python and Flask application logic, and SQLite, Beautiful Soup, and external APIs." width="450" height="400" loading="lazy" decoding="async">
  <span>View full-size diagram</span>
</a>

In a nutshell, here's how I built Crowrite:

- **Flask:** The Python web framework I used to build the application.
- **Jinja and Bootstrap:** Used to create page templates and build the user interface.
- **SQLite:** Used to store usernames and hashed passwords.
- **APIs:** Used to retrieve word definitions and random bird pictures.
- **Beautiful Soup:** Used to parse HTML and extract webpage headings, as well as parse XML from an Atom feed to retrieve newsletter information.

## Development challenges

Finding suitable APIs and figuring out how to register for and use them took some trial and error.

I remember the dictionary API being particularly tricky. The response contained a lot more information than I needed, so making a successful API call was only part of the challenge. I still had to figure out how to navigate the response, extract the relevant data, and display it in my application.

I built the application myself and used CS50's Duck debugger and ChatGPT to help troubleshoot issues during my final project.

## Demo

Check out my original demo to see the application in action!

<div style="aspect-ratio: 16 / 9;">
  <iframe
    src="https://www.youtube-nocookie.com/embed/wfyjqnPiO9M"
    title="Crowrite final project demonstration"
    style="width: 100%; height: 100%; border: 0;"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allowfullscreen
  ></iframe>
</div>

[Watch the demo on YouTube](https://www.youtube.com/watch?v=wfyjqnPiO9M).

## Completing CS50x

Looking back, Crowrite was essentially a little tool I built for myself. It gave me the opportunity to experiment with APIs, databases, authentication, and different data formats while building something that reflected my own interests.

:::note
Crowrite hasn't been maintained since I submitted it in July 2024. I've kept it in my portfolio as a record of what I was able to build at that point in my programming journey.
:::

For more about my experience taking the course, check out [Completing CS50](/writing/completing-cs50/).
