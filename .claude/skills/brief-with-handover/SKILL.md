---
name: brief-with-handover
description: Write a self-contained staff brief for MacKenzie Enterprise that includes a Handover line and the work-log requirement. Use whenever the CEO (Petal) delegates a task to Nsikak (Atlas), Inyene (Ledger), Usung (Compass), the Utibe (Design Director) or Mfon (Clerk).
---

# Brief with handover

Write the brief as caveman-style chat text (briefs are chat, per the charter). Staff do not see the CEO's conversation, so it must stand alone.

## Template

```
Task: <T-NNN> — <goal in one sentence>
Agent: <name>
Read: <exact input paths>. If the project has a LEARNING-GUIDE.md, list it first (orientation only; check the code before relying on it)
Write: <exact output path>
Done when: <done criteria>
Constraints: <charter and hard constraints that matter here>
Open questions: tag each one FACT or DECISION (see "Sorting rule" below). Find every FACT yourself and record its answer with the source. List only DECISIONs for the Board, as one numbered batch; each gets one or two plain-words sentences saying what the item is and why it matters, then a recommended answer (never an ID, code or count alone). After two failed fix rounds, or at the budget cap, stop and report "not finished, and why".
Handover: <current state the agent needs: Railway/production config (names only, never secrets), deployed URLs, open branches, who last touched the work, notes already written (paths)>
Report back: short, signed by name. Include: what you worked on; what you handed over and to whom (by name); notes you wrote for all agents (paths). Run the reflect step (`reflect` skill) and put its three lines in the work log. End deliverables with a Related: line of [[links]]. When your work changes the vault, commit and push it (Board, 2026-11-01) and report the pushed commit hash.
Stop and report if blocked.
```

## Pipeline order (Board approved 2026-10-25)
1. Grilling round with the Board (`grilling-rounds` skill): decisions only.
2. Petal turns the plan into slices (`vertical-slice-tickets` skill).
2a. Demo first (Board, 2026-11-05): if the change is visual or interactive, the first slice is a demo page the Board tries and approves before any build brief is sent. A build brief for such a change names the approved demo file and its commit as the target behaviour. See [[Knowledge/Operations/demo-first]].
3. One slice is built by the named agent.
4. A different agent runs the BAR (the "Done when" check) and gets only the output and the BAR.
5. The report follows [[Knowledge/claims-card]]: claims tagged, ending with Verified / Unverified / Not tested and why.

**BAR pre-check.** Before anything is built, read the BAR against the template's own required lines (the Reflect lines and the Related line, for example). A BAR must not contradict them: "the file ends with the three lists" clashes with a final Related line. Fix the BAR first. If a BAR has to be reworded after a failed check, say so, with the reason, in the Verified / Unverified / Not tested section.

## Sorting rule for open questions
- **FACT**: a file, the vault, `Company/Tools/search-notes` (via Nsikak if you have no shell), or a cited web source can answer it. Look it up, write the answer with its source, and carry on. Do not ask the Board.
- **DECISION**: money, anything leaving the machine, career claims, Loblaw items, direction, or a choice between options. Do not guess. Collect all of them into one numbered batch. Each item gets one or two plain-words sentences saying what it is and why it matters (the Board's words: "explain what the questions are"; a list of IDs, codes or counts is not an explanation), then a recommended answer worded so "yes" accepts it.
- If you cannot tell which, treat it as a DECISION and say why.
- Stop conditions: two failed fix rounds on the same problem, or the budget cap. Then stop and report "not finished, and why".

## Rules
- Never leave Handover empty. If there is no state to hand over, write "none, first task in this area".
- If another agent depends on the result (for example Inyene on a finance-app deploy), name them in the brief and in the TASKS.md entry.
- After the task, record in `Company/TASKS.md` who it went to, why, and estimate versus actual cost.
- Onboarding: when the task touches a project that has a `LEARNING-GUIDE.md` (Finance-Health, Finance Tracker, Celpip Test, pinned-tabs-everywhere), put it first in Read. It is a plain-language map, not an authority: the agent confirms anything it relies on against the code. Code changes keep the guide and the file LEARNING NOTEs current (see the Beginner comments rule in CLAUDE.md).
- No secrets, balances or Loblaw specifics in a brief.
- **Usage (2026-11-01):** weekly limit resets Thursday 4:00 a.m. (Eastern); the Board's usage page also shows a separate 5-hour session limit. At 10:40 on 2026-11-01 the weekly reading was 71% used and the app warned the limit would run out Monday evening. The next brief should open by asking the Board for the current weekly percent and keep jobs small and cheap until Thursday.
