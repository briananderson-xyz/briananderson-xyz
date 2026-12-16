---
title: "Global E-commerce Ordering Platform"
date: 2017-01-01
updated: 2026-12-16
period: "2017 – 2020"
summary: "I led product architecture for a food distributor’s new ordering platform. We moved ordering into independently deployable services while the mainframe still supplied inventory."
tags: ["Architecture", "Ecommerce", "Microservices", "Java", "SpringBoot", "GKE", "Leader"]
keywords: ["gfs", "gordon-food-service", "ordering-platform", "modernization"]
skills: ["java", "spring-boot", "kubernetes", "google-cloud", "firestore", "pub-sub", "spinnaker"]
outcome: "Platform modernization"
projectType: "Enterprise transformation"
showTableOfContents: true
links:
  - label: "Valtech Case Study"
    url: "https://www.valtech.com/en-us/work/gordon-food-service/"
    type: "case-study"
  - label: "Google Cloud Customer Story"
    url: "https://cloud.google.com/customers/gordon-food-service"
    type: "case-study"
---

## What can the restaurant order today?

A restaurant placing an order needs to know what its distribution center can actually
deliver. During the migration at Gordon Food Service, the new storefront ran in Google
Cloud and the inventory it needed still lived on the mainframe.

I was the Technical Principal responsible for product architecture. We needed to keep
orders flowing while we moved business logic out of a system that shipped four times
a year.

## Moving ordering in stages

I led the work to split ordering into Java Spring Boot services on Google Kubernetes Engine. Teams could
deploy a change to their part of the ordering flow independently. I also built ingestion
services that brought product availability from the mainframe to the storefront.

Moving the storefront first meant that each inventory lookup still depended on the
older system. A busy ordering window was a bad time to discover how many times we
were asking for the same product availability.

We used caching for repeated reads and circuit breakers to limit the impact of a failing
dependency during busy ordering windows. We completed the migration without interrupting
customer orders.

The integration work continued beyond ordering. We used what we learned here to design
the [shared cloud platform and data store](/projects/gfs-cloud-enablement/).

## How often could we ship?

Deployments went from 4 per year to 2,920. That’s an average of eight a day.

[Google Cloud](https://cloud.google.com/customers/gordon-food-service) reports a separate
result for feature requests. Responsiveness improved by more than 99%.
[Valtech](https://www.valtech.com/en-us/work/gordon-food-service/) describes the work
across the delivery teams.
