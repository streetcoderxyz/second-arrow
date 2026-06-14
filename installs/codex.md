# second-arrow — Codex CLI / Codex app

Stop shooting yourself twice. Tone-scanning reframer for Codex CLI and the Codex desktop app.

## What you get

- **Per-prompt tone scan** via a `UserPromptSubmit` hook. Fires on every user turn before the model responds.
- **Seven reframe voices** (Carnegie, Stoic, Daoist, Confucian, Second Arrow, Metta, Askell).
- **`/voice` slash command** (via the canonical `commands/voice.md`).
- **Mood scale** at session-end cues.

## Install

```shell
# Clone the repo directly into your Codex plugins dir
mkdir -p ~/.codex/plugins
git clone https://github.com/streetcoderxyz/second-arrow.git \
  ~/.codex/plugins/second-arrow

# Enable plugin-bundled hooks in Codex config.
# Edit ~/.codex/config.toml and add (or update):
#
#   [features]
#   plugin_hooks = true
```

Restart Codex CLI. Verify with `/voice` — you should see the picker.

## How it works

Codex finds `.codex-plugin/plugin.json` at the plugin root. The manifest points at the shared `./skills/` directory (canonical) and `./hooks/codex.json` (which wires `UserPromptSubmit` → `hooks/codex-tone-gate.sh`).

The hook script emits a thin `additionalContext` instruction that points the model at `skills/second-arrow/SKILL.md`. The model does the tone judgment — the hook just guarantees the skill is consulted on every turn.

## Why `plugin_hooks = true` is required

Codex disables plugin-bundled hooks by default for safety. Setting `[features] plugin_hooks = true` in `~/.codex/config.toml` opts you in. Only enable plugins you trust.
