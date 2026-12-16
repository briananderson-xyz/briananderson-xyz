---
title: "Flow: Resuming a change after the session ends"
date: 2026-05-24
updated: 2026-12-16
period: "2026 – Present"
summary: "Flow keeps the plan, check results and next step on disk so another session can pick up a change."
tags:
  [
    "AgenticAI",
    "WorkflowAutomation",
    "DeveloperTooling",
    "Governance",
    "TypeScript",
    "Builder",
    "Ops",
    "OpenSource"
  ]
keywords:
  [
    "kontour-flow",
    "evidence-gates",
    "workflow-engine",
    "route-back",
    "agent-workflows",
    "process-transparency",
    "local-first"
  ]
outcome: "Process reliability"
projectType: "Open-source tool"
showTableOfContents: true
links:
  - label: "GitHub Repository"
    url: "https://github.com/kontourai/flow"
    type: "github"
  - label: "Published Documentation"
    url: "https://kontourai.github.io/flow/"
    type: "docs"
  - label: "Kontour AI Suite"
    url: "/projects/kontour/"
    type: "case-study"
---

## Picking up a half-finished change

Suppose an agent has finished a search filter and the session ends before it runs the browser
checks. I’d like the next session to start by opening the page and trying the filter. Asking
it to read a long conversation and guess where to resume wastes time and leaves room for error.

Flow records each step under `.kontourai/flow/runs/`. A plan can be accepted while verification
is still waiting for a result. The command `flow resume` reads those records and prints the next
action. The person or agent taking over can follow the links back to the original checks.

## Trying the handoff

With [Flow installed](https://github.com/kontourai/flow), try this in a scratch directory.

```sh
flow init --demo
flow resume demo
```

The demo stops at implementation. The plan has passed and the run is waiting for
evidence of the change. The second command reads the record without starting a job.
That makes it safe to ask where you left off before deciding who takes over.

## What happens when a check fails

A workflow can send work back to a specific step, stop for a decision or wait for missing
evidence. A retry keeps the earlier failure in the run history. That matters when someone
later asks how many times a fix went back and what finally changed.

Flow produces both a Markdown report and JSON. [Flow Agents](/projects/kontour-flow-agents/)
uses that state in coding tools. The repository’s CI still runs its own checks.
