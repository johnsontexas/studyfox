// "My unit" and unit tests for AP classes. Shared logic, no DOM (the iOS app can reuse it).
// settings.onUnit = { courseId: unitTitle }: the unit a student says their class is on.
// settings.unitBest = { courseId: { unitTitle: { pct, ts } } }: best unit-test score.
import { store } from './store.js';
import { pickAP } from './content/ap-bank.js';

export const UNIT_TEST_SIZE = 15;
// AP multiple choice runs about 1 to 1.5 minutes a question; 80 seconds is a fair middle.
export const SECONDS_PER_Q = 80;

const settings = () => store.data().settings;

export const myUnit = (cid) => settings().onUnit?.[cid] || '';
export function setMyUnit(cid, unit) {
  const s = settings();
  s.onUnit = { ...(s.onUnit || {}) };
  if (unit) s.onUnit[cid] = unit; else delete s.onUnit[cid];
  store.save();
}

export const unitBest = (cid, unit) => settings().unitBest?.[cid]?.[unit] || null;

/** Questions for a unit test: unseen first, then missed, then the rest, spread over the unit's concepts. */
export function unitTestQuestions(pool, n = UNIT_TEST_SIZE) {
  const byConcept = new Map();
  for (const q of pickAP(pool, pool.length, 'smart')) {
    const k = q.concept || '';
    if (!byConcept.has(k)) byConcept.set(k, []);
    byConcept.get(k).push(q);
  }
  // Round-robin over concepts so one big concept doesn't fill the whole test.
  const lists = [...byConcept.values()], out = [];
  while (out.length < n && lists.some((l) => l.length)) for (const l of lists) if (l.length && out.length < n) out.push(l.shift());
  return out;
}

/** Score a finished test. answers[i] is the picked index or null. */
export function scoreUnitTest(qs, answers) {
  const concepts = new Map();
  let right = 0;
  qs.forEach((q, i) => {
    const ok = answers[i] === q.answer;
    if (ok) right++;
    const k = q.concept || q.unit;
    const c = concepts.get(k) || { concept: k, n: 0, right: 0 };
    c.n++; if (ok) c.right++;
    concepts.set(k, c);
  });
  const list = [...concepts.values()].map((c) => ({ ...c, pct: Math.round((100 * c.right) / c.n) })).sort((a, b) => a.pct - b.pct || b.n - a.n);
  const pct = qs.length ? Math.round((100 * right) / qs.length) : 0;
  return { right, n: qs.length, pct, concepts: list, ready: pct >= 80 ? 'ready' : pct >= 60 ? 'close' : 'not-yet' };
}

/** Save the best score for a unit. Caller has already recorded each question. */
export function saveUnitBest(cid, unit, pct) {
  const s = settings();
  const all = { ...(s.unitBest || {}) };
  const mine = { ...(all[cid] || {}) };
  if (!mine[unit] || pct >= mine[unit].pct) mine[unit] = { pct, ts: Date.now() };
  all[cid] = mine;
  s.unitBest = all;
  store.save();
}

export const READY_TEXT = {
  ready: 'You look ready for this unit test.',
  close: 'Almost there. Clean up the weak spots below.',
  'not-yet': 'Not ready yet. Start with the weakest concepts below.',
};
