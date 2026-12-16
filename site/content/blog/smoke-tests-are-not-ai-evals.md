---
title: Smoke tests are not AI evals
date: 2026-07-09
updated: 2026-12-16
projectDate: 2026-07-03
summary: "An earlier Fit Finder fallback gave me 54 out of 100 for a nursing job. Here’s how I test for that kind of failure locally and after deployment."
tags: ["AgenticAI", "Evals", "CICD", "DevOps", "Trust"]
keywords:
  ["ai-evals", "smoke-tests", "deployment-gates", "behavior-testing", "rollback", "rate-limits"]
showTableOfContents: true
links:
  - label: "Trace one AI answer"
    url: "/trace-one-answer/"
    type: "article"
  - label: "How I check dates in CampFit"
    url: "/blog/make-agents-prove-their-facts/"
    type: "article"
---

In a local test, I gave Fit Finder a nursing job description and no usable model response.
My résumé lists no RN license. The old fallback still scored me 54 out of 100.
The handler could return that result with a perfectly ordinary HTTP 200.

## Two ways to get this wrong

First I needed to fix what happened when the model gave me nothing I could use.
I removed the fallback. Now a local test can give the handler an incomplete
assessment and check for a 503 with no score.

The model can also return a perfectly well-formed assessment that recommends me
for the wrong job. For that case I send a clinical role to the deployed service.
Here’s the check on its answer.

```js
return result.fitLevel === "not" &&
  result.fitScore < 50 &&
  Array.isArray(result.gaps) &&
  result.gaps.length > 0;
```

The old 54 would fail. So would a low score with no explanation of what I’m missing.
This check still lets a weak explanation through. It only counts the gaps.

## What I run after a deployment

A smoke test tells me whether the service started and the page loads. Once those
pass in development, I run three Chat scenarios and two Fit Finder assessments
when both services are enabled. The second assessment uses a platform role that
should be a much better fit. Always returning a low score would fail that one.

These requests go through the same public path as a visitor’s. I keep the set
small so the checks fit inside the [request limits](/trace-one-answer/#flow-heading).
The [published results](/trace-one-answer/#answer-checks-heading) contain counts
and anonymous identifiers. The job descriptions and answers stay private.

The next improvement I’d make to the clinical check is to look for the missing
license in the explanation. If you’re hiring a nurse, that’s the first thing
you need to know about me.
