// Fails the build if any internal link or asset in dist/ points nowhere,
// or if a data-action is used that is missing from src/data/registry.json.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const registry = JSON.parse(readFileSync(new URL('../src/data/registry.json', import.meta.url)));
const vercel = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url)));
const known = new Set(registry.actions.map((a) => a.id));
const redirects = new Set(vercel.redirects.map((r) => r.source));

const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(p); } })(dist);

const resolves = (url) => {
  const path = decodeURI(url.split('#')[0].split('?')[0]);
  if (path === '' || path === '/') return true;
  if (redirects.has(path)) return true;
  const p = join(dist, path);
  return existsSync(p) && statSync(p).isFile() || existsSync(p + '.html') || existsSync(join(p, 'index.html'));
};

const problems = [];
for (const file of files.filter((f) => extname(f) === '.html')) {
  const html = readFileSync(file, 'utf8');
  const page = file.slice(dist.length - 1);
  for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|data:|#)/.test(url)) continue;
    if (!resolves(url)) problems.push(`${page}: broken link ${url}`);
  }
  for (const [, id] of html.matchAll(/data-action="([^"]+)"/g)) {
    if (!known.has(id)) problems.push(`${page}: data-action "${id}" is not in registry.json`);
  }
}
for (const p of registry.pages) if (!resolves(p.url)) problems.push(`registry page ${p.id} -> ${p.url} was not built`);

if (problems.length) { console.error('Link check failed:\n  ' + problems.join('\n  ')); process.exit(1); }
console.log(`Link check passed: ${files.filter((f) => extname(f) === '.html').length} pages, ${known.size} registered actions.`);
