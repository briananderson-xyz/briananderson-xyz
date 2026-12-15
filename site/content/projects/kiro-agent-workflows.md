---
title: "Kiro Agent Workflows & Eval Harnesses"
date: 2024-09-01
updated: 2026-12-15
period: "2024 – Present"
summary: "How I use Kiro for AWS documentation lookups, implementation and review, and how I test prompt changes with promptfoo."
tags: ["AgenticAI", "DeveloperProductivity", "Evals", "PromptEngineering", "Builder"]
keywords: ["kiro", "agent-workflows", "promptfoo", "evals", "developer-productivity"]
skills: ["kiro", "aws", "promptfoo"]
outcome: "Developer productivity"
projectType: "Developer platform"
showTableOfContents: true
links:
  - label: "Kiro"
    url: "https://kiro.dev/"
    type: "website"
---

## A documentation lookup and a code change need different instructions

When I ask about an AWS service, I want a reference I can check. When I ask for a code
change, I want to know how to verify it. A workflow that jumps straight from a question
to editing files would be a poor fit for the first request.

I split my Kiro workflows into steps for exploring an idea, looking up AWS documentation,
implementing a change and checking the result. I also connected Obsidian for notes I want
to keep after the session ends.

## Testing the instructions

I used promptfoo to test prompt changes before release and look for contradictory instructions.
For example, one instruction might say to implement the proposed solution, while another
says to wait for a decision. A question about possible approaches is a useful test of which
instruction wins.

## What I could measure

I estimated that the workflows saved me about four hours of administrative work per week.
That’s a personal estimate. I also recorded my usage ranking at the time.

Top 0.03% of global Kiro CLI usage, as of April 2026.

That self-reported ranking measures how often I used the tool. It tells me little about
the quality of any particular change.
