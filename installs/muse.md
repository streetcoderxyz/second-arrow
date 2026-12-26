# Second Arrow for Muse Code

From the Second Arrow checkout:

```sh
muse plugins validate .
muse plugins install .
muse plugins approve second-arrow:hook:tone-gate
```

Start a fresh session and type `/second-arrow:second-arrow`. The short form `/second-arrow` also works when the name is available. Ask it to list the voices or run a mood check.

The skill is available immediately after installation. The approved `UserPromptSubmit` hook discards its input and returns a fixed reminder to use the skill before responding. The hook requires POSIX `sh`.

[Muse plugin CLI reference](https://meta-models.github.io/muse-code-sdk/next/guides/plugins/reference/cli/)
