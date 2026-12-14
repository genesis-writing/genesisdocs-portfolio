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

## Why I built Crowrite

When it came time to build my final project for CS50x, I struggled to come up with an idea. I eventually turned to my day-to-day work as a technical writer for inspiration.

I wanted to build something that would allow me to extract headings from a webpage and get a quick overview of its information architecture. I also wanted more practice working with APIs.

Throw in my love for birds, an interest in words, and the fact that I regularly read the Write the Docs newsletter, and you get Crowrite!

The name combines my love for birds and writing, and I think it sounds neat. 😎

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

In a nutshell, here's how I built Crowrite:

- **Flask:** The Python web framework I used to build the application.
- **Jinja and Bootstrap:** Used to create page templates and build the user interface.
- **SQLite:** Used to store usernames and hashed passwords.
- **APIs:** Used to retrieve word definitions and random bird pictures.
- **Beautiful Soup:** Used to parse HTML and extract webpage headings, as well as parse XML from an Atom feed to retrieve newsletter information.

## Development challenges

Finding suitable APIs and figuring out how to register for and use them took some trial and error.

I remember the dictionary API being particularly tricky. The response contained a lot more information than I needed, so making a successful API call was only part of the challenge. I still had to figure out how to navigate the response, extract the relevant data, and display it in my application.

I built the application myself and turned to CS50's Duck debugger and ChatGPT when I got stuck.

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

Crowrite hasn't been maintained since I submitted it in July 2024. I've kept it in my portfolio as a record of what I was able to build at that point in my programming journey.

For more about my experience taking the course, check out [Completing CS50](/writing/completing-cs50/).
