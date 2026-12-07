// Download page: the iPhone and Android apps, plus installing the website as an app (or bookmarking it) on any browser.
import { icon } from '../icons.js';
import { IOS_APP_URL } from '../config.js';

const ANDROID_URL = 'https://play.google.com/store/apps/details?id=org.studyfox';
const APPLE = '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.48.83-.72 0-1.83-.81-3-.79-1.55.02-2.97.9-3.77 2.28-1.61 2.79-.41 6.92 1.16 9.18.77 1.1 1.68 2.35 2.88 2.3 1.16-.05 1.6-.75 3-.75s1.79.75 3.01.72c1.24-.02 2.03-1.12 2.79-2.23.88-1.28 1.24-2.52 1.26-2.58-.03-.01-2.42-.93-2.45-3.7zM14.1 5.86c.64-.77 1.07-1.85.95-2.92-.92.04-2.03.61-2.69 1.38-.59.68-1.11 1.78-.97 2.83 1.02.08 2.07-.52 2.71-1.29z"/></svg>';
const ANDROID = '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M17.6 9.48l1.84-3.18a.38.38 0 0 0-.66-.38l-1.87 3.23A11.4 11.4 0 0 0 12 8.15c-1.78 0-3.46.37-4.91 1L5.22 5.92a.38.38 0 0 0-.66.38L6.4 9.48C3.25 11.2 1.1 14.4.75 18h22.5c-.35-3.6-2.5-6.8-5.65-8.52zM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z"/></svg>';

// Chrome, Edge and Android browsers fire this when the site can be installed; keep it for the Install button.
// app.js catches it at page load (window.sfInstall) because it fires before this page is opened.
let installPrompt = window.sfInstall || null;
addEventListener('sf-installable', () => { installPrompt = window.sfInstall; document.querySelectorAll('.dl-install').forEach((b) => (b.hidden = false)); });

const ua = navigator.userAgent;
const isMac = /Macintosh/.test(ua) && !('ontouchend' in document);
const isIOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && 'ontouchend' in document);
const isSafari = /Safari/.test(ua) && !/Chrome|CriOS|Edg|FxiOS|Firefox/.test(ua);

const STEPS = [
  { id: 'ios', name: 'iPhone or iPad (Safari)', steps: ['Tap the Share button at the bottom of the screen.', 'Tap Add to Home Screen.', 'Tap Add. StudyFox opens from your home screen like an app.'] },
  { id: 'chrome', name: 'Chrome or Edge (computer or Android)', steps: ['Click Install below, or the install icon at the right end of the address bar.', 'On Android, open the browser menu and tap Add to Home screen or Install app.', 'StudyFox opens in its own window, without the browser bars.'] },
  { id: 'mac', name: 'Safari on Mac', steps: ['Open the File menu.', 'Choose Add to Dock.', 'StudyFox gets its own Dock icon and window.'] },
  { id: 'bm', name: 'Any browser (bookmark)', steps: [`Press ${isMac || isIOS ? 'Cmd' : 'Ctrl'} + D to bookmark StudyFox.`, 'Or drag the address bar link to your bookmarks bar.'] },
];

export function downloadView(root) {
  const first = isIOS ? 'ios' : isMac && isSafari ? 'mac' : 'chrome';
  const order = [...STEPS].sort((a, b) => (a.id === first ? -1 : b.id === first ? 1 : 0));
  root.innerHTML = `<div class="page narrow dl-page">
    <h1>Get StudyFox</h1>
    <p class="lead">Study on your phone, tablet or computer. Your progress syncs everywhere you sign in.</p>
    <div class="dl-grid">
      <a class="card dl-card" href="${IOS_APP_URL}" target="_blank" rel="noopener"><span class="dl-ic">${APPLE}</span><span><b>iPhone and iPad</b><small>Download on the App Store</small></span>${icon('arrow')}</a>
      <a class="card dl-card" href="${ANDROID_URL}" target="_blank" rel="noopener"><span class="dl-ic">${ANDROID}</span><span><b>Android</b><small>Get it on Google Play</small></span>${icon('arrow')}</a>
    </div>
    <section class="card dl-web">
      <div class="dl-web-head"><span class="dl-ic">${icon('globe')}</span><div><h2 class="h3">Save the website as an app</h2><p class="muted small">Works on computers and Chromebooks too. No download needed.</p></div>
        <button class="btn primary dl-install" ${installPrompt ? '' : 'hidden'}>${icon('down')} Install</button></div>
      ${order.map((s, i) => `<details class="dl-steps" ${i === 0 ? 'open' : ''}><summary>${s.name}</summary><ol>${s.steps.map((t) => `<li>${t}</li>`).join('')}</ol></details>`).join('')}
    </section>
  </div>`;
  const btn = root.querySelector('.dl-install');
  btn.onclick = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice.catch(() => {});
    installPrompt = window.sfInstall = null; btn.hidden = true;
  };
}
