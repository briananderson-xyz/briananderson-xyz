---
title: "mqtt-recorder: Record, Replay, and Mirror MQTT"
date: 2026-02-13
updated: 2026-12-16
projectDate: 2026-02-09
period: "2026"
summary: "A generic MQTT recorder in Rust. I built it so I could keep working on a dashboard when the remote data disappeared."
tags: ["Rust", "SystemsEngineering", "IoT", "Builder", "SideProject", "OpenSource"]
keywords: ["mqtt", "mqtt-recorder", "rust", "iot", "message-broker", "record-replay", "tui"]
outcome: "Systems reliability"
projectType: "Open-source tool"
skills: ["rust"]
showTableOfContents: true
links:
  - label: "GitHub Repository"
    url: "https://github.com/briananderson1222/mqtt-recorder"
    type: "github"
  - label: "Releases"
    url: "https://github.com/briananderson1222/mqtt-recorder/releases"
    type: "website"
  - label: "ProveIT case study"
    url: "/projects/proveit-industrial-ai/"
    type: "case-study"
  - label: "EdgeMind dashboard"
    url: "https://github.com/briananderson1222/EdgeMind"
    type: "github"
---

The three simulated factory streams we used for [ProveIT](/projects/proveit-industrial-ai/)
went offline. My [EdgeMind dashboard](https://github.com/briananderson1222/EdgeMind)
was still running locally, with nothing to display.

I used AI to help me build my first Rust tool. When the feeds were available, I could
record them to CSV while mirroring the messages to a local broker. Later I could play
the same slice back at its original pace. The dashboard stayed connected to the same
address either way.

## Did the message arrive?

Watching the charts move was encouraging. I also wanted to check individual messages.
I added a second subscriber to the embedded broker and compared what it received
with the topics and payloads I’d sent. The summary shows missing and unexpected
messages alongside the matches.

The recorder accepts arbitrary MQTT inputs. The [build story](/blog/building-an-mqtt-dvr-in-rust/)
explains where a binary payload can still change on its way through replay.
