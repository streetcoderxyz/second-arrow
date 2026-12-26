# Second Arrow for Hermes Agent

Install and enable the plugin with Hermes:

```sh
hermes plugins install streetcoderxyz/second-arrow
hermes plugins enable second-arrow
hermes plugins list
```

To install a committed local checkout, pass its absolute `file://` URL instead of the GitHub shorthand. To use uncommitted changes, copy `plugin.yaml`, `__init__.py`, and the full `skills/` directory into a new `plugins/second-arrow/` directory under your Hermes profile directory, then enable the plugin.

Start a fresh session after enabling the plugin. Restart the gateway if you use one. The hook asks Hermes to apply the shared skill before each turn. To invoke it explicitly, ask Hermes to load `second-arrow:second-arrow` with `skill_view`. Try “Use Second Arrow and list the voices” or “Use Second Arrow for a mood check.”

The hook returns a fixed reminder. Voice choices apply to the current conversation, and saving a mood entry requires confirmation.

[Hermes Agent plugin guide](https://hermesagent.com/docs/user-guide/features/plugins)
