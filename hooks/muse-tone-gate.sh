#!/bin/sh

cat >/dev/null

cat <<'JSON'
{
  "hookSpecificOutput": {
    "hookEventName": "UserPromptSubmit",
    "additionalContext": "Load the installed Second Arrow skill (second-arrow:second-arrow) if it is not already active. Follow its routing for voice settings, mood check-ins, or a quiet tone scan before responding."
  }
}
JSON
