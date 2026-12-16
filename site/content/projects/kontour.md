---
title: "Kontour AI"
date: 2026-04-24
updated: 2026-12-16
period: "2026 – Present"
summary: "My solo open-source work on reviewing AI output, from the code behind a passing test in Station to the source of a pickup time in CampFit."
tags: ["AgenticAI", "DataProvenance", "DeveloperTooling", "Trust", "Builder", "OpenSource"]
keywords:
  [
    "kontour",
    "kontourai",
    "show-the-work",
    "trust",
    "provenance",
    "evals",
    "verification",
    "agent-tooling",
    "open-trust-format"
  ]
outcome: "AI trust"
projectType: "Developer platform"
showTableOfContents: true
links:
  - label: "kontourai.io"
    url: "https://kontourai.io"
    type: "website"
  - label: "GitHub (kontourai)"
    url: "https://github.com/kontourai"
    type: "github"
---

## Two questions behind Kontour

I started [Kontour AI](https://kontourai.io/) because I wanted better answers to two questions
I kept asking while working with AI. Which version of the code did the tests run against?
Where did that value come from?

I’m the sole developer behind Kontour. I work on it outside my job at AWS.
Two places to see what I’ve built are [CampFit](https://camp.fit/), where families
plan a summer, and [Station Nightly](https://station.kontourai.io/), where I review code.

## Can I count on pickup at five?

[CampFit](/projects/campfit/) started with my spreadsheet of Denver summer camps.
A provider might list hours for two age groups on the same page. Assigning the later
pickup to the wrong group could leave a parent two hours short.

I use Traverse to extract proposed values for each session. [Survey](/projects/kontour-survey/)
keeps the reviewer’s decision with the source passage. [Surface](/projects/kontour-surface/)
lets CampFit check whether the evidence for those hours still holds when a page changes.

[Directory](https://github.com/kontourai/directory) compares the time windows.
CampFit supplies the rules about ages and grades. The same scheduling code can
find a week that works for two families without knowing what a third grader is.

## Reviewing a code change

[Station](/projects/station/) is the place to start. Open a repository, give a coding agent a
task and come back to the diff. You can answer a question from a paired phone while the work
stays on your computer. Reviewers can see which checks ran and which commits a review covered.

The [Drops plugin](https://github.com/kontourai/drops) shows how to add a pane, an agent,
scheduled work and a tool server through Station’s public SDK. It’s a useful starting point
for someone who wants to extend the app.

## Reviewing a document

The [Fieldwork example](https://github.com/kontourai/fieldwork/tree/main/examples/vendor-obligations)
ships with a deliberately messy renewal brief. Its fee schedule says April 1. The signature page
says May 15. An extractor can copy a date perfectly and still leave the important question open.

[Fieldwork](https://github.com/kontourai/fieldwork) puts each proposal beside the relevant
passage. A reviewer can resolve the conflict or leave it open. When an amendment arrives, the
next round highlights changes and keeps the earlier review intact. You can try that example
offline without a model account.

In the [revised brief](https://github.com/kontourai/fieldwork/blob/main/examples/vendor-obligations/source-revised.txt),
the vendor confirms April 1. The notice period also changes from 45 days to 60.
If I checked only the date I was worried about, I’d leave a reminder on the calendar
15 days too late.

## Other pieces of the project

I’ve also built tools for the parts of a code review that span more than one session.
[Flow](/projects/kontour-flow/) keeps a record of unfinished work.
[Flow Agents](/projects/kontour-flow-agents/) makes it available to coding assistants.
[Veritas](/projects/kontour-veritas/) checks which rules apply to a diff, and
[Console](/projects/kontour-console/) collects reports from the tools.

The [public repositories](https://github.com/kontourai) include the implementation, examples
and instructions for running each tool on its own.
