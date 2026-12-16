---
title: I turned my portfolio into an MCP server
date: 2026-07-09
updated: 2026-12-16
projectDate: 2026-07-03
summary: "Two ways to ask my portfolio about Rust gave me different answers. I could reproduce the problem without calling a model."
tags: ["MCP", "AgenticAI", "SvelteKit", "DataProvenance", "Builder"]
keywords:
  [
    "portfolio-mcp",
    "machine-readable-identity",
    "llms-txt",
    "json-resume",
    "content-index",
    "agent-discovery"
  ]
showTableOfContents: true
links:
  - label: "Read the agent guide"
    url: "/llms.txt"
    type: "docs"
  - label: "Inspect the content index"
    url: "/content-index.json"
    type: "docs"
---

Ask my portfolio for Rust projects and you’ll find [Boo](/projects/boo-agent-scheduler/)
and [mqtt-recorder](/projects/mqtt-recorder/). When I asked the skills tool for Rust
in development, I got an empty list.

I’d given an AI assistant two ways to answer the same question. They disagreed
before a model got involved.

## Try the lookup

Copy the server address from the MCP section of the [agent guide](/llms.txt) into
an MCP client and choose Streamable HTTP. These are the arguments for two read-only
tool calls.

```text
search_projects  {"query":"Rust"}
search_skills    {"query":"Rust"}
```

The first searches titles, summaries, tags and keywords. Both projects had Rust tags.
The second starts from the skills in my résumé, where I’d left Rust out. It couldn’t
get as far as looking for a project.

## A second mistake in the same index

I’d also grouped Java and Spring Boot together. I wrote an Android game in Java,
with Ruby on Rails on the server. That game appeared as my only evidence for Spring
Boot. Meanwhile, the [ordering system](/projects/gfs-ordering-platform/) where I’d
used Spring Boot was missing.

I gave Java, Spring Boot and Rust separate entries. I also added checks for the
relationships I care about. The game belongs under Java. The ordering system belongs
under both Java and Spring Boot. Both Rust tools have to show up for Rust.

## Why I keep the two tools

Sometimes I want to browse anything that mentions a technology. Other times
I want a short list of work I can point to when someone asks where I’ve used it.
Keeping those requests separate gives me a way to spot an omission.

The MCP server shares the [content index](/content-index.json) with Chat and Fit Finder.
It also offers `get_resume`, `ask_brian` and `analyze_fit`. The last two can call Gemini.
The two lookups above run against the index alone.

If you’re building something similar, ask it about a technology you used on a side
project and left off your résumé. That’s where I’d start testing.
