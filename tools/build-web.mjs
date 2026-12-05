// Production build, run by Netlify on every deploy (see netlify.toml). Locally the site runs straight from js/.
// Bundles and minifies js/app.js into build/ (one file per page group, loaded on demand), minifies the CSS,
// and points index.html at the built files. File names carry a content hash so they can be cached forever.
import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'build');
rmSync(OUT, { recursive: true, force: true });

const js = await build({
  entryPoints: [join(ROOT, 'js/app.js')], bundle: true, splitting: true, format: 'esm', minify: true, target: 'es2020',
  external: ['https://*'], outdir: OUT, entryNames: '[name]-[hash]', chunkNames: 'c-[hash]', metafile: true, legalComments: 'none',
  sourcemap: true,
});
const css = await build({
  entryPoints: [join(ROOT, 'css/styles.css')], bundle: true, minify: true, outdir: OUT, entryNames: '[name]-[hash]', metafile: true,
  external: ['*.svg', '*.png', '*.woff2'],
});
const out = (meta, start) => basename(Object.keys(meta.outputs).find((f) => basename(f).startsWith(start) && !f.endsWith('.map')));
const appJs = out(js.metafile, 'app-'), stylesCss = out(css.metafile, 'styles-');

// Every file the home page needs at startup (app.js and its static imports), preloaded in parallel instead of
// discovered one level at a time.
const metaOut = js.metafile.outputs, preload = new Set();
const walk = (f) => { for (const i of metaOut[f].imports) if (i.kind === 'import-statement' && !i.external && !preload.has(i.path)) { preload.add(i.path); walk(i.path); } };
walk(Object.keys(metaOut).find((f) => basename(f) === appJs));
const preloadTags = [...preload].map((f) => `<link rel="modulepreload" href="build/${basename(f)}">`).join('\n  ');

const file = join(ROOT, 'index.html');
let html = readFileSync(file, 'utf8');
const swaps = [['href="css/styles.css"', `href="build/${stylesCss}"`], ['href="js/app.js"', `href="build/${appJs}"`], ['src="js/app.js"', `src="build/${appJs}"`]];
for (const [a, b] of swaps) {
  if (!html.includes(a)) throw new Error(`index.html is missing ${a}`);
  html = html.replace(a, b);
}
html = html.replace(`<link rel="modulepreload" href="build/${appJs}">`, `<link rel="modulepreload" href="build/${appJs}">\n  ${preloadTags}`);
writeFileSync(file, html);
console.log(`Built build/${appJs}, build/${stylesCss} and ${Object.keys(js.metafile.outputs).length - 1} more files.`);

// Source maps let Sentry show the real file and line for errors on studyfox.org. On Netlify, where
// SENTRY_AUTH_TOKEN is set, the Sentry CLI tags every built file (chunks included) with a debug ID, uploads the
// maps to the studyfox-web project, and the .map files are then deleted so they aren't served. Locally (no token)
// the maps stay in build/. A failed upload is logged but never fails the deploy.
if (process.env.SENTRY_AUTH_TOKEN) {
  const cli = join(ROOT, 'node_modules/.bin/sentry');
  const env = { ...process.env, SENTRY_ORG: 'studyfox', SENTRY_PROJECT: 'studyfox-web' };
  try {
    execFileSync(cli, ['sourcemap', 'inject', OUT], { env, stdio: 'inherit' });
    const release = process.env.COMMIT_REF ? ['--release', process.env.COMMIT_REF] : [];
    execFileSync(cli, ['sourcemap', 'upload', ...release, '--url-prefix', '~/build', OUT], { env, stdio: 'inherit' });
    console.log('Uploaded source maps to Sentry.');
  } catch (e) {
    console.warn('Sentry source map upload failed; deploying without it.', e.message);
  }
  for (const f of readdirSync(OUT)) if (f.endsWith('.map')) rmSync(join(OUT, f));
}
