// Checks every projects/<slug>/project.md: front matter shape, referenced files, and site-level rules.
// Run with `npm run validate`.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { project } from './schema.mjs';

const root = new URL('../projects/', import.meta.url).pathname;
const errors = [];
const heroMain = [];

for (const slug of readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort()) {
  const fail = (message) => errors.push(`${slug}: ${message}`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) fail('folder name must be lowercase-kebab-case');

  const file = join(root, slug, 'project.md');
  if (!existsSync(file)) {
    fail('missing project.md');
    continue;
  }

  const match = readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) {
    fail('project.md must start with a --- front matter block');
    continue;
  }

  let data;
  try {
    data = parse(match[1]);
  } catch (error) {
    fail(`invalid YAML: ${error.message}`);
    continue;
  }

  const result = project.safeParse(data);
  if (!result.success) {
    for (const issue of result.error.issues) fail(`${issue.path.join('.') || '(root)'}: ${issue.message}`);
    continue;
  }

  const p = result.data;
  for (const ref of [p.icon, p.cover, ...p.gallery.map((g) => g.src)].filter(Boolean)) {
    if (!existsSync(join(root, slug, ref))) fail(`file not found: ${ref}`);
  }
  if (p.sites.owl && !p.cover && p.sites.owl.section !== 'open-source') fail('Owl Media cards need a cover image');
  if (p.sites.owl?.hero && !p.cover) fail('hero projects need a cover image');
  if (p.published && p.sites.owl?.published !== false && p.sites.owl?.hero === 'main') heroMain.push(slug);
}

if (heroMain.length > 1) errors.push(`only one published project can be the Owl Media hero "main": ${heroMain.join(', ')}`);

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s):\n  ${errors.join('\n  ')}`);
  process.exit(1);
}
console.log('✓ all projects valid');
