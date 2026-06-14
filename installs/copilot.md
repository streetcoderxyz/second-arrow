# second-arrow — GitHub Copilot CLI

Stop shooting yourself twice. Tone-aware reframer for Copilot CLI.

## Status: partial port

The skill installs cleanly and `/second-arrow` works as a slash command, but **per-prompt automatic reframing is not available on Copilot CLI today**. See "Limitation" below.

## What you get today

- **Slash-invocable skill**: type `/second-arrow` (or any name-fragment match) to manually invoke a tone check.
- **Description-based auto-match**: Copilot's model may auto-trigger the skill when your prompt's text hints at the description. Not guaranteed per turn.
- **Seven reframe voices** (Carnegie, Stoic, Daoist, Confucian, Second Arrow, Metta, Askell), all documented inside `SKILL.md`.

## Install

```shell
# Clone the repo directly into your Copilot plugins dir
mkdir -p ~/.copilot/plugins
git clone https://github.com/streetcoderxyz/second-arrow.git \
  ~/.copilot/plugins/second-arrow
```

Restart Copilot CLI. Verify with `/second-arrow` — you should see the skill listed.

Copilot finds the root-level `plugin.json` manifest, which points at the shared `skills/` directory.

## Limitation: per-prompt scanning is not enforceable yet

Copilot CLI's `userPromptSubmitted` hook is **read-only** as of May 2026. The hook fires on every prompt and the script can log or deny, but it **cannot inject context** into the model's turn — so the second-arrow tone-scan instruction can't be added automatically before each response.

Two open GitHub issues track this:

- [github/copilot-cli#1023 — Prompt injection hooks for model](https://github.com/github/copilot-cli/issues/1023)
- [github/copilot-cli#1139 — Support injecting hook output into LLM context](https://github.com/github/copilot-cli/issues/1139)

Once either lands, this provider will be updated to ship a hook script matching the Codex and Gemini ports. Until then, the skill works manually.

## Workaround

Type `/second-arrow` before sending a hostile or self-hostile message. The skill will scan and reframe.
