# Voice settings in Codex

Use `${CODEX_HOME:-$HOME/.codex}/second-arrow/voice` for the Codex preference. The file holds one lowercase value. Treat a missing or invalid value as unconfigured. Use the preference for reframes and praise as described in `SKILL.md`.

- `$second-arrow voice` shows the current preference and lists the available choices. Let the user reply with a choice in chat.
- `$second-arrow voice <name>` accepts `carnegie`, `stoic`, `daoist`, `confucian`, `second-arrow`, `metta`, or `askell`, case-insensitively. Create the parent directory if needed and save the normalized name.
- `$second-arrow voice random` saves `random`. With this setting, choose a voice by trigger. Use Second Arrow for self-hostility, Carnegie for personal hostility, Stoic for blame-apology drift, and Metta for praise.
- `$second-arrow voice reset` removes the preference file and restores the skill's unconfigured behavior.

For invalid input, list the available choices and leave the preference as it was. Confirm changes after they succeed. If Codex cannot write to its home directory, explain that the choice could not be saved and can be used for the current conversation.
