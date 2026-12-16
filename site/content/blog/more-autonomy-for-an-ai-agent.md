---
title: "What would convince me to give an AI agent more autonomy?"
date: 2026-12-16
summary: "I’d let an agent read camp websites overnight. Before I let it publish a registration date, I want to see what it does when the date disappears."
tags: ["Leadership", "AgenticAI", "Evals", "Trust", "DeveloperTooling"]
keywords: ["agent-autonomy", "campfit", "kontour", "station", "verification", "human-review"]
---

I’d let an agent spend the night reading summer camp websites. I’d be a lot more
careful about letting it send a registration reminder to a parent.

Between those two jobs is a smaller decision I find more interesting. When would I
let the agent change a date in the directory without asking me first?

I build [CampFit](/projects/campfit/). I use Traverse to extract proposed changes from
camp websites and Survey to put each proposal next to the sentence it came from.
I can check a date without reopening fifty browser tabs. I’m happy to take that
time savings even if I keep every approval.

Suppose I wanted to give up some of those approvals. Here’s what I’d ask a team to
show me before I agreed.

## Which mistakes would reach a family?

I’d start with registration dates for one provider whose pages follow a consistent
format. I’d give the agent a set of past pages, keep the reviewers’ decisions out of
its input and record what it would have published. Then I’d work through the
disagreements with the person who reviews those dates.

I’d separate the cases where the agent asked for help from the ones where it went
ahead and published the wrong thing. One costs me a few minutes. The other can cost
a family a spot at camp.

Here’s a [mix-up I’ve written about before](/blog/make-agents-prove-their-facts/).

> Registration opens March 1. Camp starts June 8.

An agent can pick June 8, cite the right page and pass every check I wrote for date
formatting. I’d want to see the reminder a parent would actually get. That’s where
the three-month mistake becomes obvious.

## What happens when the date disappears?

Now replace the registration sentence with “Join the waitlist.” Leave June 8 alone.

That one edit makes a useful test. The agent should flag the old registration date
for review and leave the start of camp alone. I’d also want to know what happens to
a reminder that’s already scheduled. Correcting a row in a database won’t help the
parent if the old message still goes out.

Anthropic’s [guide to evaluating agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)
draws a useful distinction between what an agent did during a run and the state it
left behind. For this decision I’d check the reminder queue.

## How long is a passing test good for?

I run into the same question in [Station](/projects/station/), the workspace I’m
building at [Kontour AI](/projects/kontour/) for working with coding agents.

Say an agent fixes a calculation, runs the tests, spots another problem and edits
the calculation again. It opens a pull request with a passing test result. Can it
skip the next ten-minute test run?

When I test Station itself, I [record which files the checks ran against](/blog/which-code-did-the-tests-run-against/).
After the second edit, the passing result belongs to an earlier version of the files,
even if the Git commit is identical.
I’d let software make the call to rerun those tests. I’d want much stronger evidence
before letting it merge the change.

## The permission I’d grant first

If the trial went well, I’d let the agent update registration dates for that one
provider in a small batch. I’d review the changes before any reminders went out.
I’d also make sure I could find every reminder affected by a bad date and stop it.

That’s the conversation I want to have when a team asks for more autonomy. Pick one
decision a person makes today. Show me a case the agent got right, one it had the
sense to leave alone and what we can still undo if it gets the next one wrong.

For CampFit, I’m willing to be the first person who gets a bad reminder.
I’d like to keep it that way while I’m learning where the agent makes mistakes.
