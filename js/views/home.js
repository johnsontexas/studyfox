import { icon } from '../icons.js';
import { foxSVG } from '../avatar.js';
import { tex, esc, checkSpr } from '../util.js';
import { store } from '../store.js';
import { L, tagLine } from '../qview.js';
import { CREATOR } from '../config.js';
import { newsWidget } from './news.js';
import { db, cloudEnabled } from '../cloud.js';
import { onContent, contentReady } from '../content/live.js';
import { HOME_SUMMARY } from '../content/home-summary.js';
import { summarize } from '../content/summarize.js';
import { retryImport } from '../retry-import.js';

// The home page draws from a small summary of the courses (js/content/home-summary.js, or the copy saved from live
// content on an earlier visit) so it doesn't wait for every course and question bank to download. The question of
// the day and the exact counts fill in once those load.
const SUMMARY_KEY = 'sf_home_summary';
function savedSummary() {
  try { const s = JSON.parse(localStorage.getItem(SUMMARY_KEY)); if (s?.courses && Array.isArray(s.subjects)) return s; } catch {}
  return HOME_SUMMARY;
}

export function qotdWidget(root, test) {
  root.innerHTML = '<p class="muted">Loading today\'s question…</p>';
  Promise.all([retryImport(() => import('../gen/index.js')), contentReady()]).then(([g]) => {
    if (root.isConnected) qotdDraw(root, g.questionOfTheDay(test));
  }).catch((e) => { console.error(e); if (root.isConnected) root.innerHTML = '<p class="muted">Couldn\'t load today\'s question. <a href="#/practice">Open the question bank</a>.</p>'; });
}

function qotdDraw(root, q) {
  let done = false;
  const draw = (chosen) => {
    const right = chosen != null && (q.type === 'spr' ? checkSpr(chosen, q.accept) : chosen === q.answer);
    root.innerHTML = `
      ${tagLine(q)}
      ${q.passage ? `<div class="passage">${tex(q.passage)}</div>` : ''}
      ${q.figure || ''}
      <div class="stem">${tex(q.stem)}</div>
      ${q.type === 'spr'
        ? `<div class="row gap"><input class="spr-input" id="qdIn" placeholder="Your answer" ${done ? 'disabled' : ''} value="${esc(chosen ?? '')}"><button class="btn primary" id="qdGo" ${done ? 'disabled' : ''}>Check</button></div>`
        : `<ol class="choices">${q.choices.map((c, i) => `<li class="${done && i === q.answer ? 'correct' : ''} ${done && i === chosen && !right ? 'wrong' : ''}"><button class="choice" data-c="${i}" ${done ? 'disabled' : ''}><span class="letter">${L(i)}</span><span class="ctext">${tex(c)}</span></button></li>`).join('')}</ol>`}
      ${done ? `<div class="feedback ${right ? 'ok' : 'bad'}"><b>${right ? 'Nice work!' : 'Not quite.'}</b> ${q.type === 'spr' ? `Answer: ${tex('$' + q.answerDisplay + '$')}` : `Answer: ${L(q.answer)}`}<div class="expl">${tex(q.expl)}</div></div>` : ''}`;
  };
  draw(null);
  root.addEventListener('click', (e) => {
    if (done) return;
    const c = e.target.closest('[data-c]');
    if (c) { done = true; const i = +c.dataset.c; store.recordAnswer(q, i === q.answer); store.save(); draw(i); }
    if (e.target.id === 'qdGo') { const v = root.querySelector('#qdIn').value; if (!v) return; done = true; store.recordAnswer(q, checkSpr(v, q.accept)); store.save(); draw(v); }
  });
}

