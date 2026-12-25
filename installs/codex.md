# Second Arrow for Codex

## Install the standalone skill

From a checkout of this repository, copy the whole skill folder so Codex can read the voice and mood resources:

```shell
mkdir -p "$HOME/.agents/skills"
cp -R skills/second-arrow "$HOME/.agents/skills/"
```

For a project-only installation, copy the folder into that project's `.agents/skills/` instead. Start a new Codex session, open `/skills` in the CLI or type `$` in the composer, and select `second-arrow`. You can also type `$second-arrow` with your request. Codex can select the skill when a prompt matches its description.

## Install the plugin for per-prompt scanning

From a checkout of this repository:

```shell
codex plugin marketplace add "$PWD"
codex plugin add second-arrow@streetcoderxyz-second-arrow
```

In the desktop app, the same marketplace exposes Second Arrow in the Plugins directory. Start a new session and review and trust the bundled hook via `/hooks` in the CLI or **Settings > Hooks** in the app. The trusted `UserPromptSubmit` hook supplies a reminder to use the shared skill on each submitted prompt. The hook discards its input and leaves tone judgment to Codex.

## Voices and mood check-ins

- `$second-arrow voice` shows the current preference and the seven voices.
- `$second-arrow voice stoic` chooses a voice. Use `random` for selection by trigger or `reset` to clear the preference.
- `$second-arrow mood check` starts a check-in. Use `mood recent` or `mood patterns` with the skill to read the log.

Codex stores the voice preference and confirmed mood entries under `${CODEX_HOME:-$HOME/.codex}/second-arrow/`.

See the official guides for [building skills](https://developers.openai.com/plugins/build/skills) and [reviewing hooks](https://learn.chatgpt.com/docs/hooks).
