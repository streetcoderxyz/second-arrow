#!/usr/bin/env bash
# second-arrow tone-gate hook for Codex CLI.
#
# Reads the UserPromptSubmit JSON event from stdin and emits an
# `additionalContext` instruction to use the installed skill.

set -eu

cat >/dev/null 2>&1 || true

cat <<'JSON'
{
  "hookSpecificOutput": {
    "hookEventName": "UserPromptSubmit",
    "additionalContext": "Use the installed $second-arrow skill for this user prompt. Load its SKILL.md from the available skills and follow its routing for voice settings, mood check-ins, or a quiet tone scan before responding."
  }
}
JSON
