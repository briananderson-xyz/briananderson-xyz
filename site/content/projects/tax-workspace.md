---
title: "Tax Workspace: Verify Every Number"
date: 2026-06-30
updated: 2026-12-15
projectDate: 2026-04-20
period: "2026 – Present"
summary: "A local TypeScript tool for reconciling my federal and Colorado tax paperwork. It flags conflicting amounts and shows which calculations depend on them."
tags: ["TypeScript", "MCP", "DataProvenance", "AgenticAI", "Builder", "SideProject"]
keywords:
  [
    "tax-workspace",
    "taxes",
    "provenance",
    "verification",
    "local-first",
    "deterministic-parsing",
    "mcp",
    "irs",
    "colorado"
  ]
skills: ["typescript", "model-context-protocol"]
variant: builder
outcome: "Auditable personal finance"
projectType: "Personal tool"
showTableOfContents: true
links:
  - label: "Read the original build story"
    url: "/blog/taxes-verify-every-number/"
    type: "article"
---

## One payment, two reports

A composite 1099 can overlap another brokerage statement. Adding everything the parser
finds could count the same income twice. I built a workspace to compare those records
before using them in an estimate.

## How a number reaches the estimate

1. A deterministic parser extracts the amount and records its source.
2. The workspace ranks overlapping candidates by source and confidence. I can inspect
   the alternatives, including ones that were superseded.
3. Only an unambiguous result can pass automatically. I review competing values and
   medium-confidence matches before the calculation can use them.

A calculation links back to its inputs. When a corrected document arrives, the workspace
can flag the affected calculations. I also keep citations and a change history for the
IRS and Colorado rules I use.

## Local use

This is a personal tool that runs on my computer. Its MCP tools let an agent help
organize the work. They enforce the same review requirements as the rest of the app.

I wrote about [what happens when a corrected W-2 arrives](/blog/taxes-verify-every-number/).
