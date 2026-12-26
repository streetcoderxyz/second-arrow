import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const packageManifest = JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf8'));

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
    name: 'Antigravity plugin manifest, shared skill, and always-on rule are available',
    test: () => {
      const manifestPath = path.join(__dirname, '.antigravity-plugin/plugin.json');
      const rulePath = path.join(__dirname, 'rules/second-arrow.md');
      if (!fs.existsSync(manifestPath) || !fs.existsSync(rulePath)) {
        return false;
      }

      const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
      const rule = fs.readFileSync(rulePath, 'utf8');
      return manifest.name === 'second-arrow' &&
        manifest.version === packageManifest.version &&
        /^---\r?\ntrigger: always_on\r?\n---/.test(rule) &&
        fs.existsSync(path.join(__dirname, 'skills/second-arrow/SKILL.md'));
    }
  },
  {
    name: 'Muse plugin declares the shared skill and prompt hook',
    test: () => {
      const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, '.muse-plugin/plugin.json'), 'utf8'));
      const [skill] = manifest.capabilities.skills;
      const [hook] = manifest.capabilities.hooks;
      return manifest.version === packageManifest.version &&
        skill.path === 'skills/second-arrow/SKILL.md' &&
        fs.existsSync(path.join(__dirname, skill.path)) &&
        hook.event === 'UserPromptSubmit' &&
        fs.existsSync(path.join(__dirname, hook.command[1]));
    }
  },
  {
    name: 'Hermes Agent plugin manifest and entry point are available',
    test: () => fs.existsSync(path.join(__dirname, 'plugin.yaml')) &&
      fs.existsSync(path.join(__dirname, '__init__.py'))
  },
  {
    name: 'DeepSeek Harness bundle declares its patch and provider',
    test: () => fs.existsSync(path.join(__dirname, packageManifest.dsh.bundle.patch)) &&
      fs.existsSync(path.join(__dirname, packageManifest.main))
  },
  {
    name: 'Grok Build root manifest points to the shared skill',
    test: () => {
      const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, 'plugin.json'), 'utf8'));
      return manifest.name === 'second-arrow' &&
        manifest.version === packageManifest.version &&
        manifest.skills.some(root => fs.existsSync(path.join(__dirname, root, 'second-arrow/SKILL.md')));
    }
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

console.log('✅ Second Arrow package structure is valid');
