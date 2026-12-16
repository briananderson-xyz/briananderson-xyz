---
title: "When Boo became evidence for Java"
date: 2026-07-09
updated: 2026-12-16
projectDate: 2026-07-09
summary: "My Rust scheduler showed up as Java experience because the first three letters of “Boot” spell “Boo.” I wrote the matching rule."
tags: ["DataProvenance", "TypeScript", "Testing", "AgenticAI", "Builder"]
keywords:
  [
    "evidence-graph",
    "content-index",
    "canonical-ids",
    "aliases",
    "negative-tests",
    "substring-matching"
  ]
skills: ["typescript"]
showTableOfContents: true
links:
  - label: "Boo case study"
    url: "/projects/boo-agent-scheduler/"
    type: "case-study"
  - label: "Portfolio source"
    url: "https://github.com/briananderson-xyz/briananderson-xyz"
    type: "github"
---

[Boo](/projects/boo-agent-scheduler/) is a scheduler I wrote in Rust. For a while,
my portfolio listed it as evidence that I knew Java.

The project had a keyword, `boo`. My résumé had a skill, `Java (Spring Boot)`.
I’d lowercased both strings and accepted a match if either contained the other.
There’s a perfectly good `boo` right at the beginning of `boot`.

No model hallucinated that relationship. I wrote it into the retrieval layer.

## How I caught it

I found the connection while reviewing the content index. I’d expected the matcher
to save me from having to type the same technology name exactly the same way in
every article. I hadn’t considered what would happen when I added a three-letter
project name.

The index now gives every skill a stable ID. A project can name the skills it
demonstrates. For older articles, an exact alias like MCP can connect a tag to
Model Context Protocol. An unknown explicit ID stops the build.

## The next case I missed

In December I tried [a few lookups through MCP](/blog/portfolio-as-an-mcp-server/).
I’d still combined Java and Spring Boot under one skill. My Android game used
Java. The backend was Rails. An exact match on Java was enough to put the game
under Spring Boot.

I split those skills and added a check for the ordering system where I used both.
I also kept the two checks that say which answers have to stay out.

- A search for Spring Boot must exclude Fill In My Blank.
- A search for Java must exclude Boo.
