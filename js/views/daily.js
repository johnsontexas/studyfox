// Daily review: up to 10 questions the student missed before, brought back on a spaced schedule
// (1, 3, 7, then 14 days; see REVIEW_DAYS in store.js). SAT/ACT questions are rebuilt from their ids
// and AP questions are looked up in their course's bank, so one session can mix both.
import { icon, sticker } from '../icons.js';
import { $, esc, tex, checkSpr } from '../util.js';
import { store } from '../store.js';
import { regen } from '../gen/index.js';
import { L, reviewHTML } from '../qview.js';
import { apQuestions, recordAP, rich } from './ap.js';

export const DAILY_MAX = 10;

/** Load up to DAILY_MAX due questions as { key, q, cid }. Questions that no longer exist are finished. */
async function loadDue() {
  const keys = store.reviewDue().slice(0, DAILY_MAX);
  const rv = store.data().review, out = [], pools = {};
  for (const key of keys) {
    if (key.startsWith('ap:')) {
      const cid = rv[key].cid;
      pools[cid] ||= apQuestions(cid).catch(() => []);
      const q = (await pools[cid]).find((x) => String(x.id) === key.slice(3));
      if (q) out.push({ key, cid, q: { ...q, ap: true, type: 'mc' } });
      else rv[key] = { done: 1, t: Date.now() };
    } else {
      const q = regen(key);
      if (q) out.push({ key, q });
      else rv[key] = { done: 1, t: Date.now() };
    }
  }
  store.save();
  return out;
}

const fmtDay = (iso) => new Date(iso + 'T12:00').toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });

export function dailyView(main) {
  // Own container so listeners don't pile up on the shared #main; clear the lazy loader's placeholder first.
  main.innerHTML = '';
  const root = main.appendChild(document.createElement('div'));
  let items = [], i = 0, right = 0, answered = null;
  root.innerHTML = `<div class="page narrow"><p class="muted">Loading today's review...</p></div>`;

  function empty() {
    const next = store.nextReview();
    root.innerHTML = `<div class="page narrow"><div class="card center stack">
      <div class="big-emoji">${sticker('party')}</div>
      <h1>You're all caught up</h1>
      <p class="muted">${next ? `Your next review is ${esc(fmtDay(next))}.` : 'Questions you miss in practice come back here a day later, then again after 3, 7, and 14 days.'}</p>
      <div class="row gap center"><a class="btn primary" href="#/practice">Practice questions</a><a class="btn" href="#/dashboard">Dashboard</a></div>
    </div></div>`;
  }

  function draw() {
    const it = items[i];
    if (!it) return done();
    const { q } = it, R = q.ap ? rich : tex;
    answered = null;
    root.innerHTML = `
    <div class="page narrow daily">
      <div class="row between wrap gap"><div><p class="kicker">${icon('repeat')} Daily review</p><h1 class="h3">Question ${i + 1} of ${items.length}</h1></div>
        <div class="daily-bar" aria-hidden="true"><i style="width:${Math.round((100 * i) / items.length)}%"></i></div></div>
      <div class="card daily-q" id="dq">
        <div class="small muted">${esc(q.ap ? q.concept || q.unit || 'AP' : q.skill || '')}</div>
        ${q.passage ? `<div class="passage">${tex(q.passage)}</div>` : ''}
        ${q.figure || ''}
        <div class="stem">${R(q.stem)}</div>
        ${q.type === 'spr'
          ? `<form class="row gap" id="sprForm"><input class="spr-input" id="dIn" autocomplete="off" placeholder="Type your answer"><button class="btn primary">Check</button></form>`
          : `<ol class="choices">${q.choices.map((c, n) => `<li><button class="choice" data-c="${n}"><span class="letter">${L(n)}</span><span class="ctext">${R(c)}</span></button></li>`).join('')}</ol>`}
        <div id="dFeedback"></div>
      </div>
    </div>`;
    $('#dIn', root)?.focus();
  }

  function answer(a) {
    if (answered != null) return;
    const it = items[i], { q } = it;
    answered = a;
    const ok = q.type === 'spr' ? checkSpr(a, q.accept) : a === q.answer;
    if (ok) right++;
    if (it.cid) recordAP(it.cid, q, ok); else store.recordAnswer(q, ok);
    store.reviewed(it.key, ok);
    store.save();
    const card = $('#dq', root);
    card.classList.add(ok ? 'flash-ok' : 'flash-bad');
    card.querySelectorAll('.choices li').forEach((li, n) => { li.classList.toggle('correct', n === q.answer); li.classList.toggle('wrong', n === a && !ok); li.querySelector('button').disabled = true; });
    const r = store.data().review[it.key];
    const when = ok ? (r.done ? 'You know this one now. It won\'t come back.' : `Nice. It comes back ${esc(fmtDay(r.due))}.`) : 'Not quite. It comes back tomorrow.';
    $('#dFeedback', root).innerHTML = `<div class="daily-fb ${ok ? 'good' : 'bad'}"><b>${ok ? 'Correct' : 'Missed'}</b> <span class="muted">${when}</span></div>
      ${q.ap ? (q.expl ? `<div class="expl">${rich(q.expl)}</div>` : '') : `<details class="daily-expl"${ok ? '' : ' open'}><summary>Explanation</summary>${reviewHTML(q, a, { showTags: false })}</details>`}
      <div class="row end"><button class="btn primary" id="dNext">${i + 1 < items.length ? 'Next question' : 'Finish'} ${icon('arrow')}</button></div>`;
    $('#dNext', root).focus();
  }

  function done() {
    const next = store.nextReview(), streak = store.streak();
    root.innerHTML = `<div class="page narrow"><div class="card center stack">
      <div class="big-emoji">${sticker(right === items.length ? 'trophy' : 'party')}</div>
      <h1>Today's review is done</h1>
      <div class="stats-strip"><div><b>${right}/${items.length}</b><span>correct</span></div><div><b>${streak}</b><span>day streak</span></div></div>
      <p class="muted">${next ? `Next review: ${esc(fmtDay(next))}.` : 'Nothing scheduled yet. Questions you miss in practice will show up here.'}</p>
      <div class="row gap center"><a class="btn primary" href="#/dashboard">Back to dashboard</a><a class="btn" href="#/practice">Keep practicing</a></div>
    </div></div>`;
  }

  root.addEventListener('click', (e) => {
    const c = e.target.closest('[data-c]');
    if (c) return answer(+c.dataset.c);
    if (e.target.closest('#dNext')) { i++; draw(); }
  });
  root.addEventListener('submit', (e) => { if (e.target.id === 'sprForm') { e.preventDefault(); const v = $('#dIn', root).value.trim(); if (v) answer(v); } });

  loadDue().then((list) => { items = list; if (items.length) draw(); else empty(); });
}

/** Number of questions due today, capped at a day's session. */
export const dailyCount = () => Math.min(DAILY_MAX, store.reviewDue().length);
