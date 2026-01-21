#!/usr/bin/env node

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { loadSkills, registerSkills } from './skills.js';

async function main() {
  // Create MCP server
  const server = new McpServer(
    {
      name: 'skill-mcp-server',
      version: '1.0.0'
    },
    {
      capabilities: {
        tools: {}
      }
    }
  );

  // Load and register skills
  const baseDir = process.cwd();
  console.error('Loading skills from:', baseDir);

  const skills = await loadSkills(baseDir);
  registerSkills(server, skills);

  console.error(`\nLoaded ${skills.length} skills as MCP tools`);

  // Connect via stdio transport
  const transport = new StdioServerTransport();
  await server.connect(transport);

  console.error('skill-mcp server running on stdio\n');
}

main().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
