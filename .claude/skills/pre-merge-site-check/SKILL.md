---
name: "pre-merge-site-check"
description: "Use right before merging a site PR or promoting staged to production: confirm the staged build works and is safe to ship."
---

# Pre-merge site check

Run this right before a site PR is merged or staged is promoted to production. It checks that the build is ready to ship. For a first-timer walkthrough of a product, use the first-timer-walkthrough skill instead.

## Checks
1. Staged deploy is up and shows the 'Staged copy' banner; fake data only.
2. Tests and PR checks pass. If any are red, say why (e.g. missing secret) and don't merge.
3. Smoke check on staged: main pages load, sign-in works, main task completes, no console errors, phone and desktop widths.
4. Links and assets: no broken links, images or 404s.
5. Data safety: if there's a migration, a D1 export/backup exists first; rollback steps are written down.
6. Repo hygiene: commits end with a sentence on what each agent did, no Claude footer or co-author lines, LEARNING-GUIDE.md updated if code changed, code comments follow the learner rule.

## Report
Each check as pass / fail / not tested (with reason), FACT/DECISION tags, a runnable BAR, and Where to find it (vault path + localhost:27183 link). Merge only on the Board's go.

## Rules
- Maker is not checker: someone other than the builder runs these checks.
- Never test on production or with real personal data.