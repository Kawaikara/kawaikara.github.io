import { createRequire, register } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const sourceRoot = process.argv.splice(2, 1)[0];
if (!sourceRoot) throw new Error('An App source root is required.');
const sourceRequire = createRequire(path.join(sourceRoot, 'package.json'));
const siteRequire = createRequire(import.meta.url);
const compilerUrl = pathToFileURL(sourceRequire.resolve('typescript')).href;

// Keep one TypeDoc instance for plugin reflection identity, but use the App's compiler.
register(new URL('./typedoc-compiler-loader.mjs', import.meta.url), {
  data: { compilerUrl },
});
const cli = path.join(path.dirname(siteRequire.resolve('typedoc')), 'cli.js');
await import(pathToFileURL(cli).href);
