---
title: "Moving 14 credit card applications to OpenShift"
date: 2026-12-16
period: "March – September 2024"
summary: "I led a four-person migration team. The first application gave us a six-step process we could repeat on the next thirteen."
tags: ["Java", "SpringBoot", "Kubernetes", "OpenShift", "CICD", "Leader", "Ops"]
keywords: ["openshift-migration", "websphere", "pcf", "helm", "cutover"]
skills: ["java", "spring-boot", "kubernetes", "helm", "datadog", "instana"]
outcome: "Platform modernization"
projectType: "Enterprise transformation"
---

## What counted as a move?

I led a team of four that moved 14 credit card applications to OpenShift in six months.
The applications ran on WebSphere and Pivotal Cloud Foundry. Getting a Java service to
start in a container answered one question. We still had to move the data, switch traffic
and leave the team with a way to ship its next change.

## What the first application gave us

I was responsible for explaining the plan to directors and VPs. The first application
gave us something more useful than an estimate. It gave us a sequence we could repeat.

1. Start with tests so we could tell if behavior changed.
2. Identify the dependencies we had to bring along.
3. Modernize the application code.
4. Update the delivery pipeline.
5. Prepare the rollout and release plan.
6. Execute the cutover.

Then we went back to the tests for the next application. We got much faster once
we’d been through the cycle. The dependencies could change from one service to
another. We knew when to go looking for them.

## What we could share

I worked on the Java Spring Boot services and the pipeline. We used Helm charts to
configure deployments on OpenShift. One piece worth sharing was how services connected
to Datadog and Instana. Each application team needed to know how its
service was behaving during cutover. We could give them the same way to get those signals
without asking every team to work out the integration again.

The release process had to accommodate the bank’s change controls. We used automated tests
and trunk-based development alongside ServiceNow change management. That let teams move
from monthly releases to deploying several times a day.

## Switching traffic

We used active-active cutovers to keep the applications available through the move.
For each release, the plan had to cover when to move the data and how the team
would monitor the service as traffic shifted.

I worked on a related problem in [Trident](/projects/discover-trident/), where a shared
pipeline had to accommodate teams using different application stacks.
