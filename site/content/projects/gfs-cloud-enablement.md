---
title: "Enterprise Cloud Enablement & ICDS"
date: 2020-02-01
updated: 2026-12-16
period: "2020 – 2024"
summary: "After the ordering migration, I helped teams share finance data and set up new cloud environments without rebuilding the same pipelines."
tags: ["Terraform", "IaC", "GCP", "DevOps", "PlatformEngineering", "Ops"]
keywords: ["gfs", "gordon-food-service", "icds", "cloud-enablement"]
outcome: "Platform modernization"
projectType: "Enterprise transformation"
showTableOfContents: true
links:
  - label: "Valtech Case Study"
    url: "https://www.valtech.com/work/gordon-food-service-data-modernization/"
    type: "case-study"
---

## How many copies of the same finance data do we need?

Teams at Gordon Food Service had been copying data into their own applications to support
financial workflows. Each copy gave a team the data it needed. Each also left someone
responsible for keeping another pipeline running.

I led the cloud and data work that followed the [ordering platform](/projects/gfs-ordering-platform/).
We had two opportunities to save other teams some work.

## Give applications one place to read

We built the Integrated Consumption Data Store (ICDS). Dataflow jobs brought the source
records together in BigQuery. I led the work on an API running on Google Kubernetes Engine
so applications could read the normalized records without taking on another copy.

That put the work of interpreting the source data in one place. Teams could concentrate on
what their own applications needed to do with it.

## Give teams a way to start a project

I also built a library of Terraform modules for networks, clusters and databases. Teams
could provision an environment themselves. The shared pipelines ran tests and security
checks, so a team setting up its first deployment inherited those checks.

[Valtech’s account of the wider program](https://www.valtech.com/work/gordon-food-service-data-modernization/)
includes a measure of customer behavior. Valtech reports a 20% increase in the segment of users ordering at least 90% of their volume online.
That figure covers changes across the business. It doesn’t isolate the effect of our infrastructure work.
