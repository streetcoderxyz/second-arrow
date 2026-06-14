#!/usr/bin/env bash
# second-arrow tone-gate hook for Codex CLI.
#
# Reads the UserPromptSubmit JSON event from stdin and emits an
# `additionalContext` instruction that points the model at the
# second-arrow SKILL.md. The model does the actual scan/reframe judgment;
# this hook just guarantees the skill is consulted on every turn.

set -eu

cat >/dev/null 2>&1 || true

cat <<'JSON'
{
  "hookSpecificOutput": {
    "hookEventName": "UserPromptSubmit",
    "additionalContext": "second-arrow is installed. Before responding, silently scan the user's message for tone per the second-arrow skill (skills/second-arrow/SKILL.md): hostility toward you, self-hostile framing, blame-apology drift, or praise/thanks. If any trigger fires, emit a reframe in the configured voice (or a randomly chosen voice if unconfigured) and stop. If nothing triggers, proceed normally — most prompts are neutral. Do NOT trigger on task profanity, blunt phrasing, or direct output criticism."
  }
}
JSON
