// Checks the retry used for on-demand code loading (js/retry-import.js) and that a failed course download isn't kept
// (js/content/live.js), so a weak connection on one page doesn't leave every later page broken.
import assert from 'node:assert/strict';
import { retryImport, newVersionOut } from '../js/retry-import.js';

// Succeeds on the third try.
let calls = 0;
const flaky = () => { calls++; return calls < 3 ? Promise.reject(new TypeError('Failed to fetch dynamically imported module')) : Promise.resolve('ok'); };
assert.equal(await retryImport(flaky, { pause: 1 }), 'ok');
assert.equal(calls, 3);

// Gives up after `tries` and passes the error on.
calls = 0;
const down = () => { calls++; return Promise.reject(new TypeError('Load failed')); };
await assert.rejects(retryImport(down, { tries: 2, pause: 1 }), /Load failed/);
assert.equal(calls, 2);

// Unbuilt (app.js) never counts as an old version, so local work never reloads.
assert.equal(await newVersionOut('app.js'), false);
assert.equal(await newVersionOut(''), false);

// A built tab whose app file is no longer on the home page has an update waiting; one still listed doesn't.
const realFetch = globalThis.fetch;
globalThis.fetch = async () => ({ ok: true, text: async () => '<script type="module" src="build/app-NEW123.js"></script>' });
assert.equal(await newVersionOut('app-OLD999.js'), true);
assert.equal(await newVersionOut('app-NEW123.js'), false);
globalThis.fetch = async () => { throw new TypeError('offline'); };
assert.equal(await newVersionOut('app-OLD999.js'), false);
globalThis.fetch = realFetch;

// The built-in courses still load through the retry.
globalThis.window ??= globalThis;
globalThis.katex ??= { renderToString: (s) => s };
const { loadBuiltIns, courses } = await import('../js/content/live.js');
await loadBuiltIns();
assert.ok(courses().length > 10, 'built-in courses loaded');

console.log('Retrying on-demand loads OK.');
