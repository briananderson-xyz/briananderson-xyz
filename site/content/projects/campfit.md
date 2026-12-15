---
title: "CampFit: Denver Kids Camp Discovery"
date: 2026-03-01
updated: 2026-12-15
projectDate: 2026-03-08
period: "2026 – Present"
summary: "A Denver summer camp directory where parents can compare dates, prices and age ranges. Each field goes through human review."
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

## The spreadsheet

I started with a spreadsheet of Denver summer camps. Each camp listed dates, ages and prices
differently. Some posted a PDF. Others put the only useful dates inside a registration portal.
I wanted to compare sessions without reopening every tab each time the schedule changed.

## How a date gets published

CampFit reads camp websites, PDFs and registration portals. Traverse proposes a date
and keeps the passage it came from. A reviewer checks each proposed value against its source before it appears in the directory.

That distinction matters when a page lists both the day registration opens and the day camp
starts. Both are real dates. Showing the wrong one could cost a family a spot.

## What parents can do

Parents can compare camps, save options and get alerts. The app uses Next.js, React and
TypeScript, with PostgreSQL for storage and Supabase Auth for sign-in.

I use [Survey](/projects/kontour-survey/) to revisit a value when the source changes.
I wrote about [how I review dates and handle missing information](/blog/make-agents-prove-their-facts/)
and the parts that grew into [Kontour AI](/projects/kontour/).
