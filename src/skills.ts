import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import matter from 'gray-matter';
import * as fs from 'fs/promises';
import * as path from 'path';
import type { Skill } from './types.js';

/**
 * Load all skills from .claude/skills directory
 * @param baseDir Base directory (typically process.cwd())
 * @returns Array of parsed skills
 */
export async function loadSkills(baseDir: string): Promise<Skill[]> {
  const skillsPath = path.join(baseDir, '.claude', 'skills');
  const skills: Skill[] = [];

  try {
    const entries = await fs.readdir(skillsPath, { withFileTypes: true });

    for (const entry of entries) {
      if (!entry.isDirectory()) continue;

      const skillMdPath = path.join(skillsPath, entry.name, 'SKILL.md');

      try {
        const content = await fs.readFile(skillMdPath, 'utf-8');
        const { data, content: instructions } = matter(content);

        // Validate required fields
        if (!data.name || typeof data.name !== 'string') {
          console.error(`Skip ${entry.name}: missing or invalid 'name' field`);
          continue;
        }

        if (!data.description || typeof data.description !== 'string') {
          console.error(`Skip ${entry.name}: missing or invalid 'description' field`);
          continue;
        }

        skills.push({
          name: data.name,
          description: data.description,
          instructions: instructions.trim()
        });

        console.error(`✓ Loaded skill: ${data.name}`);
      } catch (err: any) {
        console.error(`Skip ${entry.name}: ${err.message}`);
      }
    }
  } catch (err: any) {
    console.error(`Skills directory not found: ${skillsPath}`);
  }

  return skills;
}

/**
 * Register all skills as MCP tools
 * @param server MCP server instance
 * @param skills Array of parsed skills
 */
export function registerSkills(server: McpServer, skills: Skill[]): void {
  for (const skill of skills) {
    const toolName = `skills_${skill.name}`;

    server.registerTool(
      toolName,
      {
        description: skill.description,
        inputSchema: undefined  // No parameters - simplest approach
      },
      async () => ({
        content: [{ type: 'text', text: skill.instructions }]
      })
    );

    console.error(`✓ Registered tool: ${toolName}`);
  }
}
