---
title: "Which code did the tests run against?"
date: 2026-12-15
summary: "Two test runs can share a Git commit and check different code. Here’s how Station decides when an earlier result still counts."
tags: ["DeveloperTooling", "Testing", "Git", "Builder", "Ops"]
keywords: ["station", "kontour", "verification", "workspace", "git", "test-results"]
links:
  - label: "Station verification receipts"
    url: "https://github.com/kontourai/station/blob/main/docs/reference/verification-receipts.md"
    type: "docs"
  - label: "Station project"
    url: "/projects/station/"
    type: "case-study"
---

Imagine a test suite takes ten minutes. I start it, spot a bug in a parser and fix it while
the tests run. Nine minutes later the suite passes.

Did it test my fix?

Maybe. The test runner could have imported the parser before I saved it. It could have loaded
the file afterward. Asking Git for the current commit gives me the same answer either way.
I haven’t committed anything.

This is a particularly easy mistake to make when an agent is editing files in one pane and
a check is running in another. I want to reuse expensive test results. I also want to know
when I’ve lost the right to reuse one.

## A small experiment

Take a clean repository and print the current commit. Change a line in a tracked file and run
the same command again. Then add a new test file.

```sh
git rev-parse HEAD
git diff HEAD
git ls-files --others --exclude-standard
```

The first command gives the same identifier throughout. The second shows the edit and
misses the new file. The third picks up that new test. Even that last command only gives
file names. Change the contents of the new test and the list looks identical.

## What Station records

When we test [Station](/projects/station/) itself, we keep a record of each verification run called a receipt.
The checks we run on Station’s own code identify the commit **and** compute a digest that
includes the tracked changes and untracked regular files. The check being requested and
its toolchain also matter.

Say I add a regression test after a successful run. The old receipt still tells me something
useful about the earlier code. Its workspace digest no longer matches, so the next check
has to run again. That’s a cost I can explain to the person waiting for it.

## The awkward case is a file changing mid-run

Comparing two snapshots can tell me the workspace moved. It can’t tell me which version
each test read. Even matching snapshots can miss an edit that was undone between them.

Station’s [receipt format](https://github.com/kontourai/station/blob/main/docs/reference/verification-receipts.md)
has an explicit way to mark an indeterminate result. The static check exits unsuccessfully
in that case. If I’m reviewing the change, I want to know whether to investigate a failing
assertion or rerun against a quiet workspace. Those are very different next steps.

For a small change I’d happily run the tests again. The interesting design question comes
when the check is slow enough that people start asking whether they can skip it. That’s when
I want the answer to come from a comparison they can inspect.
