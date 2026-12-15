---
title: Building this site (with AI)
date: 2026-01-12
updated: 2026-12-15
summary: "How I keep a printable résumé, project pages and an AI assistant in sync, and why a warm server could keep reading yesterday’s index."
tags: ["SvelteKit", "AI", "Tailwind", "CICD", "GCP", "Builder"]
keywords: ["site", "meta", "agentic", "catppuccin"]
skills: ["sveltekit", "google-cloud", "terraform", "github-actions", "model-context-protocol"]
links:
  - label: "briananderson-xyz/briananderson-xyz"
    url: "https://github.com/briananderson-xyz/briananderson-xyz"
    type: "github"
  - label: "briananderson-xyz/briananderson-xyz-dns"
    url: "https://github.com/briananderson-xyz/briananderson-xyz-dns"
    type: "github"
---

I want someone who lands here to be able to print my résumé in two pages. I also want
them to be able to ask what I actually did on a project and see the source for a number.
Those two things need very different amounts of space.

Take the [ordering platform](/projects/gfs-ordering-platform/). The short version is that
the team went from four deployments a year to eight a day. The longer version explains
why the mainframe still mattered after we moved ordering into Google Cloud. There’s also
a [published customer story](https://cloud.google.com/customers/gordon-food-service)
that a reader can check independently.

The real maintenance problem is how many places I can get that story wrong.

## A number I had to fix

An earlier version of [the guide for AI assistants](/llms.txt) described a 99% improvement
in deployment speed. Google Cloud attributes that improvement to responsiveness to feature
requests. Those are two different measurements.

I now generate that section from the same file that supplies the homepage and
[Claims & evidence](/proof/). Each entry records a source passage, a review date and the
kind of evidence available. When I change a passage, the build checks that the excerpt
still exists. I still have to read the publisher’s account and make sure I’ve understood it.

## What gets built

I write the articles in Markdown and keep the three résumé variants in YAML. SvelteKit 2,
Svelte 5 and mdsvex turn them into static pages. The build also produces JSON Resume files,
a search index and Markdown copies of the articles. Zod checks the metadata before
publication.

I like working in a terminal, so the prompt in the header accepts commands. You can also
just click **View résumé**. The browser tests check that the button is visible on a phone
and print all three résumés to PDF to make sure education and certifications still land
on page two.

## How an answer can go stale after a successful upload

The pages live in Google Cloud Storage behind Cloudflare. Chat, Fit Finder and the
[MCP tools](/blog/portfolio-as-an-mcp-server/) use an Express API on Cloud Run. I use
GitHub Actions to deploy the API before uploading the new static files.

That order leaves a window where the new API can read yesterday’s index. A service check
can be the very first request. The old cache kept that first version in memory for the
life of the instance. Uploading the new site could leave a perfectly healthy API answering
questions from the previous release.

Each index file has a hash in its name. A small pointer identifies the current one. A warm
instance now checks the pointer again after a minute, and concurrent requests share that
lookup. If the hash hasn’t changed, the API reuses the copy in memory.

The release also keeps older hashed files around. A reader who opened the projects page
just before an upload may still need one of them when they click through to a case study.

## What leaves the browser

Chat stores the conversation in the current tab’s `sessionStorage`. It sends the current
question once, together with a short history of successful messages. The API can use
Gemini 3.5 Flash-Lite to search the portfolio and request a complete project. Fit Finder
sends a job description and uses the same tools.

I disable PostHog autocapture and session recording in the app. For Fit Finder I record
events like “analysis completed” without the description, answer, score or links. The
[AI walkthrough](/trace-one-answer/) covers what I can check here and what still depends
on settings at the provider.

## Reviewing an agent’s change

When I work with a coding agent, I find it useful to ask for a test that reproduces the
failure. The cache test starts two requests together, changes the index, advances a clock
and checks what the next request sees. I can read the test and decide whether it describes
the bug.

For a trickier example, I wrote about [how Fit Finder scored me for a nursing job](/blog/smoke-tests-are-not-ai-evals/).
