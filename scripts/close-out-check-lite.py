#!/usr/bin/env python3
# LEARNING NOTE: lighter end-of-task check copied into every non-vault repo by sync-cloud-rules.
# Why: stand-alone sessions in other repos were invisible and sat blocked (Board, 2026-12-06). This checks only
# what every repo needs: nothing uncommitted, nothing unpushed, no Claude attribution lines in new commits.
# Exit 0 = fine, exit 2 = problem on stderr (a Claude Code Stop hook feeds exit 2 back to the agent).
import json, subprocess, sys

def git(*a):
    r = subprocess.run(["git", *a], capture_output=True, text=True)
    return r.stdout.strip() if r.returncode == 0 else ""

if not sys.stdin.isatty():
    try:
        if json.loads(sys.stdin.read() or "{}").get("stop_hook_active"): sys.exit(0)  # never block twice in a row
    except Exception: pass

problems = []
dirty = git("status", "--porcelain").splitlines()
if dirty: problems.append(f"{len(dirty)} uncommitted file(s): commit with an 'Agent: <Name>' last line, then push your branch")
ahead = git("rev-list", "--count", "@{u}..HEAD")
if ahead not in ("", "0"): problems.append(f"{ahead} commit(s) not pushed yet")
base = "origin/main" if git("rev-parse", "--verify", "origin/main") else ("origin/master" if git("rev-parse", "--verify", "origin/master") else "")
if base:
    msgs = git("log", "--format=%B", f"{base}..HEAD")
    for bad in ("Co-Authored-By: Claude", "Claude-Session:", "Generated with"):
        if bad in msgs: problems.append(f"a new commit message contains '{bad}': Board hard rule, no Claude lines on GitHub")
if problems:
    print("close-out check failed:\n- " + "\n- ".join(problems), file=sys.stderr)
    sys.exit(2)
print("close-out check passed")
