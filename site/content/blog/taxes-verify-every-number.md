---
title: A tax workspace that won't trust a number until it's verified
date: 2026-06-30
updated: 2026-12-15
projectDate: 2026-04-20
summary: "When a corrected W-2 arrives, which calculations do I need to run again? My local tax workspace keeps the original numbers and traces what depended on them."
tags: ["Builder", "DataProvenance", "TypeScript", "MCP", "AgenticAI"]
keywords: ["taxes", "provenance", "verification", "mcp", "trust", "local-first", "kontourai"]
showTableOfContents: true
---

Say I’ve finished estimating my taxes when a corrected W-2 arrives. The wages are the
same. The federal withholding changed. I want to know which numbers in my estimate just
went stale.

I could replace the old PDF and run everything again. That would give me a new estimate.
I’d still have to open both forms to explain why the total moved.

## Keep both copies

In my [tax workspace](/projects/tax-workspace/), the parser records the value of each box
along with the document it came from. So now I have two answers for box 2, federal income
tax withheld. They disagree. That’s useful information, and I want it on screen.

The workspace uses source precedence and confidence to suggest a value. When the answer is
unambiguous, the system can verify it automatically. Competing candidates or a
medium-confidence result require a decision from me. Only verified values go into the
calculation.

In this example I can check the correction, accept the new amount and still see what
the original said.

## Follow the correction

A calculation keeps links to the facts it used. Starting from the superseded amount,
the workspace can flag calculations that need another run. Starting from the new total,
I can follow those same links back to a particular box on a particular form.

There’s another source of changes that’s easy to overlook. My documents can stay exactly
the same while I fix a tax rule. I keep citations to the IRS and Colorado publications
for brackets, thresholds and deductions. If a newly parsed figure conflicts with one
already on file, I get a chance to look at the publication and the change history.

## Where an agent fits

The form parsers are deterministic. I exposed the workflow through
[Model Context Protocol](https://modelcontextprotocol.io/) tools so an agent can help
work through the documents. It encounters the same unresolved box 2 that I do. It can’t
use either amount in a calculation while the conflict is open.

I run this locally for my own federal and Colorado taxes. The question I want it to
answer at the end of the evening is mundane. Why is the estimate different from the
one I wrote down this morning?
