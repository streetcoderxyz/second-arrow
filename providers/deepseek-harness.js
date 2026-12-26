import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const name = 'second-arrow';
export const inject = ['skills'];

export function apply(ctx) {
  const skillDirectory = new URL('../skills/second-arrow/', import.meta.url);
  const skillPath = fileURLToPath(new URL('SKILL.md', skillDirectory));
  const markdown = readFileSync(skillPath, 'utf8');
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(markdown);
  const description = frontmatter?.[1].match(/^description: (.+)$/m)?.[1];
  if (!description) {
    throw new Error('Second Arrow SKILL.md requires a single-line description');
  }

  ctx.skills.register({
    name,
    description,
    source: 'runtime',
    content: markdown.slice(frontmatter[0].length),
    path: skillPath,
    resourceBase: { kind: 'directory', path: fileURLToPath(skillDirectory) }
  });
}
