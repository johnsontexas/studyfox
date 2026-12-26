// "Keep StudyFox on your home screen." Nearly every new student arrives on an Android phone from a chat app, and
// almost none come back the next day (about 2 in 100 of the Dec 13 to 23 sign-ups). Right after a finished lesson or
// practice set, offer to put StudyFox on the home screen: Chrome's install prompt where the browser offers it,
// otherwise the Google Play or App Store app. Shown at most every three days and never inside the installed app.
import { icon } from './icons.js';
import { IOS_APP_URL } from './config.js';

const KEY = 'sf_home_ask';
const PLAY_URL = 'https://play.google.com/store/apps/details?id=org.studyfox';
const UA = (typeof navigator !== 'undefined' && navigator.userAgent) || '';
const android = /Android/i.test(UA), ios = /iPhone|iPad|iPod/i.test(UA);
const installed = () => { try { return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; } catch { return false; } };

/** True when this visit should offer the home-screen card (a phone, not already installed, not asked lately). */
export function homeScreenDue() {
  if (installed() || !(android || ios)) return false;
  let last = 0; try { last = +localStorage.getItem(KEY) || 0; } catch {}
  return Date.now() - last > 3 * 864e5;
}

/** The card. Rendering it counts as asking, so it won't show again for three days. */
export function homeScreenHTML(lead = 'Nice work!') {
  try { localStorage.setItem(KEY, String(Date.now())); } catch {}
  const how = window.sfInstall ? 'Add to home screen' : android ? 'Get it on Google Play' : 'Get the iPhone app';
  return `<div class="card row between wrap gap home-ask">
    <div><b>${lead}</b> <span class="muted">Put StudyFox on your home screen so tomorrow's practice is one tap away.</span></div>
    <div class="row gap"><button class="btn primary sm" type="button" data-home-add>${icon('down')} ${how}</button><button class="btn ghost sm" type="button" data-home-skip>Not now</button></div>
  </div>`;
}

// One listener for every page that shows the card.
document.addEventListener('click', async (e) => {
  const add = e.target.closest('[data-home-add]'), skip = e.target.closest('[data-home-skip]');
  if (!add && !skip) return;
  const card = (add || skip).closest('.home-ask');
  if (add) {
    if (window.sfInstall) {
      const p = window.sfInstall; window.sfInstall = null;
      try { p.prompt(); await p.userChoice; } catch {}
    } else window.open(android ? PLAY_URL : IOS_APP_URL, '_blank', 'noopener');
  }
  card?.remove();
});
