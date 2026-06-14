# second-arrow — Gemini CLI

Stop shooting yourself twice. Tone-scanning reframer packaged as a Gemini CLI extension.

## What you get

- **Per-prompt tone scan** via a `BeforeAgent` hook. Fires on every user turn before the agent plans.
- **Seven reframe voices** (Carnegie, Stoic, Daoist, Confucian, Second Arrow, Metta, Askell).
- **`/voice:voice` slash command** (Gemini's `commands/<group>/<name>.toml` format).
- **Mood scale** at session-end cues.

## Install

### Step 1: install the extension

```shell
# Preferred (when supported)
gemini extensions install https://github.com/streetcoderxyz/second-arrow

# Or manually
mkdir -p ~/.gemini/extensions
git clone https://github.com/streetcoderxyz/second-arrow.git \
  ~/.gemini/extensions/second-arrow
```

### Step 2: register the per-prompt hook

Gemini hooks live in `~/.gemini/settings.json`, not the extension manifest. Merge the snippet at `.gemini/settings.snippet.json` into your settings:

```jsonc
// ~/.gemini/settings.json
{
  "hooks": {
    "BeforeAgent": [
      {
        "matcher": "*",
        "hooks": [
          {
            "name": "second-arrow-tone-gate",
            "type": "command",
            "command": "~/.gemini/extensions/second-arrow/hooks/gemini-tone-gate.sh",
            "timeout": 5000
          }
        ]
      }
    ]
  }
}
```

Restart Gemini CLI. Verify with `/voice:voice` — you should see the picker.

## How it works

Gemini finds `gemini-extension.json` at the extension root, then auto-discovers `skills/second-arrow/SKILL.md` and `commands/voice/voice.toml`. The `BeforeAgent` hook (registered in your settings) fires on every user turn and emits a thin `additionalContext` instruction pointing the model at the skill. The model does the tone judgment.
