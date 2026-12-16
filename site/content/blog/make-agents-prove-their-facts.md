---
title: What CampFit taught me about reviewing AI facts
date: 2026-06-18
updated: 2026-12-15
projectDate: 2026-03-08
summary: "A camp listing can contain two perfectly good dates. Picking the wrong one can leave a family waiting until June to register for a camp that filled in March."
tags: ["AgenticAI", "DataProvenance", "Trust", "Evals", "Builder"]
keywords: ["provenance", "agent-verification", "evals", "trust-review", "guardrails", "campfit"]
showTableOfContents: true
---

Suppose a camp puts this on its website.

> Registration opens March 1. Our first session starts June 8.

I need both dates in [CampFit](/projects/campfit/). I want March 1 for a reminder and June 8
for the family calendar. If an extractor puts June 8 in both fields, I can check the format,
check the year and even search the page for that exact date. Every check passes.

By the time the reminder goes off, I’m dropping a kid at camp or explaining why we missed it.

## What I want to see when I review a date

I started CampFit with a spreadsheet of Denver camps. With a handful of rows, I could keep the
registration pages open while I worked. Once I had software doing the reading, I needed a way
to get back to the right sentence.

CampFit uses Traverse to read provider pages against a common set of fields. Each extracted
value arrives as a proposal with its source. In CampFit’s review screen, built with [Survey](/projects/kontour-survey/),
I can compare it with the published value and read the passage that led to the change.

In this example I’d keep June 8 as the session start and reject it as the registration date.
That decision belongs to one field on one session. It says nothing about next week’s session
or the price of aftercare.

## The next time the page changes

Now suppose the provider removes the registration paragraph and adds “Join the waitlist.”
The page is still there. A crawler can still read it. What I’ve lost is the evidence for
the original reminder.

That’s why [Surface](/projects/kontour-surface/) tracks the support for individual claims.
I want to be able to revisit registration without making someone check the address all over
again.

## Can I make pickup?

A second kind of mistake happens after extraction. Say I need coverage until five and a
listing says camp ends at three. It mentions aftercare, but gives no hours. Treating that
as a match leaves two hours of my afternoon riding on a guess.

That distinction made its way into [Kontour’s Directory library](https://github.com/kontourai/directory).
It takes an explicit unknown value for missing hours. CampFit supplies the rules about
grade eligibility and pickup. The same library can compare time windows for a workshop
without knowing anything about school grades.

“Call the camp about aftercare” is a useful item on my to-do list. I’d much rather have it
there in March than discover the gap in the pickup line in June.
