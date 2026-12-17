# .claude/

**Purpose:** Claude Code project configuration: subagents (`agents/`) and slash commands (`commands/`).
Every `.md` file in `commands/` becomes a command, so this README lives here instead.


**commands/:** project slash commands for Claude Code. Each `<name>.md` becomes `/<name>`. `$ARGUMENTS` is whatever is typed after the command.

| Command | What it does |
|---|---|
| `/explore <url>` | Exploratory session (`ptai-explorer`), findings written to the vault |
| `/new-page <Name> <route>` | Explorer → test-writer → reviewer for a new page |
| `/log-bug <summary>` | Creates the next `BUG-###` note and adds it to the board |
| `/vault-sync` | Checks the vault against the live build and content |
| `/heal [spec]` | Runs tests and sends failures to `ptai-test-healer` |
