---
title: "Veritas: Which checks does this change need?"
date: 2026-04-19
updated: 2026-12-16
period: "2026 – Present"
summary: "Veritas maps a diff to repository rules and shows which checks ran, which are missing and what needs another look."
tags:
  [
    "AgenticAI",
    "DeveloperTooling",
    "CodeGovernance",
    "SoftwareQuality",
    "TypeScript",
    "Builder",
    "Ops",
    "OpenSource"
  ]
keywords:
  [
    "kontour-veritas",
    "merge-readiness",
    "repo-standards",
    "code-governance",
    "ai-authored-code",
    "attestation",
    "surface"
  ]
outcome: "Software quality"
projectType: "Open-source tool"
showTableOfContents: true
links:
  - label: "GitHub Repository"
    url: "https://github.com/kontourai/veritas"
    type: "github"
  - label: "Published Documentation"
    url: "https://kontourai.github.io/veritas/"
    type: "docs"
  - label: "Kontour AI Suite"
    url: "/projects/kontour/"
    type: "case-study"
---

## What if a change removes its own test?

Suppose a pull request changes the deployment workflow and edits the rules to skip
the required deployment check. A green result under the new rules leaves a reviewer
with a question. Who agreed to drop that check?

## Start with a diff

Changing a paragraph and changing a deployment workflow deserve different reviews.
Veritas lets a team write down which rules apply to each part of a repository. Before an
edit, a coding assistant can ask which requirements it needs to meet.

After the edit, `veritas readiness` checks the change against those rules. The report shows
what ran, where the results came from and which checks still need attention. Teams can keep
the test commands and linters they already use.

## When the rules themselves change

A change to the rules could make its own review easier. Veritas supports protecting the
initial standards with a human attestation. [Flow](/projects/kontour-flow/) can then use the
readiness report as one input to a larger review.
