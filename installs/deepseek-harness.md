# Second Arrow for DeepSeek Harness

With `dsh` and `pnpm` installed, run this from the Second Arrow checkout:

```sh
dsh plugin --profile web add "$PWD"
dsh --profile web --dump-config
```

Replace `web` with the profile you use. Restart Harness with that profile and choose `/second-arrow` in the composer. The bundle registers the shared skill for manual invocation and model selection.

For a skill-only install, copy `skills/second-arrow/` in full into `.dsh/skills/` in your project or into `skills/` under your Harness home directory (`~/.dsh/` by default). Start a new session to pick it up.

[DeepSeek Harness bundle installation](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/develop/basic/publish.md)
