---
title: "Boo: A Scheduler Daemon for AI Agents"
date: 2026-03-09
updated: 2026-12-16
projectDate: 2026-02-19
period: "2026 – Present"
summary: "A Rust scheduler inspired by OpenClaw’s heartbeat. After eight hours asleep, my laptop can catch up on a half-hourly job with a single run."
tags: ["AgenticAI", "Rust", "Automation", "Builder", "SideProject", "OpenSource"]
keywords: ["boo", "agent-scheduler", "cron", "rust", "kiro-cli", "ai-automation", "daemon"]
outcome: "Developer productivity"
projectType: "Open-source tool"
skills: ["rust", "kiro"]
showTableOfContents: true
links:
  - label: "GitHub Repository"
    url: "https://github.com/briananderson1222/boo"
    type: "github"
  - label: "Releases"
    url: "https://github.com/briananderson1222/boo/releases"
    type: "website"
---

Suppose my inbox check runs every half hour and my laptop sleeps for eight hours.
I want one fresh answer when I open the lid. Sixteen copies would be a terrible way
to start the morning.

OpenClaw’s heartbeat pattern inspired Boo. I wrote a Rust daemon that periodically
reads the schedule from disk and checks for overdue jobs.

## The first minute after wake

Boo combines missed cron occurrences into one run and records how many slots went by.
I can open the history, read the response and decide whether to follow up in the
same agent session. A timeout keeps a stuck process from running all morning.

I also use one-time reminders and fixed intervals. For anything that absolutely has
to happen at 9 a.m., I still need a computer that will be awake at 9 a.m.

I wrote about [how the scheduler decides what it missed](/blog/scheduling-agents-on-laptops-that-sleep/).
