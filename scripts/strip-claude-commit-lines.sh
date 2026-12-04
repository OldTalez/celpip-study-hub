#!/bin/sh
# LEARNING NOTE: filter that removes Claude attribution lines from ONE commit message (stdin -> stdout).
# Why: Board rule 8 says commits carry no Claude attribution, model name or email.
# Used by the strip-claude-commit-lines Action through `git filter-branch --msg-filter`.
grep -v -i -E '^(co-authored-by:.*(claude|anthropic)|claude-session:|.*generated (with|by) .*claude)' | sed -e :a -e '/^\n*$/{$d;N;ba' -e '}'
