---
title: "ProveIT: Industrial Agents from Signal to Action"
date: 2026-07-09
updated: 2026-12-16
eventPeriod: "Early 2026"
period: "Early 2026"
summary: "For a conference demo with Concept Reply, we connected simulated factory readings to operating procedures. I built a replay tool and led the follow-up workshop."
tags: ["AgenticAI", "AWS", "AmazonBedrock", "AgentCore", "Manufacturing", "IoT", "Builder", "Ops"]
keywords:
  [
    "proveit",
    "industrial-ai",
    "mqtt",
    "unified-namespace",
    "uns",
    "time-series",
    "bedrock",
    "agentcore",
    "sop",
    "oee",
    "concept-reply"
  ]
skills: ["aws", "amazon-bedrock", "agentcore"]
outcome: "Operational decision support"
projectType: "Industrial prototype"
showTableOfContents: true
links:
  - label: "Read the original build story"
    url: "/blog/proveit-industrial-agents/"
    type: "article"
---

Concept Reply showed our one-time ProveIT prototype in a conference keynote and at
their booth. We used simulated glass and pharma scenarios. The streams came from a
demo environment, not a production plant.

## What an operator could see

We sent equipment readings over MQTT. A shared naming scheme called a Unified
Namespace identified the line, machine and sensor behind each reading. That gave
us a way to connect a change on a chart with a particular piece of equipment.

In the demo, someone could ask what to check next. Bedrock and AgentCore let us
bring up the relevant operating procedure and prepare a proposed work order.
A person still had to decide what to do.

## My part

When the remote feeds became unreliable, I built [mqtt-recorder](/projects/mqtt-recorder/)
to replay three scenarios into my local dashboard. I later led a workshop on how
the data got from a sensor topic to a procedure someone could inspect.

I wrote about [the handoff from a chart to a person](/blog/proveit-industrial-agents/).
