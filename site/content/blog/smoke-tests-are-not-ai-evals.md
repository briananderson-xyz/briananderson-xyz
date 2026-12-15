---
title: Smoke tests are not AI evals
date: 2026-07-09
updated: 2026-12-15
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

That’s a useful example of what each test in my deployment pipeline can catch. A request
succeeds. A score appears. A recruiter gets a misleading answer.

I removed that fallback. If the model returns an incomplete or inconsistent assessment, the
API now returns a retryable error. I test that behavior locally with a missing assessment
and use a clinical job description to check the deployed model.

## A smoke test asks whether the system is there

The Cloud Run deployment jobs send small requests to Chat and Fit Finder. Before updating the
services, each workflow captures the existing image digests. If the service checks fail after
retries, the workflow can redeploy those images.

The development site also runs Playwright and API smoke tests after upload. If a browser test
fails, I have to inspect the failed deployment. The workflow does not roll back static files.

These tests are fast and operational. They catch broken routing, a process that never started, a missing deployment, or a page that no longer renders. They should remain small because they run where quick feedback matters.

They do not inspect the meaning of a model response.

## An eval asks whether the behavior is acceptable

This repository keeps scenario-based Chat and Fit Finder evals. The runner sends real requests and applies explicit assertions to the result. Some checks are deterministic: required text, forbidden text, response shape, score range, or evidence in a tool-backed answer. The fuller suite can also use an optional model judge for qualities that are hard to reduce to one string match.

With both services enabled, the development workflow runs five scenarios after deployment. They check an AWS answer, a
prompt extraction refusal, a projects response, a platform role and an unrelated clinical role.
A failure marks the development run as failed. When a service is deliberately switched off,
the deployment first verifies its disabled response and skips that service’s model checks.

Production has its own manual workflow. It checks the main commit and image digest. It does
not check the result of that development run. I can run a broader suite against development,
production or a custom URL when a change needs closer review.

## The gate has to match the claim

This is the rule I use now:

| Check                | What a pass means                                     | What it does not mean                         |
| -------------------- | ----------------------------------------------------- | --------------------------------------------- |
| Process/HTTP smoke   | The service started and a route returned successfully | The response was grounded or useful           |
| Browser smoke        | A key user path rendered and remained operable        | The model behavior was correct                |
| API contract test    | Status codes and response shapes stayed compatible    | A fluent answer was factually supported       |
| Behavior eval        | The selected scenario met its assertions              | Every possible prompt is safe                 |
| Optional model judge | A second model rated a quality against a rubric       | The judgment is deterministic or ground truth |

If the deployment gate only checks availability, I should say it checks availability. If an eval covers five scenarios, I should say five scenarios, not “the AI is verified.” The words around the gate are part of the engineering.

## Rate limits are part of eval design

Public evals are real traffic. This site's repository defines a shared Cloudflare contract of 20 POST requests per 15 minutes for a client/colo key across Chat, Fit Finder, and MCP. The Express service also has a configurable in-memory limit, defaulting to 20 requests per 15 minutes, but that second counter is per Cloud Run instance, not global.

The deployment gate does not use a secret bypass. That is good because it exercises the public path, but it also means the suite has to be deliberately small. A retry policy, tool loop, or several jobs sharing one public identity can consume the same allowance and turn an eval into a rate-limit test by accident.

There is also an evidence boundary here: the shared edge rule is a repository-owned contract whose live Cloudflare activation must be verified separately. Code that describes a provider rule is not proof that the provider is enforcing it.

## Keep the public evidence aggregate-only

Eval reports are useful, but their raw inputs and outputs can contain prompts, generated answers, job descriptions, and judge commentary. None of that belongs on a public portfolio by default.

The [AI walkthrough](/trace-one-answer/) consumes a separate sanitized history format: commit and run identifiers, environment, scenario IDs, and aggregate pass/fail/skip counts. It does not publish prompt text, answer text, pasted job descriptions, or judge reasoning. When there is no trustworthy committed history, the page says the baseline is pending instead of manufacturing a trend line.
