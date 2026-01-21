# skill-mcp

MCP server that automatically exposes Claude Code skills as tools.

## Features

- Automatically discovers skills in `.claude/skills/` directory
- Parses SKILL.md files (YAML frontmatter + Markdown instructions)
- Dynamically registers each skill as an MCP tool
- Simple setup with example skills included
- Minimal dependencies, focused implementation

## Quick Start

```bash
# 1. Clone repository
git clone https://github.com/yourusername/skill-mcp.git
cd skill-mcp

# 2. Install dependencies
npm install

# 3. Build
npm run build

# 4. Test locally (optional)
npm start
```

## Claude Code Integration

Add the MCP server to Claude Code:

```bash
claude mcp add skills node /absolute/path/to/skill-mcp/dist/index.js
```

**Important**: Replace `/absolute/path/to/skill-mcp` with the actual absolute path to your skill-mcp directory.

After adding, skills will be available as tools with the `skills_` prefix (e.g., `skills_hello-world`).

Verify the server is running:
```bash
claude mcp list
```

You should see:
```
skills: node /path/to/skill-mcp/dist/index.js - ✓ Connected
```

## Adding Custom Skills

1. Create a new directory in `.claude/skills/`:
```bash
mkdir .claude/skills/my-skill
```

2. Create `SKILL.md` with YAML frontmatter:
```markdown
---
name: my-skill
description: Description of what this skill does and when to use it
---

# Instructions

Your skill instructions in Markdown format...
```

3. Rebuild:
```bash
npm run build
```

The MCP server will automatically reload the new skills.

## How It Works

1. **Skill Discovery**: Scans `.claude/skills/` for directories containing `SKILL.md` files
2. **YAML Parsing**: Extracts `name` and `description` from YAML frontmatter using `gray-matter`
3. **Tool Registration**: Registers each skill as an MCP tool named `skills_{name}`
4. **Tool Invocation**: Returns the skill's instructions when the tool is called
5. **Claude Execution**: Claude interprets and executes the skill instructions

## Project Structure

```
skill-mcp/
├── .claude/
│   └── skills/           # Skills directory
│       └── hello-world/  # Example skill
├── src/
│   ├── index.ts         # Entry point + MCP server initialization
│   ├── skills.ts        # Skill loading and registration
│   └── types.ts         # TypeScript type definitions
├── package.json
└── tsconfig.json
```

## Example Skill

The repository includes a minimal example skill:

### hello-world
Demonstrates the basic SKILL.md format. Use as a template for creating your own skills.

## Development

```bash
# Install dependencies
npm install

# Development mode (watch for changes)
npm run dev

# Build
npm run build

# Run built version
npm start
```

## Requirements

- Node.js >= 18.0.0
- Claude Code (for integration)

## Dependencies

- `@modelcontextprotocol/sdk` - MCP SDK for TypeScript
- `zod` - Schema validation (peer dependency)
- `gray-matter` - YAML frontmatter parsing

## Troubleshooting

### Skills not loading

Check console output when starting the server:
```bash
npm start
```

Look for messages like:
- `✓ Loaded skill: skill-name`
- `✓ Registered tool: skills_skill-name`

### SKILL.md format errors

Ensure your SKILL.md has valid YAML frontmatter:
```markdown
---
name: my-skill
description: My skill description
---

Instructions here...
```

### Tools not available in Claude Code

1. Check the MCP server is connected:
   ```bash
   claude mcp list
   ```
2. Verify the absolute path to `dist/index.js` is correct
3. Restart Claude Code or reload the window
4. Check the MCP server logs for errors

## License

MIT

## Sources

- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)
- [Anthropic Skills Repository](https://github.com/anthropics/skills)
- [MCP Documentation](https://modelcontextprotocol.io)