const SUBJECT_ICON = { Math: 'integral', Science: 'flask', English: 'book', History: 'landmark', 'Social Science': 'scale', 'Computer Science': 'code', Arts: 'palette', 'World Languages': 'globe', 'Health Science': 'heart', Business: 'chart', 'Study Skills': 'brain', 'SAT & ACT': 'target' };
// Subject rows list a few course names, then a count, so busy subjects stay readable.
const tileList = (n, titles) => titles.map((t) => esc(t)).join(', ') + (n > 3 ? `, and ${n - 3} more` : '');
const subjRows = (sum) => sum.subjects.map(([sub, n, titles], i) =>
  `<li><a href="#/learn?s=${encodeURIComponent(sub)}"><span class="subj-ic tone-${i % 10}">${icon(SUBJECT_ICON[sub] || 'book')}</span><span><b>${esc(sub)}</b><small>${tileList(n, titles)}</small></span><em>${n}</em></a></li>`).join('');
const apChips = (names) => `${names.slice(0, 12).map((t) => `<span>${esc(t)}</span>`).join('')}${names.length > 12 ? `<span class="hx-more">+${names.length - 12} more</span>` : ''}`;

// Courses shown in the hero list for visitors. Ids from js/content/courses.js (titles via the summary, which lists
// these ids in js/content/summarize.js); missing ids are skipped.
const POPULAR = [['apush', 'AP', 'Periods 1 to 9, with practice by unit'], ['sat-math-algebra', 'SAT', 'Algebra and advanced math'], ['ap-bio', 'AP', 'All 8 units, cell biology to ecology'], ['act-english', 'ACT', 'Punctuation, grammar and style'], ['ap-psych', 'AP', 'Every unit of the new course'], ['how-to-learn', 'Tip', 'Study smarter in any class']];

// A few students' foxes next to the student count (one fox when there's just one student).
const JOIN_FOXES = [
  { fur: 'orange', eyes: 'shiny', mouth: 'smile', shirt: 'oxford', color: 'sky', hat: 'none', glasses: 'round' },
  { fur: 'cream', eyes: 'open', mouth: 'grin', shirt: 'hoodie', color: 'sage', hat: 'beanie', glasses: 'none' },
  { fur: 'brown', eyes: 'wink', mouth: 'smile', shirt: 'polo', color: 'navy', hat: 'cap', glasses: 'none' },
];
const joinFoxes = (n) => (n === 1 ? JOIN_FOXES.slice(0, 1) : JOIN_FOXES).map((a) => foxSVG(a, { size: 40 })).join('');

// On the first load index.html already shows the hero (data-shell). Build the rest of the page around it
// instead of replacing it, so the browser doesn't count the headline as painted twice.
function fill(root, html) {
  const keep = root.dataset.shell === 'home' && root.querySelector('.hero2-copy');
  delete root.dataset.shell;
  const t = document.createElement('div');
  t.innerHTML = html;
  const fresh = t.querySelector('.hero2-copy'), norm = (e) => e.textContent.replace(/\s+/g, ' ').trim();
  if (!keep || !fresh || norm(keep) !== norm(fresh)) { root.innerHTML = html; return; }
  const hero = root.querySelector('section.hero2');
  root.querySelector('.hx-pop')?.replaceWith(t.querySelector('.hx-pop'));
  t.querySelector('section.hero2').remove();
  hero.after(...t.childNodes);
}

