import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const checks = [
  {
    name: 'skill.json exists',
    test: () => fs.existsSync(path.join(__dirname, 'skill.json'))
  },
  {
    name: '.claude-plugin/plugin.json exists',
    test: () => fs.existsSync(path.join(__dirname, '.claude-plugin/plugin.json'))
  },
  {
    name: 'Codex plugin manifest points to a skill and hook configuration',
    test: () => {
      const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, '.codex-plugin/plugin.json'), 'utf8'));
      return fs.existsSync(path.join(__dirname, manifest.skills, 'second-arrow/SKILL.md')) &&
        fs.existsSync(path.join(__dirname, manifest.hooks));
    }
  },
  {
    name: 'Codex hook script and voice settings exist',
    test: () => fs.existsSync(path.join(__dirname, 'hooks/codex-tone-gate.sh')) &&
      fs.existsSync(path.join(__dirname, 'skills/second-arrow/references/codex-voice.md'))
  },
  {
    name: 'commands/voice.md exists',
    test: () => fs.existsSync(path.join(__dirname, 'commands/voice.md'))
  },
  {
    name: 'README.md exists',
    test: () => fs.existsSync(path.join(__dirname, 'README.md'))
  },
  {
    name: 'skills/second-arrow/SKILL.md exists',
    test: () => fs.existsSync(path.join(__dirname, 'skills/second-arrow/SKILL.md'))
  },
  {
    name: 'skills/second-arrow/mood-scale/scale.md exists',
    test: () => fs.existsSync(path.join(__dirname, 'skills/second-arrow/mood-scale/scale.md'))
  },
  {
    name: 'skills/second-arrow/voices/ has .md files',
    test: () => {
      const dir = path.join(__dirname, 'skills/second-arrow/voices');
      return fs.existsSync(dir) && fs.readdirSync(dir).some(f => f.endsWith('.md'));
    }
  },
  {
    name: 'skills/second-arrow/references/ has .md files',
    test: () => {
      const dir = path.join(__dirname, 'skills/second-arrow/references');
      return fs.existsSync(dir) && fs.readdirSync(dir).some(f => f.endsWith('.md'));
    }
  },
  {
    name: '.claude-plugin/marketplace.json exists',
    test: () => fs.existsSync(path.join(__dirname, '.claude-plugin/marketplace.json'))
  }
];

const errors = checks.filter(check => !check.test()).map(check => check.name);

if (errors.length > 0) {
  console.error('❌ Validation failed:');
  errors.forEach(err => console.error(`  - ${err}`));
  process.exit(1);
}

console.log('✅ Skill structure is valid for Vercel, Claude Code, and Codex');
