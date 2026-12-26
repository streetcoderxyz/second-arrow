# Second Arrow for Google Antigravity

## Install from a checkout

Run these commands from the Second Arrow repository root:

```shell
agy plugin validate .
agy plugin install "$PWD"
agy plugin list --json
```

Look for an enabled `second-arrow` plugin with the shared skill and always-on rule. Antigravity validation can warn about the root `plugin.json` and the `commands/` directory. These files support other agents.

For a workspace-only install in the Antigravity App or IDE, place the Second Arrow checkout in `.agents/plugins/second-arrow/` under the workspace root. For a global desktop install, place it in `~/.gemini/config/plugins/second-arrow/`. Keep the whole plugin directory, including the hidden manifest directory, `skills/`, and `rules/`.

## Use the plugin

Start a new conversation with the plugin enabled. An always-on rule asks the agent to load Second Arrow and apply its tone routing before responding. The scan is model-driven and runs without a shell hook.

- `/second-arrow` invokes the skill directly.
- `/second-arrow voice` lists voices and shows the current choice. Use `/second-arrow voice metta` to choose Metta for this conversation or `/second-arrow voice reset` to restore the default.
- `/second-arrow mood check` starts a check-in. Confirm the preview to append an entry to `~/.gemini/second-arrow/mood.md`. Ask for `mood recent` or `mood patterns` to review saved entries.

[Google Antigravity plugin documentation](https://antigravity.google/docs/plugins/)
