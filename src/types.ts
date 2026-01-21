/**
 * Skill metadata from YAML frontmatter
 */
export interface SkillMetadata {
  name: string;
  description: string;
}

/**
 * Parsed skill with metadata and instructions
 */
export interface Skill {
  name: string;
  description: string;
  instructions: string;  // Markdown content (excluding YAML frontmatter)
}
