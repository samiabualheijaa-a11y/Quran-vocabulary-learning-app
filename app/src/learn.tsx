import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { interpolate, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming, ZoomIn, FadeIn } from 'react-native-reanimated';
import { AYAHS, lessonWords, meaning, refLabel, shuffle, STAGES, stageWords, Word, WORDS } from './data';
import { Go } from './nav';
import { Profile, review, Settings, today, useStore } from './store';
import { APP_NAME, FONT, Palette, TAP } from './theme';
import { ArabicWord, Btn, card, Celebrate, Noor, playWord, PlayButton, Screen, styles, T, useFeedback } from './ui';

// ---------------- Lesson: flashcards ----------------
export function Lesson({ pal, p, settings, stage, lesson, go }: { pal: Palette; p: Profile; settings: Settings; stage: string; lesson: number; go: Go }) {
  const words = lessonWords(stage, lesson);
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const w = words[i];
  const reduce = useReducedMotion();
  const rot = useSharedValue(0);
  useEffect(() => { rot.value = withTiming(flipped ? 1 : 0, { duration: reduce ? 250 : 450 }); }, [flipped]);
  useEffect(() => { if (settings.autoPlay && settings.recitation) playWord(w.audio_file); }, [i]);
  const front = useAnimatedStyle(() => reduce ? { opacity: 1 - rot.value } : { opacity: rot.value < 0.5 ? 1 : 0, transform: [{ perspective: 800 }, { rotateY: `${interpolate(rot.value, [0, 1], [0, 180])}deg` }] });
  const back = useAnimatedStyle(() => reduce ? { opacity: rot.value } : { opacity: rot.value >= 0.5 ? 1 : 0, transform: [{ perspective: 800 }, { rotateY: `${interpolate(rot.value, [0, 1], [180, 360])}deg` }] });
  const next = () => {
    if (i + 1 < words.length) { setFlipped(false); setI(i + 1); return; }
    go({ name: 'quiz', mode: 'practice', stage, lesson, ids: words.map(x => x.id) });
  };
  const faceStyle = { ...card(pal), position: 'absolute' as const, top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center' as const, justifyContent: 'center' as const, gap: 18, backfaceVisibility: 'hidden' as const };
  return (
    <Screen pal={pal}>
      <View style={styles.row}>
        <Btn pal={pal} label="Back" icon="‹" kind="ghost" onPress={() => go({ name: 'map' })} />
        <T pal={pal} bold size={18} style={{ flex: 1, textAlign: 'center' }}>{STAGES.find(s => s.id === stage)?.title} · Lesson {lesson}</T>
        <T pal={pal} color={pal.muted}>{i + 1}/{words.length}</T>
      </View>
      <View style={{ height: 6, backgroundColor: pal.card, borderRadius: 3 }}><View style={{ height: 6, width: `${((i + 1) / words.length) * 100}%`, backgroundColor: pal.primary, borderRadius: 3 }} /></View>
      <View style={{ height: p.older ? 430 : 360 }}>
        <Animated.View style={[faceStyle, front]} pointerEvents={flipped ? 'none' : 'auto'}>
          <ArabicWord pal={pal} text={w.recited_form_ar} file={w.audio_file} size={60} />
          <PartHint pal={pal} w={w} />
          <PlayButton pal={pal} file={w.audio_file} label={w.lemma_translit} enabled={settings.recitation} />
          <T pal={pal} color={pal.muted}>Listen, then tap “Show meaning”</T>
        </Animated.View>
        <Animated.View style={[faceStyle, back]} pointerEvents={flipped ? 'auto' : 'none'}>
          <View style={styles.row}>
            <ArabicWord pal={pal} text={w.recited_form_ar} file={w.audio_file} size={44} />
            <PlayButton pal={pal} file={w.audio_file} label={w.lemma_translit} enabled={settings.recitation} />
          </View>
          <PartHint pal={pal} w={w} />
          <T pal={pal} bold size={28} center>{meaning(w, p.older)}</T>
          <T pal={pal} color={pal.muted} center>{w.lemma_translit}{w.is_proper_noun ? ' · name' : ''}</T>
          {p.older && (
            <View style={{ gap: 6, alignItems: 'center' }}>
              <T pal={pal} size={15} center>Dictionary form <Text style={{ fontFamily: FONT.quran, fontSize: 22 }}>{w.lemma_ar}</Text> · {w.pos}{w.root_ar ? ' · root ' : ''}<Text style={{ fontFamily: FONT.quran, fontSize: 20 }}>{w.root_ar ?? ''}</Text></T>
              <T pal={pal} size={14} color={pal.muted} center>First appears in {refLabel(w.example_ref)}</T>
              <Text style={{ fontFamily: FONT.quran, fontSize: 22, lineHeight: 44, color: pal.ink, writingDirection: 'rtl', textAlign: 'center' }}>{AYAHS[w.example_ref]}</Text>
            </View>
          )}
        </Animated.View>
      </View>
      {!flipped
        ? <Btn pal={pal} label="Show meaning" icon="↻" onPress={() => setFlipped(true)} />
        : <Btn pal={pal} label={i + 1 < words.length ? 'Next word' : 'Practise these words'} icon="›" onPress={next} />}
    </Screen>
  );
}

/** Small words joined to the front of a bigger word (bi-, li-, wa-): point at the part being taught. */
function PartHint({ pal, w }: { pal: Palette; w: Word }) {
  if (!w.is_particle || w.recited_form_ar === w.lemma_ar || w.lemma_ar.length > 3) return null;
  return <T pal={pal} size={15} color={pal.muted} center>Learn the small part <Text style={{ fontFamily: FONT.quran, fontSize: 24, color: pal.secondary }}>{w.lemma_ar}</Text> at the start of this word</T>;
}

// ---------------- Quiz: practice, review and stage test ----------------
type Q = { kind: 'ar2en' | 'en2ar' | 'listen'; w: Word; options: Word[] };

function makeQuiz(ids: string[], count: number): Q[] {
  const pool = WORDS.filter(w => ids.includes(w.id));
  const kinds: Q['kind'][] = ['ar2en', 'listen', 'en2ar'];
  return shuffle(pool).slice(0, count).map((w, n) => {
    const others = shuffle(WORDS.filter(x => x.id !== w.id && x.meaning_en_kids !== w.meaning_en_kids && x.recited_form_ar !== w.recited_form_ar)).slice(0, 3);
    return { kind: kinds[n % 3], w, options: shuffle([w, ...others]) };
  });
}

export function Quiz({ pal, p, settings, mode, stage, lesson, ids, go }: { pal: Palette; p: Profile; settings: Settings; mode: 'practice' | 'review' | 'test'; stage: string; lesson?: number; ids: string[]; go: Go }) {
  const { update } = useStore();
  const qs = useMemo(() => makeQuiz(ids, mode === 'test' ? 20 : ids.length), [ids.join(), mode]);
  const [n, setN] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [done, setDone] = useState(false);
  const q = qs[n];
  useEffect(() => { if (q && q.kind === 'listen' && settings.recitation) setTimeout(() => playWord(q.w.audio_file), 200); }, [n]);

  const finish = (finalScore: number, res: Record<string, boolean>) => {
    const pct = finalScore / qs.length;
    update(p.id, prof => {
      const words = { ...prof.words };
      for (const [id, ok] of Object.entries(res)) words[id] = mode === 'practice' ? review(undefined, true) : review(words[id], ok); // new words start in box 1
      let next = { ...prof, words };
      if (mode === 'practice' && lesson) next.lessons = { ...prof.lessons, [`${stage}-${lesson}`]: Math.max(prof.lessons[`${stage}-${lesson}`] ?? 0, stars(pct)) };
      if (mode === 'test' && pct >= 0.8 && !prof.stagesPassed.includes(stage)) {
        const st = STAGES.find(s => s.id === stage)!;
        next = { ...next, stagesPassed: [...prof.stagesPassed, stage], certs: [...prof.certs, { stage, title: st.id === 'starter' ? 'Starter – Al-Fatiha' : `${st.title} – Juz' 'Amma`, words: stageWords(stage).length, date: today() }] };
      }
      return next;
    });
    setDone(true);
  };

  const answer = (o: Word) => {
    if (picked) return;
    const ok = o.id === q.w.id;
    setPicked(o.id);
    const s = score + (ok ? 1 : 0), r = { ...results, [q.w.id]: ok };
    setScore(s); setResults(r);
    setTimeout(() => {
      if (n + 1 < qs.length) { setN(n + 1); setPicked(null); } else finish(s, r);
    }, ok ? 700 : 1300);
  };

  if (done) {
    const pct = score / qs.length, passed = pct >= 0.8;
    return (
      <Screen pal={pal}>
        <View style={{ alignItems: 'center', gap: 16, paddingTop: 24 }}>
          <Noor pal={pal} mood={mode === 'test' && !passed ? 'think' : 'cheer'} />
          <T pal={pal} bold size={30} center>{mode === 'test' ? (passed ? 'Stage passed!' : 'Nearly there!') : mode === 'review' ? 'Review done!' : 'Lesson complete!'}</T>
          {mode !== 'test' && <Celebrate pal={pal} stars={stars(pct)} />}
          <T pal={pal} size={20} center>{score} of {qs.length} correct ({Math.round(pct * 100)}%)</T>
          {mode === 'test' && !passed && <T pal={pal} center color={pal.muted}>You need 80% to pass. Review the words and try again.</T>}
          {mode === 'test' && passed
            ? <Btn pal={pal} label="See your certificate" icon="🏅" kind="accent" onPress={() => go({ name: 'cert', index: p.certs.length })} style={{ alignSelf: 'stretch' }} />
            : <Btn pal={pal} label="Back to the map" onPress={() => go({ name: 'map' })} style={{ alignSelf: 'stretch' }} />}
        </View>
      </Screen>
    );
  }

  const prompt = q.kind === 'en2ar'
    ? <T pal={pal} bold size={28} center>{meaning(q.w, p.older)}</T>
    : q.kind === 'listen'
      ? <View style={{ alignItems: 'center', gap: 8 }}><PlayButton pal={pal} file={q.w.audio_file} label="the word" enabled={settings.recitation} /><T pal={pal} color={pal.muted}>{settings.recitation ? 'Listen and choose the meaning' : 'Recitation is muted in the parent area'}</T></View>
      : <View style={[styles.row, { justifyContent: 'center' }]}><ArabicWord pal={pal} text={q.w.recited_form_ar} file={q.w.audio_file} /><PlayButton pal={pal} file={q.w.audio_file} label={q.w.lemma_translit} enabled={settings.recitation} /></View>;

  return (
    <Screen pal={pal}>
      <View style={styles.row}>
        <Btn pal={pal} label="Stop" kind="ghost" onPress={() => go({ name: mode === 'review' ? 'home' : 'map' })} />
        <T pal={pal} bold style={{ flex: 1, textAlign: 'center' }}>{mode === 'test' ? 'Stage test' : mode === 'review' ? 'Review' : 'Practise'}</T>
        <T pal={pal} color={pal.muted}>{n + 1}/{qs.length}</T>
      </View>
      <View style={[card(pal), { alignItems: 'center', minHeight: 200, justifyContent: 'center' }]}>{prompt}</View>
      <View style={{ gap: 12 }}>
        {q.options.map(o => <Option key={`${n}-${o.id}`} pal={pal} o={o} q={q} picked={picked} older={p.older} onPress={() => answer(o)} />)}
      </View>
    </Screen>
  );
}

function Option({ pal, o, q, picked, older, onPress }: { pal: Palette; o: Word; q: Q; picked: string | null; older: boolean; onPress: () => void }) {
  const fb = useFeedback();
  const isRight = o.id === q.w.id, isPicked = picked === o.id;
  useEffect(() => { if (isPicked) (isRight ? fb.bounce : fb.shake)(); }, [isPicked]);
  const state = picked ? (isRight ? 'right' : isPicked ? 'wrong' : 'idle') : 'idle';
  const border = state === 'right' ? pal.good : state === 'wrong' ? pal.bad : pal.card;
  const mark = state === 'right' ? '✓' : state === 'wrong' ? '✗' : '';
  return (
    <Animated.View style={fb.style}>
      <Pressable accessibilityRole="button" accessibilityLabel={`${q.kind === 'en2ar' ? o.lemma_translit : meaning(o, older)}${mark === '✓' ? ', correct' : mark === '✗' ? ', wrong' : ''}`} onPress={onPress}
        style={{ minHeight: TAP + 8, borderRadius: 18, backgroundColor: pal.card, borderWidth: 3, borderColor: border, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, gap: 12 }}>
        <View style={{ flex: 1, alignItems: q.kind === 'en2ar' ? 'center' : 'flex-start' }}>
          {q.kind === 'en2ar'
            ? <Text style={{ fontFamily: FONT.quran, fontSize: 34, lineHeight: 64, color: pal.ink, writingDirection: 'rtl' }}>{o.recited_form_ar}</Text>
            : <T pal={pal} size={19}>{meaning(o, older)}</T>}
        </View>
        <Text style={{ fontSize: 26, color: border, fontFamily: FONT.bold, width: 28 }}>{mark}</Text>
      </Pressable>
    </Animated.View>
  );
}

const stars = (pct: number) => (pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : 1);

// ---------------- Certificate (drawn on the device) ----------------
export function Certificate({ pal, p, index, go }: { pal: Palette; p: Profile; index: number; go: Go }) {
  const c = p.certs[Math.min(index, p.certs.length - 1)];
  const reduce = useReducedMotion();
  if (!c) return null;
  return (
    <Screen pal={pal}>
      <Animated.View entering={reduce ? FadeIn.duration(400) : ZoomIn.duration(900)} style={{ backgroundColor: '#FFFDF6', borderRadius: 24, borderWidth: 6, borderColor: pal.primary, padding: 24, alignItems: 'center', gap: 10 }}
        accessible accessibilityLabel={`Certificate for ${p.nickname}: ${c.title}, ${c.words} words, ${c.date}`}>
        <T pal={pal} color={pal.secondary} bold size={16}>✦ {APP_NAME} ✦</T>
        <T pal={pal} bold size={30} center>Certificate of Completion</T>
        <T pal={pal} center>This certificate is proudly given to</T>
        <T pal={pal} bold size={36} color={pal.primary} center>{p.nickname}</T>
        <T pal={pal} center>for completing</T>
        <T pal={pal} bold size={24} center>{c.title}</T>
        <T pal={pal} center>{c.words} Quran words learnt · {c.date}</T>
        <Noor pal={pal} size={90} mood="cheer" />
        <T pal={pal} size={13} color={pal.muted} center>Prototype certificate</T>
      </Animated.View>
      <Btn pal={pal} label="Add to my certificate wall" icon="✓" onPress={() => go({ name: 'profile' })} />
      <T pal={pal} size={14} color={pal.muted} center>Saving or sharing as an image is in the parent area (coming in the full app).</T>
    </Screen>
  );
}
