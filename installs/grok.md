# Second Arrow for Grok Build

From the Second Arrow checkout:

```sh
grok plugin validate .
grok plugin install "$PWD" --trust
grok plugin details second-arrow
```

Start a new session and use `/second-arrow`. If another skill owns that name, select `/second-arrow:second-arrow` from the slash menu. Grok can also select the skill when relevant.

For a project where you want a tone scan on each prompt, add this to its `AGENTS.md`:

> Before responding to each user message, load the installed Second Arrow skill and follow its routing. Keep the scan silent for ordinary task messages.

[Grok Build plugin guide](https://github.com/xai-org/grok-build/blob/main/crates/codegen/xai-grok-pager/docs/user-guide/09-plugins.md)
