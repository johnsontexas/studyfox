// AP practice set: tap an answer, see the explanation, move on. Results are saved where the
// website's AP bank keeps them (store.data().ap), so progress matches on studyfox.org.
import { router } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Alert, ScrollView, View, type ScrollViewInstance } from 'react-native';
import { Text } from '../../components/AppText';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ModalBar from '../../components/ModalBar';
import QuestionView from '../../components/QuestionView';
import { Bar, Button, buzz, Card, Empty, Icon, Stat } from '../../components/ui';
import { apQ, takeAPSession, type APRow } from '../../lib/ap';
import { READY_TEXT, recordAP, saveUnitBest, scoreUnitTest, SECONDS_PER_Q, store } from '../../lib/shared';
import { useStore } from '../../lib/store-hooks';
import { type, useColors } from '../../lib/theme';

export default function APQuiz() {
  useStore();
  const c = useColors();
  const ins = useSafeAreaInsets();
  const [session, setS] = useState(() => takeAPSession());
  const qs = useMemo(() => (session?.rows || []).map(apQ), [session]);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number | null>>({});
  const [done, setDone] = useState(false);
  const scroll = useRef<ScrollViewInstance>(null);
  // Unit test: answers stay hidden until the end, with a countdown.
  const test = session?.test;
  const [end] = useState(() => Date.now() + (session?.rows.length || 0) * SECONDS_PER_Q * 1000);
  const [now, setNow] = useState(Date.now());
  const [result, setResult] = useState<ReturnType<typeof scoreUnitTest> | null>(null);
  useEffect(() => {
    if (!test || result) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [test, result]);
  useEffect(() => { if (test && !result && now >= end) finish(); });

  if (!session || !qs.length) return <View style={{ flex: 1, backgroundColor: c.bg }}><ModalBar /><Empty icon="search" title="No questions" body="Pick a unit to practice." /></View>;
  const q = qs[i];
  const finish = () => {
    if (!test || result) return;
    session.rows.forEach((r, k) => recordAP(session.cid, r, answers[k] === r.answer));
    const r = scoreUnitTest(session.rows, session.rows.map((_, k) => answers[k] ?? null));
    saveUnitBest(session.cid, test.unit, r.pct);
    store.save();
    setResult(r);
    scroll.current?.scrollTo({ y: 0, animated: false });
  };
  const askFinish = () => {
    const blanks = qs.length - Object.values(answers).filter((a) => a != null).length;
    if (!blanks) return finish();
    Alert.alert(`${blanks} blank`, 'Finish the test anyway?', [{ text: 'Keep Going', style: 'cancel' }, { text: 'Finish', onPress: finish }]);
  };

  if (test && result) {
    return (
      <View style={{ flex: 1, backgroundColor: c.bg }}>
        <ModalBar title="Unit test" />
        <ScrollView ref={scroll} contentContainerStyle={{ padding: 20, paddingBottom: ins.bottom + 24, gap: 14 }}>
          <View style={{ alignItems: 'center', gap: 8, paddingVertical: 12 }}>
            <Icon name={result.ready === 'ready' ? 'trophy' : 'target'} size={60} color={result.ready === 'ready' ? c.yellow : c.tint} />
            <Text style={[type.title1, { color: c.label }]}>{result.right} of {result.n} · {result.pct}%</Text>
            <Text style={[type.subhead, { color: c.label2, textAlign: 'center' }]}>{test.unit}</Text>
            <Text style={[type.headline, { color: c.label, textAlign: 'center' }]}>{READY_TEXT[result.ready as keyof typeof READY_TEXT]}</Text>
          </View>
          <Card style={{ gap: 14, padding: 16 }}>
            <Text style={[type.headline, { color: c.label }]}>By concept</Text>
            {result.concepts.map((k) => (
              <View key={k.concept} style={{ gap: 6 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
                  <Text style={[type.subhead, { color: c.label, flex: 1 }]}>{k.concept}</Text>
                  <Text style={[type.subhead, { color: c.label2 }]}>{k.right}/{k.n}</Text>
                </View>
                <Bar value={Math.max(0.04, k.pct / 100)} height={4} color={k.pct >= 80 ? c.green : k.pct >= 60 ? c.orange : c.bad} />
                {k.pct < 80 ? <Text style={[type.subhead, { color: c.tint }]} onPress={() => {
                  const pool = test.pool.filter((r) => (r.concept || r.unit) === k.concept);
                  setS({ cid: session.cid, title: k.concept, rows: pool.slice(0, 10) }); setI(0); setAnswers({}); setDone(false); setResult(null);
                }}>Practice {k.concept}</Text> : null}
              </View>
            ))}
          </Card>
          <Button title="Done" onPress={() => router.back()} />
        </ScrollView>
      </View>
    );
  }

  if (test) {
    const left = Math.max(0, Math.ceil((end - now) / 1000));
    const answered = Object.values(answers).filter((a) => a != null).length;
    return (
      <View style={{ flex: 1, backgroundColor: c.bg }}>
        <ModalBar title={`${i + 1} of ${qs.length}`} progress={answered / qs.length}
          right={<Text style={[type.headline, { color: left < 60 ? c.bad : c.label2, fontVariant: ['tabular-nums'] }]}>{Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</Text>} />
        <ScrollView ref={scroll} contentContainerStyle={{ padding: 20, paddingBottom: 30 }}>
          <QuestionView q={q} chosen={answers[i] ?? null} reveal={false} onChoose={(a) => setAnswers({ ...answers, [i]: a })} />
        </ScrollView>
        <View style={{ flexDirection: 'row', gap: 10, paddingHorizontal: 16, paddingTop: 10, paddingBottom: ins.bottom + 10, backgroundColor: c.bg }}>
          <Button title="Back" kind="gray" disabled={!i} style={{ flex: 1 }} onPress={() => { setI(i - 1); scroll.current?.scrollTo({ y: 0, animated: false }); }} />
          {i + 1 < qs.length
            ? <Button title="Next" style={{ flex: 2 }} onPress={() => { setI(i + 1); scroll.current?.scrollTo({ y: 0, animated: false }); }} />
            : <Button title="Finish Test" style={{ flex: 2 }} onPress={askFinish} />}
        </View>
      </View>
    );
  }
  const revealed = i in answers;
  const right = (k: number) => answers[k] === qs[k].answer;

  const check = (a: number | null) => {
    if (revealed) return;
    if (a != null) { const ok = a === q.answer; recordAP(session.cid, q.ap, ok); store.save(); buzz(ok); }
    setAnswers({ ...answers, [i]: a });
    setTimeout(() => scroll.current?.scrollToEnd({ animated: true }), 120);
  };
  const next = () => {
    if (i + 1 < qs.length) { setI(i + 1); scroll.current?.scrollTo({ y: 0, animated: false }); }
    else setDone(true);
  };

  if (done) {
    const n = qs.filter((_, k) => right(k)).length;
    const missed = qs.map((qq, k) => (answers[k] != null && !right(k) ? qq.ap : null)).filter((r): r is APRow => !!r);
    return (
      <View style={{ flex: 1, backgroundColor: c.bg }}>
        <ModalBar title={session.title} />
        <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: ins.bottom + 24, gap: 14 }}>
          <View style={{ alignItems: 'center', gap: 8, paddingVertical: 12 }}>
            <Icon name={n === qs.length ? 'trophy' : 'checkCircle'} size={60} color={n === qs.length ? c.yellow : c.tint} />
            <Text style={[type.title1, { color: c.label }]}>{n === qs.length ? 'Perfect score' : n >= qs.length * 0.7 ? 'Nice work' : 'Set complete'}</Text>
            <Text style={[type.subhead, { color: c.label2 }]}>{session.title}</Text>
          </View>
          <Card style={{ flexDirection: 'row', paddingVertical: 20 }}>
            <Stat value={`${n}/${qs.length}`} label="correct" />
            <Stat value={`${Math.round((100 * n) / qs.length)}%`} label="accuracy" />
            <Stat value={store.streak()} label="day streak" color={c.orange} />
          </Card>
          {missed.length ? <Button title={`Retry ${missed.length} Missed`} icon="target"
            onPress={() => { setS({ ...session, title: `Retry: ${session.title}`, rows: missed }); setI(0); setAnswers({}); setDone(false); }} /> : null}
          <Button title="Done" kind={missed.length ? 'tinted' : 'filled'} onPress={() => router.back()} />
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <ModalBar title={`${i + 1} of ${qs.length}`} progress={(i + (revealed ? 1 : 0)) / qs.length} />
      <ScrollView ref={scroll} contentContainerStyle={{ padding: 20, paddingBottom: 30 }}>
        <QuestionView q={q} chosen={answers[i]} reveal={revealed} onChoose={check} />
      </ScrollView>
      <View style={{ paddingHorizontal: 16, paddingTop: 10, paddingBottom: ins.bottom + 10, backgroundColor: c.bg }}>
        {revealed ? <Button title={i + 1 < qs.length ? 'Next Question' : 'See Results'} onPress={next} /> : <Button title="Skip" kind="gray" onPress={() => check(null)} />}
      </View>
    </View>
  );
}
