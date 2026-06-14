# second-arrow — Anthropic Agent Skills

The root of this repository **is** the Anthropic-compatible Agent Skills distribution. There is no separate scaffolding to install.

## Why

The Agent Skills open standard (agentskills.io) defines a skill as a directory containing `SKILL.md` with `name` + `description` YAML frontmatter. The repo's `skills/second-arrow/SKILL.md` already satisfies this spec. The `.claude-plugin/plugin.json` + `.claude-plugin/marketplace.json` files make it a Claude Code plugin, which is the canonical distribution channel for Anthropic-published skills.

There is no `npx @anthropic/skills install <name>` or `skills.anthropic.com/install <name>` convention today (May 2026). The official paths are:

- **Claude Code Plugin Marketplace** — install from inside Claude Code:
  ```
  /plugin marketplace add streetcoderxyz/second-arrow
  /plugin install second-arrow@streetcoderxyz-second-arrow
  ```
- **Anthropic-operated official marketplace** — submit at `claude.ai/settings/plugins/submit` or `platform.claude.com/plugins/submit`.
- **npm-as-source** — a marketplace can reference `{"source": "npm", "package": "@scope/second-arrow"}`. If you want this, the `package.json` at the repo root is ready.

## Standalone tarball

The `skills/second-arrow/` directory is portable as-is. You can `tar czf second-arrow.tar.gz skills/second-arrow/` and host it anywhere that supports the open Agent Skills spec.
