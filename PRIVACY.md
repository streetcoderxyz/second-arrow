# Privacy Policy

**Second Arrow** by StreetCoder

**Last updated:** 2026-12-25

## What this plugin does

Second Arrow is a skill for coding agents that coaches healthier human-AI interaction. Your assistant reads its instructions as part of the session.

## Data collection

StreetCoder receives no data from the skill. The Codex, Muse, and Hermes hooks return a fixed reminder to load the skill without inspecting the text of your prompt.

## Third-party services

Your assistant's own handling of session data is governed by its provider's privacy settings and policies.

## Data storage

When you choose a voice, Claude Code stores the preference in memory and Codex stores it in `${CODEX_HOME:-$HOME/.codex}/second-arrow/voice`. In Pi and Antigravity, the voice choice applies to the current conversation. When you confirm a mood entry, Claude Code appends it to `~/.claude/mood.md`, Codex appends it to `${CODEX_HOME:-$HOME/.codex}/second-arrow/mood.md`, Pi appends it to `${PI_CODING_AGENT_DIR:-$HOME/.pi/agent}/second-arrow/mood.md`, and Antigravity appends it to `~/.gemini/second-arrow/mood.md`. The entry contains the score, a short session summary you previewed, timing, and any reframe voices used. The skill leaves transcripts and quoted hostile messages out of that log.

In Muse Code, DeepSeek Harness, Grok Build, and OpenClaw, voice choices apply to the current conversation. Muse, Harness, and Grok store confirmed mood entries under `second-arrow/mood.md` in their user data directories. In OpenClaw, saving and reading mood entries requires a private conversation and a file path you supply.

Hermes Agent keeps voice choices in the current conversation and stores confirmed CLI mood entries under `second-arrow/mood.md` in the active profile. In private gateway conversations, it uses a file path you supply. Shared gateway conversations use conversational check-ins.

## Children's privacy

This plugin does not collect data from anyone, including children.

## Changes to this policy

If this policy changes, the update will be reflected in this file with a new "Last updated" date. Since we collect no data, changes are unlikely.

## Contact

- GitHub: https://github.com/streetcoderxyz/second-arrow
- Issues: https://github.com/streetcoderxyz/second-arrow/issues
