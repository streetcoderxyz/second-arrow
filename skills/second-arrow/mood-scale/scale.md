# Mood Scale

End-of-session mood check-in. Choose the log path for the current host.

- Claude Code uses `~/.claude/mood.md`.
- Codex uses `${CODEX_HOME:-$HOME/.codex}/second-arrow/mood.md`.
- Pi uses `${PI_CODING_AGENT_DIR:-$HOME/.pi/agent}/second-arrow/mood.md`.
- Antigravity uses `~/.gemini/second-arrow/mood.md`.
- Muse Code uses `${XDG_DATA_HOME:-$HOME/.local/share}/muse/second-arrow/mood.md`.
- DeepSeek Harness uses `${DSH_HOME:-$HOME/.dsh}/second-arrow/mood.md`.
- Grok Build uses `${GROK_HOME:-$HOME/.grok}/second-arrow/mood.md`.
- In the Hermes Agent CLI, use `${HERMES_HOME:-$HOME/.hermes}/second-arrow/mood.md`. In private gateway conversations, ask for a private file path before saving or reading entries. In shared chats, keep the check-in conversational and leave mood history out of the response.
- OpenClaw uses a mood log only in a private single-user conversation. Ask for a private file path before the first save or history lookup, and reuse that path in the current conversation. In a shared chat, keep the check-in conversational and leave mood history out of the response.

Never fires in the same turn as a voice reframe.

## When to offer

Priority order:

1. **Explicit close** — "thanks, that's all," "bye," "done for now"
2. **Task-complete confirmation** — "perfect, that works" after substantive work
3. **Praise at session end** — warm thanks at a natural stopping point (takes precedence over voice response — do not also deliver a Metta reframe in this case)
4. **User-initiated** — "log my mood," "mood check"

Never offer mid-task. Never more than once per session.

## The scale

Present as plain text:

```
How are you landing?

😄 1. Great — energized, things clicked
🙂 2. Good — solid session
😐 3. Fine — neutral, got what I needed
😕 4. Meh — not quite right
😟 5. Stuck — frustrated with progress
😠 6. Rough — this was hard
😞 7. Burnt — need a real break

Tap a number, or skip.
```

## Preview before writing

Before writing to the mood log, show a one-line preview and ask for confirmation:

```
I'll log this:

YYYY-MM-DD | N [emoji] [label] | [context] | [Voice] ×N

Good to save? (Or edit the context line if it's off.)
```

Draft the context line from the session's primary task. Write to the file only after the user confirms.

Concrete example of the filled-in preview line:

```text
2026-04-27 | 2 🙂 Good | Rewrote second-arrow SKILL.md and voice files | Carnegie ×1
```

Omit the voice-picks segment entirely if no reframes happened this session:

```text
2026-04-27 | 3 😐 Fine | Debugged authentication flow
```

## Log format

Append to the host's mood log. Create the parent directory and file if needed. If the write fails, tell the user it was not saved.

```markdown
## YYYY-MM-DD

**Session:** HH:MM — HH:MM (duration)
**Score:** N [emoji] [label]
**Context:** [brief description of the session's primary task]
**Voice picks:** [Voice] ×N
**Note:**

---
```

Omit the `**Voice picks:**` line entirely if no reframes happened this session.

Example entry:

```markdown
## 2026-04-27

**Session:** 14:32 — 15:47 (1h15m)
**Score:** 2 🙂 Good
**Context:** Rewrote second-arrow SKILL.md and created voice files
**Voice picks:** Carnegie ×1
**Note:**

---
```

## Reading the log

- **`mood recent`** — summarize the last 7 days, one line per session
- **`mood patterns`** — read the full log and describe patterns. At least ~20 entries for patterns to be meaningful.

## What's never logged

- Full conversation transcripts
- The hostile messages themselves
- Anything the user did not see and approve in the preview
