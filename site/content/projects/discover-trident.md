---
title: "Trident Pipeline & Golden Paths"
date: 2021-01-01
updated: 2026-12-16
period: "2021 – 2024"
summary: "I led integration work on a bank’s shared deployment pipeline. Teams with different application stacks could use the same approved process to deploy to Kubernetes."
tags: ["DevOps", "PlatformEngineering", "CICD", "Kubernetes", "Governance", "Leader"]
keywords:
  ["discover", "trident", "golden-paths", "financial-services", "datadog", "instana", "jenkins"]
outcome: "Platform modernization"
projectType: "Enterprise transformation"
showTableOfContents: true
links:
  - label: "Valtech Case Study"
    url: "https://www.valtech.com/en-us/work/discover/"
    type: "case-study"
---

## What could teams share?

A product team at Discover needed a way to ship its application. The bank needed to know
that every deployment followed the required security and compliance checks. Teams used
different stacks, so a single application template would only get us so far.

I led the integration work on Trident, Discover’s shared delivery
pipeline. My part of the job was deciding where the standard process ended and
application-specific configuration began.

## The integration layer

I built modular automation and APIs so teams could supply their application’s configuration
and use a pre-approved deployment path. We called those paths Golden Paths. Each one put
the security and compliance checks in the pipeline and handled the Kubernetes deployment
details for the team.

Take monitoring. Teams needed to connect different services to Datadog or Instana.
I could put the integration in the shared pipeline and let teams supply their own
configuration. The next time we changed how the pipeline connected to a monitoring tool,
we had one integration to update.

That split also gave me a useful question to ask when a team wanted an exception.
Would the next team need the same change, or did this application need a different setting?

## The results

Teams adopting the pipeline cut deployment lead time by 90%. That figure comes from my
work on the engagement.

[Valtech’s case study](https://www.valtech.com/en-us/work/discover/) describes the wider
program. Discover had more than 5,000 applications, and Valtech reports an estimated
$30M in savings from Trident. Those figures describe the scale and outcome of the combined
effort.
