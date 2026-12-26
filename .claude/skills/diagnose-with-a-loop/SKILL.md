---
name: diagnose-with-a-loop
description: Debug a failure or a claim that something worked by building a repeatable pass/fail check first. Use when something is broken, slow, or when an agent says it did something and the result is in doubt.
---

# Diagnose with a loop

Purpose: stop guessing. A check that fails on this exact problem lets anyone see whether a fix worked. Adapted in idea from Matt Pocock's `diagnosing-bugs` skill (MIT; method only, nothing installed).

## Steps
1. **Build the loop first.** One command that fails when the problem is present and passes when it is not: a test, a script, a saved example diffed against a snapshot. It must be repeatable and fast. Do not form a theory by reading code until this exists.
2. **No loop possible?** Stop. List what you tried, and ask for what is missing (access, a log, a sample). Do not guess.
3. **Reproduce the right problem.** Confirm the loop shows what the Board described, not something nearby. Write down the exact symptom.
4. **Shrink it.** Remove inputs and steps one at a time, re-running the loop after each, until every remaining part is needed.
5. **Rank 3 to 5 causes.** Each as "if X is the cause, changing Y will make it go away". Show the list to the Board before testing when they are available.
6. **Test one cause at a time.** Tag every temporary debug line with a unique marker (for example `[DEBUG-a4f2]`) so cleanup is one search.
7. **Fix with a test.** Make the shrunk example a failing test, confirm it fails, apply the fix, confirm it passes, then re-run the original loop.
8. **Clean up.** The original problem no longer reproduces; the test passes; every marker is gone; throwaway files removed; the confirmed cause is written in the report.

## When an agent claims it did something
Treat the claim as a symptom. The loop is a check on the evidence: does the file exist, does the log show the call, does the output match what was expected before the run. Report what was checked and what was not.

## Limits
- Two failed fixes in a row: stop and change approach, then report to the CEO.
- Never include secrets or Loblaw specifics in logs or reports; redact before pasting.

Related: [[Company/Hubs/second-brain-map]]