export function homeView(root) {
  const u = store.user();
  // Building the numbered bank generates thousands of questions, so the home page shows the counts saved
  // the last time another page built it (js/gen/bank.js), or the current totals on a first visit.
  let saved = null; try { saved = JSON.parse(localStorage.getItem('sf_bank_counts')); } catch {}
  const nSat = saved?.sat || 1754, nAct = saved?.act || 2312;
  const nAp = +(localStorage.getItem('sf_ap_q_count') || 7074);
  let nStu = 0; try { nStu = +localStorage.getItem('sf_student_count') || 0; } catch {}
  const S = savedSummary(), apNames = S.apNames;
  const cta = u ? '<a class="btn primary lg" href="#/dashboard">Go to your dashboard</a>' : '<a class="btn primary lg" href="#/signup">Start studying, it\'s free</a>';
  const popular = POPULAR.filter(([id]) => S.titles[id]);
  const html = `
  <section class="hero2 hx">
    <div class="hero2-inner">
      <div class="hero2-copy">
        <h1 class="hx-h1">Study every<br>class. <span>Free.</span></h1>
        <p class="lead">Courses for <span class="course-n">${S.courses}</span> classes including every AP subject, flashcards, and a <span class="bank-n">${(nSat + nAct).toLocaleString()}</span>-question SAT and ACT bank. Built by a student, for students. No ads, ever.</p>
        <div class="row gap wrap">${cta}<a class="btn lg ghost" href="#/learn">Browse courses</a></div>
        <div class="app-dls"><a class="btn lg app-dl" href="https://apps.apple.com/us/app/studyfox/id6818336079" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.48.83-.72 0-1.83-.81-3-.79-1.55.02-2.97.9-3.77 2.28-1.61 2.79-.41 6.92 1.16 9.18.77 1.1 1.68 2.35 2.88 2.3 1.16-.05 1.6-.75 3-.75s1.79.75 3.01.72c1.24-.02 2.03-1.12 2.79-2.23.88-1.28 1.24-2.52 1.26-2.58-.03-.01-2.42-.93-2.45-3.7zM14.1 5.86c.64-.77 1.07-1.85.95-2.92-.92.04-2.03.61-2.69 1.38-.59.68-1.11 1.78-.97 2.83 1.02.08 2.07-.52 2.71-1.29z"/></svg> Download iOS</a><a class="btn lg app-dl" href="https://play.google.com/store/apps/details?id=org.studyfox" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M17.6 9.48l1.84-3.18a.38.38 0 0 0-.66-.38l-1.87 3.23A11.4 11.4 0 0 0 12 8.15c-1.78 0-3.46.37-4.91 1L5.22 5.92a.38.38 0 0 0-.66.38L6.4 9.48C3.25 11.2 1.1 14.4.75 18h22.5c-.35-3.6-2.5-6.8-5.65-8.52zM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z"/></svg> Download Android</a></div>
        <nav class="hx-links" aria-label="Explore StudyFox"><a href="/courses/">All courses</a><a href="/ap/">AP classes</a><a href="/sat-act/">SAT &amp; ACT prep</a><a href="/flashcards/">Flashcards</a><a href="/sitemap/">Site map</a><a href="https://apps.apple.com/us/app/studyfox/id6818336079" target="_blank" rel="noopener">iPhone app</a><a href="https://play.google.com/store/apps/details?id=org.studyfox" target="_blank" rel="noopener">Android app</a></nav>
        <p class="join-n"${nStu ? '' : ' hidden'}><span class="join-ic">${joinFoxes(nStu)}</span><span><b class="stu-n">${nStu.toLocaleString()}</b><span class="stu-l">${nStu === 1 ? 'student already studies here. Join them.' : 'students already study here. Join them.'}</span></span></p>
      </div>
      <div class="hx-pop">
        <p class="hx-k">Popular right now</p>
        ${popular.map(([id, tag, sub]) => `<a class="hx-row" href="#/learn/${id}"><span class="hx-tag hx-tag-${tag.toLowerCase()}">${icon(tag.toLowerCase())}<i>${tag}</i></span><span><b>${esc(S.titles[id].replace(/^AP /, ''))}</b><small>${sub}</small></span>${icon('arrow')}</a>`).join('')}
        <a class="hx-all" href="#/learn">All <span class="course-n">${S.courses}</span> courses ${icon('arrow')}</a>
      </div>
    </div>
  </section>

  <section class="page home2 hx">
    <p class="hx-facts hx-backers"><span>Supported by</span><a href="https://www.netlify.com" target="_blank" rel="noopener"><span class="nl-mark" role="img" aria-label="Netlify"></span></a><i></i><a href="https://sentry.io" target="_blank" rel="noopener"><span class="nl-mark sn-mark" role="img" aria-label="Sentry"></span></a></p>
    <p class="hx-facts"><span><span class="course-n">${S.courses}</span> courses</span> <i></i> <span><span class="lesson-n">${S.lessons}</span> lessons</span> <i></i> <span><span class="all-q">${(nSat + nAct + nAp).toLocaleString()}</span> practice questions</span> <i></i> 25+ languages <i></i> free for everyone</p>

    <div class="hx-head"><h2>Try today's question.</h2><a href="#/practice">Open the SAT &amp; ACT bank ${icon('arrow')}</a></div>
    <div class="hx-bento">
      <div class="hx-t hx-q"><p class="hx-k">SAT question of the day</p><div id="hxQotd" class="qotd"></div></div>
      <div class="hx-side"><a class="hx-t hx-acc" href="#/practice"><p class="hx-k">SAT &amp; ACT</p><div><h3>A numbered question bank</h3><p>Full timed tests and a mistake log that tracks what you miss.</p></div><div class="hx-nums"><span><b class="bank-sat">${nSat.toLocaleString()}</b>SAT questions</span><span><b class="bank-act">${nAct.toLocaleString()}</b>ACT questions</span></div></a>
      <a class="hx-t" href="#/learn"><p class="hx-k">Courses</p><div><span class="hx-ic">${icon('book')}</span><h3>Short lessons</h3><p>Worked examples and a quick check at the end of each one.</p></div></a>
      <a class="hx-t hx-cards" href="#/flashcards"><p class="hx-k">Flashcards</p><div class="hx-stack"><i></i><i></i><div><small>AP Biology · Unit 3</small>Where does the Krebs cycle happen?</div></div><p>Paste your notes and they become cards.</p></a>
      <a class="hx-t hx-ap" href="#/ap"><p class="hx-k">AP Practice</p><div><h3>Every AP class, by unit</h3><div class="hx-chips">${apChips(apNames)}</div></div></a></div>
    </div>

    <div class="hx-head"><h2>Pick your subject.</h2><a href="#/learn">See every course ${icon('arrow')}</a></div>
    <ul class="hx-subj">${subjRows(S)}</ul>

    <div id="newsSlot"></div>

    <div class="hx-head"><h2>How it works.</h2></div>
    <ol class="hx-steps">
      <li><b>Pick a class.</b><span>Choose a course or your test. Lessons are short enough to finish between classes.</span></li>
      <li><b>Practice.</b><span>Answer questions, drill flashcards, and take timed tests. Every answer is explained.</span></li>
      <li><b>Fix your mistakes.</b><span>StudyFox saves what you miss and turns it into a review set.</span></li>
    </ol>

    <a class="hx-note note-from" href="#/about">
      <img class="hx-face creator-pic" src="assets/creator-thumb.jpg" alt="${esc(CREATOR)}" width="96" height="96" loading="lazy">
      <div><p>I built StudyFox because good study material shouldn't depend on what you can pay. There are no ads and no premium tier, and there won't be.</p>
      <p class="hx-k">${esc(CREATOR)} · Founder</p><span class="hx-more">Read my story ${icon('arrow')}</span></div>
    </a>

    <div class="home2-bottom hx-faqwrap">
      <div class="faq">
        <h2>Questions</h2>
        <details><summary>Is it really free?</summary><p>Yes. Every course, flashcard set, practice question, and practice test is free. There are no ads, no premium tier, and no limits.</p></details>
        <details><summary>Do I need an account?</summary><p>A free account is needed to study, so your progress has somewhere to live. Sign in with Google, Apple, or Microsoft to sync across devices, or use email to keep it on this device.</p></details>
        <details><summary>What subjects are covered?</summary><p>Math from Algebra 1 through Calculus and Statistics, Biology, Chemistry, Physics, English, history, study skills, every AP course, and SAT and ACT prep.</p></details>
        <details><summary>Where do the SAT and ACT questions come from?</summary><p>Math and science questions are generated from templates that follow each official skill. Reading and writing questions come from an original, hand-written bank. Nothing is copied from official tests, and scores are estimates.</p></details>
        <details><summary>Where is my data stored?</summary><p>Every account, email, Google, or Apple, saves your progress to the cloud, so it syncs across your devices and the StudyFox app. You can also export a backup any time from Settings.</p></details>
      </div>
    </div>

    <div class="hx-final">
      <h2>Start<br>studying.</h2>
      ${u ? '<a class="btn lg" href="#/dashboard">Go to your dashboard</a>' : '<a class="btn lg" href="#/signup">Sign up free</a>'}
    </div>
  </section>`;
  fill(root, html);
  liveStudentCount(root);
  liveQuestionCount(root, nSat + nAct);
  liveCounts(root);
  qotdWidget(root.querySelector('#hxQotd'), 'SAT');
  newsWidget(root.querySelector('#newsSlot'));
}

