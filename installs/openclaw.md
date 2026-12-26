# Second Arrow for OpenClaw

Run this from the Second Arrow checkout on the Gateway host:

```sh
openclaw plugins install "$PWD"
openclaw plugins inspect second-arrow
openclaw skills info second-arrow
```

OpenClaw loads Second Arrow as a compatible bundle. Start a new conversation and type `/skill second-arrow` or select the skill in the picker. OpenClaw can also select it when relevant.

For a skill-only install, run `openclaw skills install ./skills/second-arrow` from the checkout. For mood history, provide a private log path in a private conversation.

[OpenClaw plugin bundles](https://docs.openclaw.ai/plugins/bundles)
