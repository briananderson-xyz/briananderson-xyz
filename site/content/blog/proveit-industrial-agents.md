---
title: Agents on the factory floor (ProveIT)
date: 2026-07-02
updated: 2026-12-16
eventPeriod: "Early 2026"
summary: "A chart showed a spike. What would an operator need to see before acting on a suggested work order?"
tags: ["AgenticAI", "AWS", "Bedrock", "Manufacturing", "IoT", "Builder"]
keywords:
  [
    "proveit",
    "industrial-ai",
    "agentcore",
    "bedrock",
    "unified-namespace",
    "mqtt",
    "uns",
    "concept-reply"
  ]
showTableOfContents: true
---

If I’m showing a room full of people a chart with a spike in it, everyone in the
room can already see the spike. What could I put beside the chart that would help
someone decide what to do next?

That question came up in my work on [ProveIT](/projects/proveit-industrial-ai/),
a one-time conference demo I helped build with Concept Reply. We used simulated
glass and pharma scenarios, not production plant data. Concept Reply featured
the demo in a keynote and at its booth. I later led a workshop on the build.

## Follow one reading

Take a reading from a machine on a line. A value and timestamp are enough to draw
a dot on a chart. To look up a procedure, I need to identify the equipment it
came from. I also need to know that the instructions apply to that equipment.

We used a Unified Namespace to organize MQTT topics by machine, line and sensor.
That gave us a way to follow a reading into the dashboard and put the relevant
procedure in front of the person asking a question. We used Bedrock and AgentCore
for that part of the demo.

## Where I’d pause the demo

Imagine a suggested work order appears next to that chart. I’d pause before sending
it and ask someone to find the step in the procedure that supports it.
Can they get back to the right machine? Can they tell which part of the suggestion
came from the procedure? Who gets to decide whether the work should happen?

Those are much easier questions to discuss when you can play the same situation
twice. When the remote feeds were unavailable I built a [recorder](/projects/mqtt-recorder/)
so I could replay the three scenarios on my laptop. It gave me a way to inspect the
same stretch of data again while I changed the software around it.
