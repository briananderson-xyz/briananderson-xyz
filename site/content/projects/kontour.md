---
title: "Kontour AI"
date: 2026-04-24
updated: 2026-12-15
period: "2026 – Present"
summary: "I started Kontour AI to build tools for reviewing work done with agents. Station brings code, conversations and checks together. Fieldwork takes on documents."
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

The first usually comes up in a pull request. The second can come up while planning summer
camp. They’ve led to rather different products.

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

## Where the pieces meet

I use [CampFit](/projects/campfit/) to compare Denver summer camps. A date on a camp page could
mean registration opens, a session starts or a deposit is due. I need the original sentence.
My [tax workspace](/projects/tax-workspace/) has a similar problem with numbers on forms.

[Directory](https://github.com/kontourai/directory) grew out of the scheduling side of this
problem. It can find dates that work for everyone in a group. CampFit still has to decide
whether a particular child qualifies for a session and whether the pickup time works.

The other tools cover different parts of the review process.

- **Which source supports this field?** [Survey](/projects/kontour-survey/) records the alternatives and the reviewer’s decision. [Surface](/projects/kontour-surface/) checks whether that support still holds.
- **What should run before a merge?** [Veritas](/projects/kontour-veritas/) finds the repository rules that apply to the change.
- **Where did the work stop?** [Flow](/projects/kontour-flow/) records progress and [Flow Agents](/projects/kontour-flow-agents/) brings the process into coding assistants.
- **What needs my attention?** [Console](/projects/kontour-console/) brings reports from several tools into one view.

The [public repositories](https://github.com/kontourai) include the implementation, examples
and instructions for running each tool on its own.
