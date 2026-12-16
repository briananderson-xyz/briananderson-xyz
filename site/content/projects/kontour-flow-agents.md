---
title: "Flow Agents: Carrying a plan between coding tools"
date: 2026-06-08
updated: 2026-12-16
period: "2026 – Present"
summary: "A coding assistant can resume a task from saved acceptance criteria, review notes and test results, even when the next session uses a different tool."
tags:
  [
    "AgenticAI",
    "DeveloperProductivity",
    "WorkflowAutomation",
    "Evals",
    "Governance",
    "TypeScript",
    "Builder",
    "Ops",
    "OpenSource"
  ]
keywords:
  [
    "flow-agents",
    "coding-agents",
    "agent-hooks",
    "builder-kit",
    "evidence-gate",
    "claude-code",
    "codex",
    "kiro",
    "workflow-sidecar"
  ]
outcome: "Developer productivity"
projectType: "Developer platform"
showTableOfContents: true
links:
  - label: "GitHub Repository"
    url: "https://github.com/kontourai/flow-agents"
    type: "github"
  - label: "Published Documentation"
    url: "https://kontourai.github.io/flow-agents/"
    type: "docs"
  - label: "Kontour AI Suite"
    url: "/projects/kontour/"
    type: "case-study"
---

## A handoff worth keeping

If I hand a change from one coding assistant to another, the useful parts are usually small.
What did I ask for? Which files changed? Which check failed? Where should the next session start?

For the [search filter example](/projects/kontour-flow/), I’d want the next assistant
to see a handoff like this.

> The filter is implemented. Open the projects page, select Rust, reload and check
> that Rust is still selected. The browser check is still outstanding.

That’s enough to start testing. The next assistant can inspect the diff for details.

Flow Agents saves those answers under `.kontourai/flow-agents/`. The Builder kit covers
implementation and review. The Knowledge kit handles notes and curation. Each kit describes
the procedure, while [Flow](/projects/kontour-flow/) keeps track of where a run stands.

## Why the host matters

A reminder that tests are missing is useful. Stopping an agent from changing a lint rule
requires the host to give the integration a chance to intervene before the edit. Different
hosts expose different hooks. The [runtime guide](https://github.com/kontourai/flow-agents/blob/main/docs/getting-started.md)
spells out what each one can do.

I keep required checks in the repository. A local hook can help an agent catch a problem
earlier, and CI checks the commit a reviewer will actually merge.
