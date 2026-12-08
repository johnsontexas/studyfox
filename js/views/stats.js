// Public usage report (#/stats): proof that StudyFox's user numbers are real. Every number is live from
// public.public_stats() (aggregates only, refreshed every 5 minutes while open), cross-checked by the independent
// GoatCounter dashboard. "Save as PDF" prints the page as a dated report.
import { icon } from '../icons.js';
import { esc } from '../util.js';
import { db, cloudEnabled } from '../cloud.js';
import { SITE_URL } from '../config.js';

const GC = 'https://studyfox.goatcounter.com';
const PLATFORM = { web: 'Website', ios: 'iPhone app', android: 'Android app' };
const fmt = (n) => Number(n || 0).toLocaleString('en-US');
const day = (s, o = { month: 'short', day: 'numeric' }) => new Date(s + 'T12:00:00').toLocaleDateString('en-US', o);
// Growth against a tiny base (the first weeks after launch) reads as nonsense, so it is only shown from 100 up.
const pct = (a, b) => (b >= 100 ? Math.round(((a - b) / b) * 100) : null);
const grow = (p) => (p >= 900 ? `${Math.round(p / 100 + 1)}x` : `${p >= 0 ? '+' : ''}${p}%`);
const delta = (p) => (p == null ? '' : `<small class="st-delta ${p >= 0 ? 'up' : 'down'}">${grow(p)} vs prior 30 days</small>`);

let range = 'daily';
let timer = 0;

// Bars for new accounts, a line for active students, on one shared scale.
function chart(rows, key) {
  const W = 760, H = 240, P = { l: 48, r: 10, t: 12, b: 26 }, n = rows.length;
  const max = Math.max(1, ...rows.map((r) => Math.max(r.active, r.new)));
  const iw = W - P.l - P.r, ih = H - P.t - P.b, bw = Math.max(2, (iw / n) * 0.6);
  const x = (i) => P.l + (i + 0.5) * (iw / n), y = (v) => P.t + ih - (v / max) * ih;
  const lab = key === 'monthly' ? (d) => day(d, { month: 'short', year: '2-digit' }) : (d) => day(d);
  let s = `<svg class="st-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Active students and new accounts, ${key}">`;
  for (let k = 0; k <= 4; k++) { const v = Math.round((max * k) / 4); s += `<line x1="${P.l}" x2="${W - P.r}" y1="${y(v)}" y2="${y(v)}" class="st-grid"/><text x="${P.l - 6}" y="${y(v) + 4}" text-anchor="end" class="st-ax">${fmt(v)}</text>`; }
  const step = Math.max(1, Math.ceil(n / 8));
  rows.forEach((r, i) => {
    s += `<rect x="${x(i) - bw / 2}" y="${y(r.new)}" width="${bw}" height="${y(0) - y(r.new)}" rx="2" class="st-bar"><title>${lab(r.d)}: ${fmt(r.new)} new</title></rect>`;
    if (i % step === 0 || i === n - 1) s += `<text x="${x(i)}" y="${H - 6}" text-anchor="middle" class="st-ax">${lab(r.d)}</text>`;
  });
  s += `<polyline class="st-line" points="${rows.map((r, i) => `${x(i)},${y(r.active)}`).join(' ')}"/>`;
  rows.forEach((r, i) => { s += `<circle cx="${x(i)}" cy="${y(r.active)}" r="8" fill="transparent"><title>${lab(r.d)}: ${fmt(r.active)} active</title></circle>`; });
  return s + '</svg>';
}

