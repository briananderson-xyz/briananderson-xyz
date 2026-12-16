---
title: "Scheduling agents on laptops that sleep"
date: 2026-07-09
updated: 2026-12-16
projectDate: 2026-02-19
summary: "Cron assumes the machine is awake. My laptop is not. Building Boo forced me to define what a scheduled agent should do after sleep, how missed runs should recover, and where local automation stops being reliable."
tags: ["AgenticAI", "Rust", "Automation", "Scheduling", "Builder"]
keywords: ["boo", "agent-scheduler", "sleep-wake", "missed-runs", "cron", "heartbeat", "kiro-cli"]
skills: ["kiro", "rust"]
showTableOfContents: true
links:
  - label: "Boo case study"
    url: "/projects/boo-agent-scheduler/"
    type: "case-study"
  - label: "Boo on GitHub"
    url: "https://github.com/briananderson1222/boo"
    type: "github"
---

Cron has a wonderfully simple model of the world: the clock reaches a time, the machine is awake,
and a command runs. My laptop does not share that model. It sleeps in my bag, loses network access,
changes locations, and wakes up long after a scheduled minute has passed.

That is mostly fine for ordinary automation. Missing a cache cleanup at 2am is not a crisis. It gets
more interesting when the scheduled command is an agent task: prepare a morning brief, check an
inbox, or assemble context before a meeting. The value of that work depends on time, but blindly
running every missed occurrence after wake can be worse than dropping it.

OpenClaw’s heartbeat pattern inspired [Boo](/projects/boo-agent-scheduler/).
I wrote a Rust scheduler that wakes periodically and checks the jobs on my laptop.

## What survives a closed lid?

Boo is a Rust daemon with a configurable heartbeat. On each tick it loads the persisted jobs, checks
which ones are overdue, and starts the work that is eligible to run. The timer loop is intentionally
boring. The important state lives on disk: the schedule, creation time, last run, run history, and the
metadata needed to explain what happened.

That distinction is what makes sleep recovery possible. A timer suspended with the laptop cannot
remember every tick it missed. A persisted schedule can compare its last known state with the current
time when the daemon resumes.

The scheduler supports three kinds of time:

- A cron expression asks whether the next occurrence after the last run is now in the past.
- A fixed interval asks whether the last run, or the job's creation time, plus the interval has passed.
- A one-shot time is overdue only when its timestamp has passed and it has never run.

The first heartbeat after wake sees the gap.

## Catch up once, then tell me what was missed

Suppose an inbox job runs every 30 minutes and the laptop sleeps for eight hours. If I replay all sixteen
agent sessions at once, I’ve just launched a small denial-of-service attack against my own
machine, my model budget and probably my inbox.

Boo coalesces missed cron occurrences into one catch-up run. The run record includes a
`missed_count`, so the history still says how large the gap was without pretending every missed slot
deserves a separate execution. After that run, `last_run` advances to the current time and normal
scheduling resumes.

I’d make a different choice for a financial batch that needs every interval.
For a morning brief I want the latest news once.

## What if the first job is still running?

Boo skips overlapping runs of the same job by default. I can set a timeout for a
process that hangs and a delay before the next attempt. If I ask Boo to delete a
one-time reminder after it runs, the reminder stays on disk until it succeeds.

When a job takes too long I can inspect the process ID, elapsed time and full log.
For a finished job, I usually just want the answer. Boo saves that separately.

## Monday morning

If I wake the laptop without a network connection, the first catch-up can still fail.
That’s when I use the run history. I can see the missed count, open the failed attempt
and decide whether to retry or wait for the next scheduled check.

For the half-hour job, the history I want to see after eight hours in my bag is one
new run, a missed count of sixteen and another check due in half an hour.
