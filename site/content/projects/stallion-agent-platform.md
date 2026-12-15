---
title: "Stallion Agent Platform"
date: 2024-09-01
updated: 2026-12-15
period: "2024 – Present"
summary: "A local workspace for running agents and tracing which tools they called, how long each step took and what a run cost."
tags: ["AgenticAI", "Observability", "MCP", "PlatformEngineering", "Builder"]
keywords:
  [
    "stallion",
    "agent-platform",
    "mcp",
    "opentelemetry",
    "agent-observability",
    "prometheus",
    "grafana"
  ]
skills: ["opentelemetry", "model-context-protocol", "prometheus", "grafana", "typescript", "react"]
outcome: "Developer productivity"
projectType: "Developer platform"
showTableOfContents: true
links:
  - label: "GitHub Repository"
    url: "https://github.com/briananderson1222/work-agent"
    type: "github"
---

## Why did that run take so long?

An agent can spend time waiting for a model, starting a tool server or calling a tool
repeatedly. A single timer around the request leaves me guessing. I built Stallion so
I could follow a run through those steps on my own computer.

I used OpenTelemetry to trace agent runs and Prometheus and Grafana to compare latency,
cost, tool usage and failures across runs. A graph can point me toward a slow period.
A trace lets me look at the sequence of calls that produced it.

## Adding tools

I built the interface in React and TypeScript, with a Hono API and a Tauri desktop wrapper.
Plugins declare what they need in a manifest. Stallion starts and stops the MCP servers
that provide tools to the agents.

That puts the work of managing a server in one place. When I try a new plugin, I can
also inspect its calls with the same tracing setup I use for the existing tools.
