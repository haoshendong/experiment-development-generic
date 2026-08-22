#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const target = process.argv[2] || path.join(process.env.CODEX_HOME || path.join(process.env.HOME || process.cwd(), '.codex'), 'skills', 'experiment-development-generic');
const source = path.resolve(__dirname, '..');

fs.mkdirSync(target, { recursive: true });
for (const entry of ['SKILL.md', 'references', 'agents']) {
  fs.cpSync(path.join(source, entry), path.join(target, entry), { recursive: true });
}
console.log(`Installed experiment-development-generic to ${target}`);
