import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
let checked = 0;
const missing = new Set();

async function visit(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await visit(file);
      continue;
    }
    if (!entry.name.endsWith('.html')) continue;
    const html = await readFile(file, 'utf8');
    for (const [, href] of html.matchAll(/href="(\/api\/[^"#?]*\/site-api\/[^"#?]*)[^"]*"/g)) {
      const destination = path.join(root, decodeURIComponent(href), 'index.html');
      checked += 1;
      try {
        await access(destination);
      } catch {
        missing.add(href);
      }
    }
  }
}

await visit(root);
assert.ok(checked > 0, 'Build the website before checking Site API links.');
assert.equal(missing.size, 0, `Missing Site API routes:\n${[...missing].join('\n')}`);
console.log(`Verified ${checked} Site API links in built HTML.`);
