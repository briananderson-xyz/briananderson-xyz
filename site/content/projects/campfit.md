---
title: "CampFit: Planning a summer in Colorado"
date: 2026-03-01
updated: 2026-12-16
projectDate: 2026-03-08
period: "2026 – Present"
summary: "I turned a spreadsheet of Denver camps into a Colorado directory. Here’s how I keep one session’s price from getting paired with another session’s hours."
tags: ["FullStack", "AgenticAI", "DataProvenance", "Builder", "SideProject"]
keywords:
  [
    "campfit",
    "camp-discovery",
    "ai-crawl",
    "data-extraction",
    "nextjs",
    "supabase",
    "postgresql",
    "data-provenance",
    "trust-review"
  ]
skills: ["typescript", "react", "postgresql"]
outcome: "Product discovery"
projectType: "Web product"
showTableOfContents: true
links:
  - label: "Live Site"
    url: "https://camp.fit"
    type: "website"
  - label: "GitHub Repository"
    url: "https://github.com/briananderson1222/campfit"
    type: "github"
---

## My spreadsheet ran out of room

I started with a spreadsheet of Denver summer camps. Some providers put dates in a PDF.
Others kept the useful details inside a registration portal. Every time our schedule
changed I found myself reopening the same tabs.

[CampFit](https://camp.fit/) now covers Colorado. Parents can compare sessions, save
their picks and look for a week that works for more than one family. The question I
care about most is whether a session actually covers the hours we need.

## Two rows that have to stay separate

Imagine a provider posts this schedule for the same week.

| Grades | Day | Fee |
| --- | --- | --- |
| 1–3 | 9 a.m. to 3 p.m. | $280 |
| 4–6 | 9 a.m. to 5 p.m. | $340 |

A $280 session for a second grader that ends at five sounds perfect. Every value appears
on the page. That combination doesn’t exist.

I built CampFit with several libraries I maintain at [Kontour AI](/projects/kontour/).
Here’s how they divide up the work.

1. **Traverse** reads a provider’s page using fields I define in CampFit. When it finds
   multiple sessions, the extractor keeps the ages, prices and hours with their own row.
2. **Survey** puts a proposed change beside the current value and the passage it came from.
   A reviewer checks each proposed value against its source before it appears in the directory.
3. **Surface** helps check whether the evidence still supports a published detail. If the
   provider takes the hours down, I want to revisit pickup without rechecking the address.
4. **Directory** compares the hours against a family’s schedule. CampFit handles grade
   eligibility. A second grader can attend the first session, and we still need a plan
   for the two hours after three.

## When another family wants to join

Two families can like the same camp and still have no overlap in their calendars.
I use Directory to find the dates they have in common. I also keep missing hours
separate from hours I know will work.

CampFit runs on Next.js, React, TypeScript and PostgreSQL with Supabase Auth.
I wrote about [a different mix-up between registration and the first day of camp](/blog/make-agents-prove-their-facts/).
