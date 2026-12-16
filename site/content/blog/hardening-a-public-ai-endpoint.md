---
title: Hardening a public AI endpoint
date: 2026-07-09
updated: 2026-12-16
projectDate: 2026-07-01
summary: "Both API revisions returned 500. Gemini had sent a much more useful answer, and my own error handler had thrown it away."
tags: ["AgenticAI", "Security", "CloudRun", "Cloudflare", "GCP", "Builder"]
keywords:
  [
    "public-ai-security",
    "origin-verification",
    "rate-limiting",
    "kill-switch",
    "input-caps",
    "posthog-privacy"
  ]
showTableOfContents: true
links:
  - label: "Trace the request path"
    url: "/trace-one-answer/"
    type: "article"
  - label: "Inspect the public evidence"
    url: "/proof/"
    type: "docs"
  - label: "Connect an MCP client"
    url: "/blog/portfolio-as-an-mcp-server/"
    type: "article"
---

I thought Google might have retired the model behind this site. Chat was returning
HTTP 500 in development. I tried the previous API revision. Same result.

The model was still available. Gemini had returned HTTP 402, a billing error. My
handler turned that into the same response I’d get from a bug in my own code.
Rolling back the application couldn’t fix the account.

## What I needed to know

I wanted to tell a billing problem from a timeout without copying anyone’s question
into a log. An SDK exception can carry request details, so logging the whole thing
would have been an expensive way to recover three digits.

For a provider error, I now record the operation and the upstream HTTP status.
The browser gets a 503 and a short explanation. A timeout or a busy provider gets
a different code from a problem that needs my attention. For the latter, a visitor
can still open the résumé and projects while I sort it out.

## What can happen before I get a bill?

Chat, Fit Finder and two of the [MCP tools](/blog/portfolio-as-an-mcp-server/) can
call the same model. A limit on the chat box alone would leave other ways to spend
the same budget.

Cloudflare handles requests before they reach Cloud Run. Each instance also has
a local limit. I keep the [limits and how I check them](/trace-one-answer/#flow-heading)
together because changing the number of instances changes what a local count means.

I can turn off model calls and leave the static site available. The release check
looks for the specific disabled response. A broken service can also return a 503,
and I’d like a deployment to catch the difference.

## What stays out of a response?

Fit Finder can suggest a match. The server looks up the supporting skill and builds
the link from a published project. If the assessment doesn’t hold together, the
visitor gets [no score](/blog/smoke-tests-are-not-ai-evals/). Chat renders a small
set of formatting and links after sanitizing the response.

I also keep the text out of analytics. I can count completed assessments without
saving the job description, result or score. That was the same decision I had to
make with the billing error. The one piece of information I needed was the status.
