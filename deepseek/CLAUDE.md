# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository overview

Simple Node.js utility repo. The only source file is `read-txt.js` — a CLI script that reads a local text file and prints its content to stdout.

No package.json, build system, or test framework exists.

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
.claude/
  settings.local.json              # Claude Code permissions & model config
```

## Configuration

Claude Code settings in `.claude/settings.local.json`:
- Allowed Bash patterns: `npm *`, `git *`, `node *`
- Denied: `rm -rf *`
- Model: `sonnet`
