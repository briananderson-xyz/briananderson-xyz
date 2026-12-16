---
title: "Station by Kontour AI"
date: 2026-12-15
updated: 2026-12-16
period: "2026 – Present"
summary: "An open-source workspace for coding agents. Start a task on your computer, answer questions from a paired phone and review the diff alongside the checks that ran."
tags: ["DeveloperTooling", "AgenticAI", "TypeScript", "Builder", "Ops", "OpenSource"]
keywords: ["station", "kontour", "coding-agents", "task-review", "plugins", "paired-devices"]
skills: ["typescript", "claude-code", "codex", "model-context-protocol", "multi-agent-orchestration"]
outcome: "Developer productivity"
projectType: "Developer platform"
featuredImage: "/projects/station/trail-notes.webp"
featuredImageAlt: "Station’s diff view showing a change from net elevation to the sum of uphill climbs"
featuredImageCaption: "Trail Notes, the sample project on Kontour’s site. This change was made by hand in Station Nightly on December 12, 2026."
visualArchive:
  images:
    - path: "/projects/station/route.webp"
      alt: "Summit Loop elevation profile in Station with climbs of 120 and 40 meters"
      caption: "The route starts and ends at 810 meters. The two climbs add up to 160."
    - path: "/projects/station/tests.webp"
      alt: "Three test cases for the loop, a descent and a flat trail"
      caption: "These are the test definitions. The loop should return 160, the other trails zero."
    - path: "/projects/station/plan.webp"
      alt: "The task’s acceptance criteria in a narrow browser window"
      caption: "The same task plan in a phone-sized browser."
links:
  - label: "Station Nightly"
    url: "https://station.kontourai.io/"
    type: "website"
  - label: "Source and setup"
    url: "https://github.com/kontourai/station"
    type: "github"
  - label: "Documentation"
    url: "https://kontourai.github.io/station/docs/"
    type: "docs"
---

## The hill in the screenshot

Walk up a hill, turn around and finish where you started. How far did you climb?

The first version of Trail Notes subtracts the starting elevation from the finish. It says zero.
The change above adds up each uphill stretch. You can check the fix just by reading the diff.
That’s why I like this example for [Kontour AI](/projects/kontour/). It starts with a change a
person can judge for themselves.

## Keeping the work together

Station is the workspace I’m building at Kontour. A project holds a repository. A task keeps
the plan, conversations, files and results together across sessions. I can ask Claude Code or
Codex to work on a change, read the patch, and follow up in the same task.

The checkout and agent stay on the computer running Station. A paired phone can open the task
in a browser and send a reply. That saves setting up a second development environment, at the
cost of keeping the first computer awake and reachable.

## What a reviewer can check

With Task review enabled, a configured workflow can attach check results to the change. For an
independent review, Station records the commits the reviewer compared. If the reviewer stops
early with an empty list of findings, the task shows **Review incomplete**.

In the sample, Summit Loop climbs 120 meters, drops, then climbs another 40.
The test file in the gallery below expects 160. A downhill trail and a flat trail
should both give zero. Those examples tell me what the author meant to check.
I still want to know which version of the code ran.

Suppose I run the tests, then add a third climb to the loop. That earlier result
still covers the two-climb version. I wrote about [how I handle that change when
testing Station itself](/blog/which-code-did-the-tests-run-against/).

## Building outside the core app

[Drops](https://github.com/kontourai/drops) is a worked example of the plugin SDK. It helps a
person prepare for a timed product release. The pane and the agent use the same bundled MCP
server, so either can help set up a reminder. The person handles checkout.

Station is open source under Apache 2.0. Nightly is the testing channel. Phone apps are in
limited testing, and the browser pairing flow is available now. Connected model providers
and integrations can receive data from the host.
