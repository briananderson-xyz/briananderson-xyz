---
title: "How four people moved 14 applications in six months"
date: 2026-12-16
eventPeriod: "March – September 2024"
summary: "By the time we started the second credit card application, we knew which work we could reuse and which questions we’d have to ask thirteen more times."
tags: ["Leadership", "OpenShift", "PlatformEngineering", "Testing"]
keywords: ["migration", "websphere", "pivotal-cloud-foundry", "helm", "cutover"]
skills: ["java", "helm", "datadog", "instana"]
links:
  - label: "OpenShift migration case study"
    url: "/projects/openshift-migration/"
    type: "case-study"
---

When we started the second application, we went straight back to the tests.

It was 2024. I led a team of four moving 14 credit card applications from WebSphere and
Pivotal Cloud Foundry to OpenShift. We had six months. I was the one walking directors
and VPs through the delivery plan.

Divide fourteen by six and you get a little over two applications a month. If you’d
used the time it took us to move the first one to forecast the next thirteen, you’d
have come up with a very different finish date.

We got much faster. Some of that came from code we could reuse. A lot of it came from
figuring out the order to do the work in.

## Why we started with the old application

Take a Java service that’s been running on WebSphere for years. By the time you’ve
updated the code, changed how it gets its configuration and put it through a new
deployment pipeline, you’ve given yourself plenty of ways to break it.

Now suppose a test fails on OpenShift. Did it ever pass on WebSphere?

That’s a cheap question to answer while the old application is still right in front
of you. So this was the order we used for each move.

1. Get the tests in place against the existing application.
2. Identify its dependencies.
3. Modernize the application code.
4. Update the delivery pipeline.
5. Prepare the rollout and release plan.
6. Execute the cutover.

Then we’d pick up the next application and start over.

## What we could take with us

We used Helm charts to give services a common way to connect to Datadog and Instana.
Once we’d worked out how to get monitoring in place, the next application could use
the same configuration pattern.

That still left a decision for every cutover. What would we look at to decide whether
it was safe to send more traffic to this application?

We used active-active cutovers, so the old and new environments could serve traffic
at the same time. A service could be up and reporting healthy on OpenShift while a
dependency it needed for a particular transaction was unavailable. That’s one reason
the dependency work came so early. It gave us a starting point for the release plan
while we still had time to do something about what we found.

I could hand the next person a Helm chart. I also wanted them to know which questions
the chart left open.

## What does “one of fourteen” tell you?

Imagine two teams finish their first migration on Friday. On Monday morning, one team
needs the person who did the move to sit down with the next developer and work out
where to begin. On the other team, that developer is already running tests against the
next application and making a list of its dependencies.

Both teams can send the same progress report.

If I’m leading that review, I want to hear from the person picking up application two.
Walk me through Monday morning. How far can you get before you need to pull someone
off application one?

With four people, that’s a question worth asking while you’re still working on the first one.
