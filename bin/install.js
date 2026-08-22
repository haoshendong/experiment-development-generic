#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const source = path.resolve(__dirname, '..');
const skillsRoot = path.join(
  process.env.CODEX_HOME || path.join(process.env.HOME || process.cwd(), '.codex'),
  'skills',
);
const legacyTarget = path.join(skillsRoot, 'experiment-development-generic');
const target = path.resolve(process.argv[2] || path.join(skillsRoot, 'experiment-development'));

if (target === path.resolve(legacyTarget)) {
  console.warn(`Warning: legacy skill directory exists at ${legacyTarget}; it is not overwritten or removed.`);
  process.exitCode = 1;
  return;
}

if (fs.existsSync(legacyTarget)) {
  console.warn(`Warning: legacy skill directory exists at ${legacyTarget}; it is not overwritten or removed.`);
}

fs.mkdirSync(target, { recursive: true });
for (const entry of ['SKILL.md', 'references', 'agents']) {
  fs.cpSync(path.join(source, entry), path.join(target, entry), { recursive: true });
}
console.log(`Installed experiment-development to ${target}`);
