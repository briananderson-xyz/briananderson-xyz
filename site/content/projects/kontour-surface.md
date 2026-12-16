---
title: "Surface: When does a verified fact expire?"
date: 2026-04-24
updated: 2026-12-16
period: "2026 – Present"
summary: "Surface checks the evidence for individual claims and flags missing, disputed or stale support."
tags:
  [
    "AgenticAI",
    "DataProvenance",
    "DeveloperTooling",
    "Trust",
    "TypeScript",
    "Builder",
    "OpenSource"
  ]
keywords:
  [
    "kontour-surface",
    "trust-state",
    "claims",
    "evidence",
    "provenance",
    "freshness",
    "open-trust-format",
    "mcp"
  ]
outcome: "AI trust"
projectType: "Open-source tool"
showTableOfContents: true
links:
  - label: "GitHub Repository"
    url: "https://github.com/kontourai/surface"
    type: "github"
  - label: "Published Documentation"
    url: "https://kontourai.github.io/surface/"
    type: "docs"
  - label: "Kontour AI Suite"
    url: "/projects/kontour/"
    type: "case-study"
---

## Can I still count on pickup at five?

In the [Survey example](/projects/kontour-survey/), I kept the existing hours after
rejecting an unsupported update. A week later, suppose the provider removes the
original schedule. The old review still explains why I picked five o’clock.
I’d like someone to check those hours again before I rely on them.

The address hasn’t changed. A reviewer should be able to leave it alone.

Surface stores a claim alongside its sources and the rules for evaluating them. Given the
same bundle, another tool can recompute the status and see why a value needs attention.

## Rechecking an old decision

[Survey](/projects/kontour-survey/) can supply a record of what a person accepted. If that
evidence ages past a policy’s cutoff, Surface flags it as stale. The original review stays
available, including the reason someone accepted the value at the time.
