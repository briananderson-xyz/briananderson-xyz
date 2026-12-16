---
title: "Building an MQTT DVR in Rust"
date: 2026-07-09
updated: 2026-12-16
projectDate: 2026-02-09
summary: "A generic MQTT recorder let me replay a conference demo. A binary payload showed me where the replay could change a message."
tags: ["Rust", "MQTT", "SystemsEngineering", "IoT", "Builder"]
keywords:
  [
    "mqtt-recorder",
    "record-replay",
    "embedded-broker",
    "binary-payloads",
    "message-verification",
    "tui"
  ]
skills: ["rust"]
showTableOfContents: true
links:
  - label: "mqtt-recorder case study"
    url: "/projects/mqtt-recorder/"
    type: "case-study"
  - label: "mqtt-recorder on GitHub"
    url: "https://github.com/briananderson1222/mqtt-recorder"
    type: "github"
---

My dashboard looked right. I still had a way to change a message between recording
it and playing it back.

I’d built [mqtt-recorder](/projects/mqtt-recorder/) to keep working on the
[ProveIT demo](/projects/proveit-industrial-ai/) when three simulated factory feeds
went offline. It was my first Rust project with AI assistance. I wanted to keep the
tool useful for arbitrary MQTT inputs, including messages I couldn’t open as text.

## Where the bytes changed

I chose CSV because I wanted to open a file and read the JSON. Each row also keeps
the timestamp, topic, quality of service and retain flag. Playback uses the gaps
between timestamps to pace the messages.

An MQTT payload can contain any bytes. The recorder leaves readable text alone and
marks binary data with `b64:` before storing its base64 representation.
The byte reader can recover the original payload.

The replay command I wrote took a detour through a string. A lossy UTF-8 conversion
can turn an invalid byte into a replacement character. The CSV can preserve the
original perfectly and a subscriber can still receive something different.

That’s why I’d check the entire replay path before relying on it for binary traffic.
A test that writes a row and reads it back stops one step too early.

## Put another subscriber on the broker

Mirror mode takes messages from a remote broker and republishes them to an embedded
broker. My local dashboard connects to the embedded one, so I can switch to playback
without changing the dashboard.

To verify a mirror, I queue the expected topic and payload and have an independent
subscriber listen on the local side. At shutdown I can see how many messages matched,
how many were missing and how many arrived unexpectedly.

If you’re trying the tool, start with a small recording you know well. I’d include
one message with bytes that can’t survive a trip through a string. A screen full of
moving charts won’t tell you what happened to that one.
