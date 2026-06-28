# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository overview

This is a simple Node.js utility repo. The only source file is `read-txt.js` — a CLI script that reads a local text file and prints its content to stdout.

No package.json, build system, or test framework exists yet.

## Commands

```bash
# Run with a file path argument
node read-txt.js path/to/file.txt

# Run with default path (./example.txt)
node read-txt.js
```

## Project layout

```
read-txt.js                        # Main (and only) script
deepseek/
  .claude/
    settings.local.json            # Claude Code permissions & model config
    Claude.md                      # Boilerplate template (does NOT reflect actual repo)
```

The `deepseek/` directory holds Claude Code configuration. The `Claude.md` inside it is a stale Next.js/Prisma template — ignore it.

## Configuration

Claude Code settings live in `deepseek/.claude/settings.local.json`:
- Allowed Bash patterns: `npm *`, `git *`, `node *`
- Denied: `rm -rf *`
- Model: `sonnet`