// "Join X other students": the total account count from Supabase (student_count RPC, anon-callable).
// Shows the last count saved on this device right away, then updates; stays hidden if it can't load.
async function liveStudentCount(root) {
  if (!cloudEnabled) return;
  try {
    const sb = await db();
    const { data, error } = await sb.rpc('student_count');
    if (error || !(data > 0)) return;
    try { localStorage.setItem('sf_student_count', String(data)); } catch {}
    const el = root.querySelector('.join-n');
    if (!el) return;
    el.querySelector('.stu-n').textContent = data.toLocaleString();
    el.querySelector('.join-ic').innerHTML = joinFoxes(data);
    el.querySelector('.stu-l').textContent = data === 1 ? 'student already studies here. Join them.' : 'students already study here. Join them.';
    el.hidden = false;
  } catch {}
}

// Real course, lesson and SAT/ACT bank counts once content has loaded, and again whenever live content from
// Supabase arrives. The summary is saved so the next visit draws the live numbers straight away.
function liveCounts(root) {
  const set = (sel, n) => root.querySelectorAll(sel).forEach((el) => { el.textContent = n.toLocaleString(); });
  let mods = null;
  const run = async () => {
    if (!root.isConnected) return off();
    mods ||= await Promise.all([import('../content/courses.js'), import('../gen/bank.js')]);
    if (!root.isConnected) return off();
    const [{ COURSES, SUBJECTS }, { bank }] = mods;
    const sum = summarize(COURSES, SUBJECTS);
    try { localStorage.setItem(SUMMARY_KEY, JSON.stringify(sum)); } catch {}
    set('.course-n', sum.courses); set('.lesson-n', sum.lessons);
    const subj = root.querySelector('.hx-subj'); if (subj) subj.innerHTML = subjRows(sum);
    const chips = root.querySelector('.hx-chips'); if (chips) chips.innerHTML = apChips(sum.apNames);
    try {
      const sat = bank('SAT').length, act = bank('ACT').length;
      set('.bank-sat', sat); set('.bank-act', act); set('.bank-n', sat + act);
      const ap = +(localStorage.getItem('sf_ap_q_count') || 0);
      if (ap) set('.all-q', sat + act + ap);
      root.dataset.bankBase = sat + act;
    } catch {}
  };
  const off = onContent(() => { run().catch(() => {}); });
  (window.requestIdleCallback || setTimeout)(() => contentReady().then(run).catch(() => {}));
}

// Course question count from Supabase (head-only count), cached so the facts line stays current.
async function liveQuestionCount(root, base) {
  if (!cloudEnabled) return;
  try {
    const sb = await db();
    const { count, error } = await sb.from('ap_questions').select('id', { count: 'exact', head: true });
    if (error || !(count > 0)) return;
    try { localStorage.setItem('sf_ap_q_count', String(count)); } catch {}
    const el = root.querySelector('.all-q');
    if (el) el.textContent = ((+root.dataset.bankBase || base) + count).toLocaleString();
  } catch {}
}
