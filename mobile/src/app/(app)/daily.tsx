// Daily review (mirrors js/views/daily.js): up to 10 missed SAT, ACT, and AP questions, brought back
// 1, 3, 7, then 14 days apart. The schedule lives in store.data().review, shared with the website.
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View, type ScrollViewInstance } from 'react-native';
import { Text, TextInput } from '../../components/AppText';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ModalBar from '../../components/ModalBar';
import QuestionView from '../../components/QuestionView';
import { Button, buzz, Card, Empty, Icon, Stat } from '../../components/ui';
import { apQ, loadAP, type APRow } from '../../lib/ap';
import { isRight } from '../../lib/questions';
import { recordAP, regen, store } from '../../lib/shared';
import { useStore } from '../../lib/store-hooks';
import { type, useColors } from '../../lib/theme';

const DAILY_MAX = 10;
type Item = { key: string; q: Parameters<typeof QuestionView>[0]['q']; cid?: string; row?: APRow };

async function loadDue(): Promise<Item[]> {
  const keys: string[] = store.reviewDue().slice(0, DAILY_MAX);
  const rv = store.data().review, out: Item[] = [], pools: Record<string, Promise<APRow[]>> = {};
  for (const key of keys) {
    if (key.startsWith('ap:')) {
      const cid: string = rv[key].cid;
      pools[cid] ||= loadAP(cid).catch(() => []);
      const row = (await pools[cid]).find((x) => String(x.id) === key.slice(3));
      if (row) out.push({ key, cid, row, q: apQ(row) });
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

const fmtDay = (iso: string) => new Date(iso + 'T12:00').toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });

export default function Daily() {
  useStore();
  const c = useColors();
  const ins = useSafeAreaInsets();
  const [items, setItems] = useState<Item[] | null>(null);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number | string | null>>({});
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);
  const scroll = useRef<ScrollViewInstance>(null);

  useEffect(() => { loadDue().then(setItems); }, []);

  if (!items) return <View style={{ flex: 1, backgroundColor: c.bg }}><ModalBar title="Daily review" /><Empty icon="calendar" title="Loading" body="Getting today's review ready." /></View>;
  if (!items.length) {
    const next: string | null = store.nextReview();
    return (
      <View style={{ flex: 1, backgroundColor: c.bg }}>
        <ModalBar title="Daily review" />
        <Empty icon="checkCircle" title="You're all caught up" body={next ? `Your next review is ${fmtDay(next)}.` : 'Questions you miss in practice come back here a day later, then again after 3, 7, and 14 days.'} />
      </View>
    );
  }

  const it = items[i], q = it.q, revealed = i in answers;
  const check = (a: number | string | null) => {
    if (revealed || a == null || a === '') return;
    const ok = isRight(q, a);
    if (it.cid && it.row) recordAP(it.cid, it.row, ok); else store.recordAnswer(q, ok);
    store.reviewed(it.key, ok);
    store.save();
    buzz(ok);
    setAnswers({ ...answers, [i]: a });
    setTimeout(() => scroll.current?.scrollToEnd({ animated: true }), 120);
  };
  const next = () => {
    setTyped('');
    if (i + 1 < items.length) { setI(i + 1); scroll.current?.scrollTo({ y: 0, animated: false }); }
    else setDone(true);
  };

  if (done) {
    const right = items.filter((x, k) => isRight(x.q, answers[k])).length;
    const nxt: string | null = store.nextReview();
    return (
      <View style={{ flex: 1, backgroundColor: c.bg }}>
        <ModalBar title="Daily review" />
        <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: ins.bottom + 24, gap: 14 }}>
          <View style={{ alignItems: 'center', gap: 8, paddingVertical: 12 }}>
            <Icon name={right === items.length ? 'trophy' : 'checkCircle'} size={60} color={right === items.length ? c.yellow : c.tint} />
            <Text style={[type.title1, { color: c.label }]}>Today's review is done</Text>
            <Text style={[type.subhead, { color: c.label2, textAlign: 'center' }]}>{nxt ? `Next review: ${fmtDay(nxt)}.` : 'Nothing scheduled yet.'}</Text>
          </View>
          <Card style={{ flexDirection: 'row', paddingVertical: 20 }}>
            <Stat value={`${right}/${items.length}`} label="correct" />
            <Stat value={store.streak()} label="day streak" color={c.orange} />
          </Card>
          <Button title="Done" onPress={() => router.back()} />
        </ScrollView>
      </View>
    );
  }

  const r = revealed ? store.data().review[it.key] : null;
  const ok = revealed && isRight(q, answers[i]);
  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: c.bg }}>
      <ModalBar title={`${i + 1} of ${items.length}`} progress={(i + (revealed ? 1 : 0)) / items.length} />
      <ScrollView ref={scroll} contentContainerStyle={{ padding: 20, paddingBottom: 30, gap: 14 }} keyboardShouldPersistTaps="handled">
        <QuestionView q={q} chosen={answers[i]} reveal={revealed} onChoose={check} />
        {r ? (
          <Card style={{ padding: 14, gap: 4 }}>
            <Text style={[type.headline, { color: ok ? c.green : c.bad }]}>{ok ? 'Correct' : 'Missed'}</Text>
            <Text style={[type.subhead, { color: c.label2 }]}>{ok ? (r.done ? "You know this one now. It won't come back." : `It comes back ${fmtDay(r.due)}.`) : 'It comes back tomorrow.'}</Text>
          </Card>
        ) : null}
      </ScrollView>
      <View style={{ paddingHorizontal: 16, paddingTop: 10, paddingBottom: ins.bottom + 10, backgroundColor: c.bg }}>
        {revealed ? (
          <Button title={i + 1 < items.length ? 'Next Question' : 'Finish'} onPress={next} />
        ) : q.type === 'spr' ? (
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <TextInput value={typed} onChangeText={setTyped} placeholder="Your answer" placeholderTextColor={c.label3} keyboardType="numbers-and-punctuation" autoCorrect={false}
              onSubmitEditing={() => typed.trim() && check(typed.trim())} returnKeyType="done"
              style={[type.title3, { flex: 1, color: c.label, backgroundColor: c.card, borderRadius: 14, paddingHorizontal: 16, height: 52 }]} />
            <Button title="Check" disabled={!typed.trim()} onPress={() => check(typed.trim())} />
          </View>
        ) : (
          <Text style={[type.subhead, { color: c.label2, textAlign: 'center', paddingVertical: 12 }]}>Tap an answer</Text>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}
