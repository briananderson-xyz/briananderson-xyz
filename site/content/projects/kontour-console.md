---
title: "Console: Finding the check that stopped a run"
date: 2026-05-31
updated: 2026-12-15
period: "2026 – Present"
summary: "A local inspector for following a blocked workflow back to its source, replaying events and finding the next action."
tags:
  [
    "AgenticAI",
    "Observability",
    "DeveloperTooling",
    "React",
    "TypeScript",
    "Builder",
    "Ops",
    "OpenSource"
  ]
keywords:
  [
    "kontour-console",
    "operating-plane",
    "local-first",
    "projections",
    "event-streams",
    "sse",
    "workflow-observability",
    "flow-bridge"
  ]
outcome: "Operational visibility"
projectType: "Developer platform"
showTableOfContents: true
links:
  - label: "GitHub Repository"
    url: "https://github.com/kontourai/console"
    type: "github"
  - label: "Published Site"
    url: "https://kontourai.github.io/console/"
    type: "website"
  - label: "Kontour AI Suite"
    url: "/projects/kontour/"
    type: "case-study"
---

## Where did the run stop?

A change can have a passing test suite and still be waiting for review. Reading the latest
event alone won’t tell you that. Console links the run to the steps and supporting records
reported by each tool. Open a waiting step to see what it needs.

## Following a result back to its owner

[Flow](/projects/kontour-flow/) decides whether the process can advance.
[Survey](/projects/kontour-survey/) records a reviewer’s decision on a value.
Console can put both in view without making a second copy of the rules that produced them.

The local inspector can replay recorded events from files. The server also supports an
opt-in hosted configuration for teams that need authentication and shared access.
