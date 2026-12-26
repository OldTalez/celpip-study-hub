---
name: vertical-slice-tickets
description: Break an approved plan into small end-to-end tickets with blocking order. Use when a build task is larger than one staff turn or touches more than one layer (data, logic, screen).
---

# Vertical-slice tickets

Purpose: each ticket delivers something the Board can see working, and fits in one fresh working session. Adapted in idea from Matt Pocock's `to-tickets` and `tdd` skills (MIT; method only, nothing installed).

## Rules for a ticket
- **End to end.** It cuts a narrow path through every layer it needs (data, logic, screen, test). A ticket that finishes only one layer is not allowed.
- **Demoable.** The Board or Inyene can run it or look at it and check it by its own acceptance criteria. "Checked by a script only" is not enough when a screen is involved.
- **Small.** It fits in one staff member's turn with fresh context. If not, split it. For app builds, one area per ticket (for example: wide-screen navigation; phone navigation; one panel or setting). T-033 Turn A and B1a each tried several areas at once and both hit the 40-turn limit before committing (2026-11-05).
- **Ordered.** Each ticket names the tickets that block it ("None" if it can start now). Shared groundwork (auth, schema, settings) is its own first ticket.
- **Described by behaviour,** not by file paths or code, which go stale.

## Demo slice first (Board, 2026-11-05)
When the plan changes anything visual or interactive (design, animation, layout, new screens, new controls), the first ticket is a **demo slice**: one self-contained demo page, tested in a browser, published privately for the Board, with side-by-side variants when there is a choice. Every build ticket for that change is blocked by "Board approved the demo". The demo's numbers (timings, thresholds, sizes) carry into the build and win over an older spec. Text-only, data-only or behind-the-scenes fixes need no demo; if unsure, ask the Board. Full method: [[Knowledge/Operations/demo-first]].

## Wide mechanical changes
A change that touches many places at once (a rename, a settings move) cannot be a slice. Use three tickets: add the new form beside the old; move callers in batches; remove the old form once nothing uses it.

## Steps
1. Read the approved plan. Do not start without one.
2. Draft the tickets. For each: title, what to build, blocked by, acceptance checks written as yes/no items.
3. Show the numbered list to the Board with the blocking order. Ask whether the sizes are right and whether any should merge or split. Repeat until approved.
4. Record approved tickets in `Company/TASKS.md` (Mfon files them). Staff start only the tickets whose blockers are done.

## Tests inside a slice
Agree the test points with the Board or the plan before writing tests. Write one failing test, then the code that passes it, then repeat. Expected values come from a spec or a known-good example, never from the code's own calculation.

## Limits
Hard constraints in `CLAUDE.md` apply to every ticket. Anything that leaves this machine needs the Board's approval inside the ticket itself.

Related: [[Company/Hubs/second-brain-map]]
