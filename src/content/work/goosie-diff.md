---
title: Goosie Diff
description: An open-source developer tool I created with AI assistance to compare saved MCP tool inventories and explore documentation engineering.
projectType: Independent open-source software project
technologies:
- Python
- MCP
- FastAPI
- OpenAPI
- JSON Schema
- GitHub Actions
- PyPI
---

<img src="/images/goosie-diff/goosie-mascot.png" alt="Goosie, a pink inspector robot holding a magnifying glass and wearing a goose sticker." width="160" height="170" loading="lazy" decoding="async">

*Small tool. Sharp eye.*

[GitHub](https://github.com/genesis-writing/goosie-diff) · [PyPI](https://pypi.org/project/goosie-diff/) · [Latest release](https://github.com/genesis-writing/goosie-diff/releases/latest) · [REST API documentation](https://github.com/genesis-writing/goosie-diff/blob/main/docs/api.md)

## Why I created it

I'd been working with the Model Context Protocol (MCP) and was curious about how agents interact with tools through MCP.

I thought it would be neat to create something related to MCP while exploring documentation engineering and getting more hands-on experience with developer tooling.

That curiosity eventually led to Goosie Diff, a utility for detecting changes between saved MCP tool inventories. And yes, the name comes from my dog's nickname, Goose.

I defined the project requirements, directed its development, made technical and creative decisions, and performed hands-on verification. I used ChatGPT (GPT-6.2) to generate the implementation, automated tests, release workflows, initial technical documentation, and artwork.

## How it works

Goosie Diff compares two saved MCP tool inventories and reports changes to their declared interfaces.

| Change | Description |
|---|---|
| Added | A tool appears in the current inventory. |
| Removed | A tool no longer appears in the current inventory. |
| Modified | A retained tool has a different description or input schema. |

The utility provides a command-line interface (CLI) and an optional local REST API. Both use the same underlying comparison logic.

<a class="media-link" href="/images/diagrams/goosie-diff-architecture.svg">
  <img src="/images/diagrams/goosie-diff-architecture.svg" alt="Saved MCP tool inventories enter through the CLI or the optional local REST API. Both interfaces use shared validation, comparison, and reporting logic. The CLI produces text or JSON reports, and the API returns JSON." width="450" height="400" loading="lazy" decoding="async">
  <span>View full-size diagram</span>
</a>

Goosie Diff processes data locally without AI inference. It doesn't connect to MCP servers, invoke tools, or determine whether a change is breaking.

## Developer documentation

In 2024, I worked through [Tom Johnson's API documentation course](https://idratherbewriting.com/learnapidoc/), where I experimented with curl, Postman, and OpenAPI. I wrote about that experience in my [2024 Year in Review](/writing/2024-year-in-review/).

Goosie Diff gave me an opportunity to revisit those concepts while working on a project with its own API.

The project includes human-readable developer documentation and a machine-readable OpenAPI 3.1 contract.

| Documentation | Description |
|---|---|
| [REST API](https://github.com/genesis-writing/goosie-diff/blob/main/docs/api.md) | Installation, requests, responses, error codes, and examples. |
| [CLI reference](https://github.com/genesis-writing/goosie-diff/blob/main/docs/cli.md) | Command syntax, output formats, and exit codes. |
| [Snapshots and reports](https://github.com/genesis-writing/goosie-diff/blob/main/docs/snapshots-and-reports.md) | Supported data structures and comparison behaviour. |
| [Contributor guide](https://github.com/genesis-writing/goosie-diff/blob/main/CONTRIBUTING.md) | Development environment, testing, and verification. |

### REST API example

**`POST /compare`**

Compare two MCP tool snapshots and receive a structured JSON report.

The synthetic examples included with Goosie Diff produce the following response summary:

```json
{
  "added": 1,
  "removed": 1,
  "retained": 1,
  "modified": 1
}
```

The complete report contains four findings because the retained tool has changes to both its description and input schema.

An HTTP 200 response indicates that the comparison succeeded, regardless of whether Goosie Diff detected changes.

The API returns a structured error when a request doesn't contain the required snapshot properties.

**HTTP 400 Bad Request**

```json
{
  "error": {
    "code": "invalid_request",
    "message": "Provide previous and current snapshots."
  }
}
```

### OpenAPI contract

The API exposes its OpenAPI description through `GET /openapi.json`. The contract defines the comparison operation, request and response schemas, and documented operation errors.

AI drafted the technical documentation. I contributed through guided documentation work, reviewed the content, and worked through verification of the documented examples, error responses, and CLI and API consistency.

[View the OpenAPI 3.1 contract](/downloads/goosie-diff-openapi-0.1.1.json) · <a href="/downloads/goosie-diff-openapi-0.1.1.json" download>Download JSON</a>

:::note
The example and downloadable OpenAPI contract are preserved from Goosie Diff v0.1.1. For current documentation, see the project repository.
:::

## Testing with MCP

I wanted to see whether Goosie Diff could detect an actual interface change beyond our synthetic examples.

Using [MCP Inspector](https://github.com/modelcontextprotocol/inspector), I collected saved tool inventories from two releases of the Everything MCP reference server.

| Result | Self-comparison | Cross-release comparison |
|---|---:|---:|
| Added | 0 | 0 |
| Removed | 0 | 0 |
| Retained | 17 | 17 |
| Modified | 0 | 1 |

Although both releases contained the same 17 tools, Goosie Diff detected a change to the input schema of `get-resource-reference`.

The changes clarified two parameter descriptions without changing their types, defaults, or permitted values.

I found this particularly interesting from a documentation perspective. The number of tools hadn't changed, but some of the information available to their consumers had.

[Read the interoperability experiment](https://github.com/genesis-writing/goosie-diff/blob/v0.1.1/docs/interoperability-experiment.md).

## From development to release

Goosie Diff gave me my first opportunity to publish a Python package to PyPI and explore the verification involved in releasing software.

The release workflow included:

- 60 core and CLI tests.
- 27 HTTP integration tests.
- 8 OpenAPI contract tests.
- GitHub Actions release automation.
- Package verification across TestPyPI and PyPI.

The v0.1.1 release workflow passed all 95 automated tests against the designated release wheel. I also installed the published package in a fresh virtual environment to verify its installation and CLI availability.

[View the historical v0.1.1 release](https://github.com/genesis-writing/goosie-diff/releases/tag/v0.1.1). For the current release and installation instructions, see [GitHub Releases](https://github.com/genesis-writing/goosie-diff/releases/latest) and [PyPI](https://pypi.org/project/goosie-diff/).

## What I learned

Working through Goosie Diff helped me better understand the relationship between an API's implementation, documentation, and contract.

One of my favourite parts of being a technical writer has always been working with software engineers. I love learning from the people who build the products I document.

Going through the development and release process with a little project of my own gave me an even greater appreciation for their work. Even for a relatively small utility, there were so many things to consider, test, and verify before releasing it. It gave me another perspective on the work that goes into the software I document every day.

I relied heavily on AI for implementation, and I still have work to do when it comes to independently reading, writing, and troubleshooting code. This project helped me better understand where I want to focus my learning next.
