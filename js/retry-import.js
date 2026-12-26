// Loading code on demand (pages, the built-in courses) can fail: on a weak phone connection the download drops, and
// a tab opened before a deploy asks for build files that no longer exist. Both showed up in Sentry as unhandled
// "Failed to fetch dynamically imported module" / "Importing a module script failed" / "Load failed" errors
// (STUDYFOX-WEB-5, -7, -E, -Z: about 600 visitors in December, nearly all on the home page's background load of
// the courses). These helpers retry a failed load and, when a new version of the site is out, reload once.

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/** Run `load` (a function returning a promise, such as () => import('./x.js')), retrying after a pause if it fails. */
export async function retryImport(load, { tries = 3, pause = 1500 } = {}) {
  for (let i = 1; ; i++) {
    try { return await load(); }
    catch (e) { if (i >= tries) throw e; await wait(pause * i); }
  }
}

const RELOADED = 'sf_reloaded_for_update';

/**
 * True if studyfox.org now serves a different app file than the one this tab is running, meaning a deploy happened
 * since the page opened. `appFile` is this tab's built app file name (app-XXXX.js); locally (unbuilt) it's app.js and
 * this is always false.
 */
export async function newVersionOut(appFile) {
  if (!/^app-.+\.js$/.test(appFile || '')) return false;
  try {
    const res = await fetch('/', { cache: 'no-store' });
    if (!res.ok) return false;
    return !(await res.text()).includes(appFile);
  } catch { return false; }
}

/** Reload the page to pick up a new version, at most once every 5 minutes so a broken deploy can't loop. */
export function reloadOnce() {
  try {
    const last = +sessionStorage.getItem(RELOADED) || 0;
    if (Date.now() - last < 5 * 60000) return false;
    sessionStorage.setItem(RELOADED, String(Date.now()));
  } catch { return false; }
  location.reload();
  return true;
}
