---
title: "Survey: Reviewing a field against its source"
date: 2026-05-31
updated: 2026-12-16
period: "2026 – Present"
summary: "A reviewer can compare a proposed change with the published value, inspect the source passage and preserve the decision."
tags:
  [
    "AgenticAI",
    "DataProvenance",
    "HumanInTheLoop",
    "DeveloperTooling",
    "TypeScript",
    "Builder",
    "OpenSource"
  ]
keywords:
  [
    "kontour-survey",
    "source-provenance",
    "extraction",
    "candidate-review",
    "review-workbench",
    "human-in-the-loop",
    "surface"
  ]
outcome: "Data provenance"
projectType: "Open-source tool"
showTableOfContents: true
links:
  - label: "GitHub Repository"
    url: "https://github.com/kontourai/survey"
    type: "github"
  - label: "Published Documentation"
    url: "https://kontourai.github.io/survey/"
    type: "docs"
  - label: "Kontour AI Suite"
    url: "/projects/kontour/"
    type: "case-study"
---

## Would you accept the longer hours?

Suppose a camp listing says 9 to 5. The proposed update says 8 to 6. I’d love the extra two hours.
Then I read the sentence that came with the change.

> Join the waitlist for this listing.

That tells me something about availability. I still have no reason to change the hours.
In this example I’d reject the suggestion and leave a note for the next reviewer.

Survey keeps the source, the extraction, the competing values and the review decision
together. Its review workbench can run locally or inside another application. A reviewer
can accept a change, reject it or keep a question open.

## Keeping the decision after a refresh

The server records the decision before applying it. That gives the application a way to
check whether the record has changed since the reviewer opened it and to reconstruct a
decision later. [Surface](/projects/kontour-surface/) can use the result to check whether a
published claim still has support.