function reportHTML(s) {
  const rows = s[range] || [];
  const plats = (s.platforms || []).filter((p) => PLATFORM[p.platform]);
  const ptotal = plats.reduce((a, p) => a + p.n, 0) || 1;
  const sticky = s.mau ? Math.round((s.dau / s.mau) * 100) : 0;
  const tiles = [
    [s.total_users, 'Total accounts', `since ${day(s.since, { month: 'short', day: 'numeric', year: 'numeric' })}`],
    [s.dau, 'Active today', 'daily active students'],
    [s.wau, 'Active this week', 'last 7 days'],
    [s.mau, 'Active this month', delta(pct(s.mau, s.mau_prev)) || 'last 30 days'],
    [s.new_30d, 'New accounts, 30 days', delta(pct(s.new_30d, s.new_prev_30d)) || `${fmt(s.new_7d)} in the last 7 days`],
    [`${sticky}%`, 'Daily / monthly active', 'how often students come back'],
  ];
  const monthly = [...(s.monthly || [])].reverse();
  return `
    <div class="st-tiles">${tiles.map(([v, l, sub]) => `<div class="card st-tile"><b>${typeof v === 'number' ? fmt(v) : esc(v)}</b><span>${l}</span><small>${sub}</small></div>`).join('')}</div>
    <section class="card stack">
      <div class="row between wrap gap"><h2 class="h3">${icon('chart')} Active students and new accounts</h2>
        <div class="st-range no-print" role="group" aria-label="Range">${['daily', 'weekly', 'monthly'].map((k) => `<button type="button" class="btn sm${k === range ? ' primary' : ''}" data-r="${k}">${k[0].toUpperCase() + k.slice(1)}</button>`).join('')}</div></div>
      ${rows.length ? chart(rows, range) : '<p class="muted">No data yet.</p>'}
      <p class="st-legend muted small"><i class="st-k line"></i> Active students <i class="st-k bar"></i> New accounts · ${range === 'daily' ? 'last 90 days' : range === 'weekly' ? 'last 26 weeks' : 'every month since launch'}</p>
    </section>
    <div class="st-two">
      <section class="card stack"><h2 class="h3">${icon('users')} Growth by month</h2>
        <table class="ret-table"><thead><tr><th>Month</th><th>New</th><th>Active</th><th>Total</th></tr></thead>
        <tbody>${monthly.map((m, i) => { const prev = monthly[i + 1]; const g = prev ? pct(m.total, prev.total) : null; return `<tr><td>${day(m.d, { month: 'long', year: 'numeric' })}</td><td>${fmt(m.new)}</td><td>${fmt(m.active)}</td><td>${fmt(m.total)}${g != null ? ` <small class="st-delta up">+${g}%</small>` : ''}</td></tr>`; }).join('')}</tbody></table>
      </section>
      <section class="card stack"><h2 class="h3">${icon('globe')} Where students study (30 days)</h2>
        <ul class="sp-sources">${plats.map((p) => `<li><span>${PLATFORM[p.platform]}</span><i style="--w:${Math.round((p.n / ptotal) * 100)}%"></i><b>${fmt(p.n)}</b></li>`).join('')}</ul>
      </section>
    </div>
    <p class="muted small">Generated ${new Date(s.updated_at).toLocaleString('en-US', { dateStyle: 'long', timeStyle: 'short' })} from StudyFox's live database. Updates automatically.</p>`;
}

function rebind(box, data) { box.querySelectorAll('[data-r]').forEach((b) => (b.onclick = () => { range = b.dataset.r; box.innerHTML = reportHTML(data); rebind(box, data); })); }

// GoatCounter's public counter (works once "Allow public viewing" is on in GoatCounter settings).
function goat(root) {
  fetch(`${GC}/counter/TOTAL.json`).then((r) => (r.ok ? r.json() : null)).then((j) => {
    const el = root.querySelector('#stGoat');
    if (el && j?.count) el.innerHTML = `<b>${esc(j.count)}</b> total visitors counted by GoatCounter since tracking began.`;
  }).catch(() => {});
}

export function statsView(root) {
  clearInterval(timer);
  root.innerHTML = `
  <div class="page narrow-wide stats stack">
    <header class="stack">
      <p class="kicker">StudyFox usage report</p>
      <h1>Real students, real numbers</h1>
      <p class="lead">Live counts of StudyFox accounts and the students who use them, straight from our database, plus an independent visitor count from GoatCounter that we can't edit.</p>
      <div class="row gap wrap no-print">
        <button class="btn primary lg" id="stPrint" type="button">${icon('upload')} Save report as PDF</button>
        <a class="btn lg" href="${GC}" target="_blank" rel="noopener">${icon('link')} Open GoatCounter dashboard</a>
      </div>
    </header>
    <div id="stReport"><p class="muted">${cloudEnabled ? 'Loading live numbers...' : 'Live numbers are unavailable offline.'}</p></div>
    <section class="card stack st-goat">
      <h2 class="h3">${icon('shield')} Independent check: GoatCounter</h2>
      <p>GoatCounter is a separate, open-source analytics service. It counts every visit to ${esc(SITE_URL.replace('https://', ''))} on its own servers, so StudyFox can't change those numbers. Anyone can open the public dashboard and compare.</p>
      <p id="stGoat" class="muted">Public dashboard: <a href="${GC}" target="_blank" rel="noopener">${GC.replace('https://', '')}</a></p>
      <p class="muted small">GoatCounter counts website visits and undercounts a little, because some ad blockers block it. App use is counted in our database and by Apple and Google.</p>
    </section>
    <section class="card stack">
      <h2 class="h3">${icon('book')} How we count</h2>
      <ul class="sp-promise">
        <li><b>Accounts</b> are people who signed up with email, Google, or Apple, on the website or the app. Deleted accounts are not counted.</li>
        <li><b>Active students</b> are signed-in students who opened StudyFox that day. Each student counts once per day, however long they study.</li>
        <li>Days are in U.S. Central time. Weekly and monthly numbers count each student once per period.</li>
        <li>Only totals are published. No names, emails, or other personal information appear in this report.</li>
      </ul>
    </section>
  </div>`;
  root.querySelector('#stPrint').onclick = () => print();
  goat(root);
  if (!cloudEnabled) return;
  const run = () => db().then((c) => c.rpc('public_stats')).then(({ data, error }) => {
    const box = root.querySelector('#stReport');
    if (!box || !box.isConnected) return clearInterval(timer);
    if (error || !data) { if (!box.querySelector('.st-tiles')) box.innerHTML = '<p class="muted">Live numbers could not load right now.</p>'; return; }
    box.innerHTML = reportHTML(data);
    rebind(box, data);
  }).catch(() => {});
  run();
  timer = setInterval(run, 5 * 60 * 1000);
}
