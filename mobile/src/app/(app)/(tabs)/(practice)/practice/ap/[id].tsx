// One AP class: practice a unit, one concept inside a unit, or a mix of everything.
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, View } from 'react-native';
import { Text } from '../../../../../../components/AppText';
import { Bar, Button, Card, Empty, Pill, Screen, Section, Segmented, Stat } from '../../../../../../components/ui';
import { loadAP, setAPSession, type APRow } from '../../../../../../lib/ap';
import { apStats, apUnits, getCourse, HARDEST, HARDEST_ID, myUnit, pickAP, SECONDS_PER_Q, setMyUnit, unitBest, unitTestQuestions } from '../../../../../../lib/shared';
import { useStore } from '../../../../../../lib/store-hooks';
import { type, useColors } from '../../../../../../lib/theme';

type Mode = 'smart' | 'new' | 'missed';
const pctText = (s: { did: number; right: number; n: number }) => `${s.did} of ${s.n} done${s.did ? ` · ${Math.round((100 * s.right) / s.did)}% right` : ''}`;

export default function APCourse() {
  useStore();
  const c = useColors();
  const { id } = useLocalSearchParams<{ id: string }>();
  const hardest = id === HARDEST_ID;
  const course = hardest ? (HARDEST as unknown as NonNullable<ReturnType<typeof getCourse>>) : getCourse(id);
  const [qs, setQs] = useState<APRow[] | null>(null);
  const [count, setCount] = useState(10);
  const [mode, setMode] = useState<Mode>('smart');
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => { loadAP(id).then(setQs, () => setQs([])); }, [id]);

  if (!course) return <Empty icon="search" title="Class not found" />;
  const title = course.title;
  const start = (pool: APRow[], label: string) => {
    const rows = pickAP(pool, count, mode) as APRow[];
    if (!rows.length) return Alert.alert(mode === 'missed' ? 'Nothing missed here yet' : mode === 'new' ? "You've done every question here" : 'No questions here yet', mode === 'smart' ? undefined : 'Switch to "New first" to keep practicing.');
    setAPSession({ cid: id, title: label, rows });
    router.push('/ap-quiz');
  };
  const startTest = (u: string) => {
    const pool = (qs || []).filter((q) => q.unit === u);
    const rows = unitTestQuestions(pool) as APRow[];
    if (!rows.length) return Alert.alert('No questions here yet');
    setAPSession({ cid: id, title: `Unit test: ${u}`, rows, test: { unit: u, pool } });
    router.push('/ap-quiz');
  };
  const pickUnit = (units: string[]) => Alert.alert('What unit is your class on?', undefined, [
    ...units.map((u) => ({ text: u, onPress: () => setMyUnit(id, u) })),
    ...(myUnit(id) ? [{ text: 'Clear', style: 'destructive' as const, onPress: () => setMyUnit(id, '') }] : []),
    { text: 'Cancel', style: 'cancel' as const },
  ]);

  return (
    <Screen>
      <Stack.Screen options={{ title: title.replace(/^AP /, '') }} />
      {!qs ? <ActivityIndicator style={{ marginTop: 40 }} /> : !qs.length ? <Empty icon="graduation" title="No questions yet" body="Check your connection, or try again later." /> : (() => {
        const all = apStats(qs);
        const ordered = apUnits(course, qs) as string[];
        const mine = myUnit(id);
        // Your unit goes first.
        const units = ordered.includes(mine) ? [mine, ...ordered.filter((u) => u !== mine)] : ordered;
        const minePool = qs.filter((q) => q.unit === mine), mineStats = apStats(minePool), best = unitBest(id, mine);
        const lesson = course.lessons?.find((l: { title: string }) => l.title === mine) as { id: string } | undefined;
        const testN = Math.min(15, minePool.length);
        return (
          <>
            <Card style={{ marginHorizontal: 16, marginTop: 12, gap: 12 }}>
              <View style={{ flexDirection: 'row' }}>
                <Stat value={`${all.did}/${all.n}`} label="done" />
                <Stat value={all.right} label="correct" color={c.green} />
                <Stat value={all.did - all.right} label="to retry" color={c.orange} />
              </View>
              <Bar value={all.n ? all.did / all.n : 0} />
            </Card>

            {hardest ? null : ordered.includes(mine) ? (
              <Section header="Your unit" footer="Tap the unit name to change it.">
                <View style={{ padding: 14, gap: 10 }}>
                  <Text onPress={() => pickUnit(ordered)} style={[type.title3, { color: c.label }]}>{mine}</Text>
                  <Text style={[type.subhead, { color: c.label2 }]}>{pctText(mineStats)}{best ? ` · unit test best ${best.pct}%` : ''}</Text>
                  <Button title={`Take a Unit Test (${testN} Qs, ${Math.round((testN * SECONDS_PER_Q) / 60)} min)`} icon="timer" onPress={() => startTest(mine)} />
                  <View style={{ flexDirection: 'row', gap: 10 }}>
                    <Button title="Practice Unit" size="small" kind="tinted" style={{ flex: 1 }} onPress={() => start(minePool, mine)} />
                    {lesson ? <Button title="Review Lesson" size="small" kind="tinted" style={{ flex: 1 }} onPress={() => router.push(`/courses/${id}/${lesson.id}` as never)} /> : null}
                  </View>
                </View>
              </Section>
            ) : (
              <View style={{ marginHorizontal: 16, marginTop: 14 }}>
                <Button title="What Unit Is Your Class On?" icon="target" kind="tinted" onPress={() => pickUnit(ordered)} />
              </View>
            )}

            <Section header="Set up">
              <View style={{ padding: 12, gap: 10 }}>
                <Segmented options={[[10, '10 questions'], [20, '20'], [40, '40']]} value={count} onChange={setCount} />
                <Segmented options={[['smart', 'New first'], ['new', 'Only new'], ['missed', 'Only missed']]} value={mode} onChange={setMode} />
              </View>
            </Section>
            <View style={{ marginHorizontal: 16, marginTop: 14, gap: 10 }}>
              <Button title="Mixed from All Units" icon="shuffle" onPress={() => start(qs, 'Mixed review')} />
              {hardest ? <Text style={[type.subhead, { color: c.label2 }]}>Max-difficulty SAT and AP questions, harder than the hardest real exam items. Every choice is explained. Expect to miss some.</Text>
                : <Button title={`${title.replace(/^AP /, '')} Rush`} icon="bolt" kind="tinted" onPress={() => router.push({ pathname: '/speed', params: { test: 'AP', ap: id, go: '1' } })} />}
            </View>

            <Section header="Units" footer="Tap a unit to see its concepts.">
              {units.map((u) => {
                const pool = qs.filter((q) => q.unit === u);
                const s = apStats(pool);
                const concepts = [...new Set(pool.map((q) => q.concept).filter(Boolean))];
                const isOpen = open === u;
                return (
                  <View key={u} style={{ padding: 14, gap: 10 }}>
                    <Text onPress={() => setOpen(isOpen ? null : u)} style={[type.headline, { color: c.label }]}>{u}{u === mine ? '  · Your unit' : ''}</Text>
                    <Text style={[type.subhead, { color: c.label2 }]}>{pctText(s)}{unitBest(id, u) ? ` · test best ${unitBest(id, u).pct}%` : ''}</Text>
                    <Bar value={s.n ? s.did / s.n : 0} height={4} />
                    {isOpen ? (
                      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                        {concepts.map((k) => { const cs = apStats(pool.filter((q) => q.concept === k)); return <Pill key={k} label={`${k} ${cs.did}/${cs.n}`} onPress={() => start(pool.filter((q) => q.concept === k), k)} />; })}
                      </View>
                    ) : null}
                    <View style={{ flexDirection: 'row', gap: 10 }}>
                      <Button title="Practice" size="small" style={{ flex: 1 }} onPress={() => start(pool, u)} />
                      {hardest ? null : <Button title="Unit Test" size="small" kind="tinted" style={{ flex: 1 }} onPress={() => startTest(u)} />}
                      {concepts.length ? <Button title={isOpen ? 'Hide concepts' : `${concepts.length} concepts`} size="small" kind="tinted" style={{ flex: 1 }} onPress={() => setOpen(isOpen ? null : u)} /> : null}
                    </View>
                  </View>
                );
              })}
            </Section>
          </>
        );
      })()}
    </Screen>
  );
}
