import React, { useMemo, useState } from 'react';
import { Linking, Pressable, Switch, TextInput, View } from 'react-native';
import { lessonCount, STAGES, stageWords } from './data';
import { Go } from './nav';
import { AvatarParts, dueWords, newProfile, Profile, useStore } from './store';
import { APP_NAME, FONT, Palette, PALETTES, TAP } from './theme';
import { Avatar, BGS, Btn, card, HEADS, Noor, OUTFITS, Screen, SKINS, styles, T } from './ui';

const BASE = PALETTES.sunrise;

// ---------------- Welcome / choose profile ----------------
export function Welcome({ go, choose }: { go: Go; choose: (id: string) => void }) {
  const { state } = useStore();
  const pal = BASE;
  return (
    <Screen pal={pal}>
      <View style={{ alignItems: 'center', gap: 8, paddingTop: 16 }}>
        <Noor pal={pal} size={130} />
        <T pal={pal} bold size={40} center>{APP_NAME}</T>
        <T pal={pal} size={18} color={pal.muted} center>Learn the words of the Quran, one lantern at a time</T>
      </View>
      <T pal={pal} bold size={20}>Who is learning?</T>
      <View style={styles.wrap}>
        {state.profiles.map(p => (
          <Pressable key={p.id} onPress={() => choose(p.id)} accessibilityRole="button" accessibilityLabel={`Learn as ${p.nickname}`}
            style={[card(pal), { alignItems: 'center', gap: 6, width: 150, padding: 14 }]}>
            <Avatar parts={p.avatar} size={84} />
            <T pal={pal} bold>{p.nickname}</T>
          </Pressable>
        ))}
        <Pressable onPress={() => go({ name: 'setup' })} accessibilityRole="button" accessibilityLabel="Add a learner"
          style={[card(pal), { alignItems: 'center', justifyContent: 'center', width: 150, minHeight: 140, borderWidth: 3, borderStyle: 'dashed', borderColor: pal.primary }]}>
          <T pal={pal} bold size={44} color={pal.primary}>+</T>
          <T pal={pal} bold color={pal.primary}>Add learner</T>
        </Pressable>
      </View>
      <Btn pal={pal} label="Grown-ups" icon="🔒" kind="ghost" onPress={() => go({ name: 'parent' })} />
    </Screen>
  );
}

// ---------------- Profile set-up: nickname → avatar → colours → age ----------------
export function Setup({ go, editId, done }: { go: Go; editId?: string; done: (id: string) => void }) {
  const { state, saveProfile } = useStore();
  const existing = state.profiles.find(p => p.id === editId);
  const [step, setStep] = useState(0);
  const [nick, setNick] = useState(existing?.nickname ?? '');
  const [av, setAv] = useState<AvatarParts>(existing?.avatar ?? { skin: 0, head: 0, outfit: 0, bg: 0 });
  const [theme, setTheme] = useState(existing?.theme ?? 'sunrise');
  const [older, setOlder] = useState(existing?.older ?? false);
  const pal = PALETTES[theme];
  const finish = (isOlder: boolean) => {
    const p = existing ? { ...existing, nickname: nick.trim(), avatar: av, theme, older: isOlder } : newProfile(nick.trim(), av, theme, isOlder);
    saveProfile(p); done(p.id);
  };
  const Pick = ({ n, sel, on, render, label }: { n: number; sel: number; on: (i: number) => void; render: (i: number) => React.ReactNode; label: (i: number) => string }) => (
    <View style={styles.wrap}>
      {Array.from({ length: n }, (_, i) => (
        <Pressable key={i} onPress={() => on(i)} accessibilityRole="button" accessibilityLabel={label(i)} accessibilityState={{ selected: sel === i }}
          style={{ minWidth: TAP, minHeight: TAP, borderRadius: 16, borderWidth: 3, borderColor: sel === i ? pal.ink : 'transparent', padding: 4, alignItems: 'center', justifyContent: 'center', backgroundColor: pal.card }}>
          {render(i)}
        </Pressable>
      ))}
    </View>
  );
  const dot = (c: string) => <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: c }} />;
  return (
    <Screen pal={pal}>
      <View style={styles.row}>
        <Btn pal={pal} label="Back" icon="‹" kind="ghost" onPress={() => (step ? setStep(step - 1) : go({ name: existing ? 'parent' : 'welcome' }))} />
        <T pal={pal} color={pal.muted} style={{ flex: 1, textAlign: 'right' }}>Step {step + 1} of 4</T>
      </View>
      {step === 0 && (
        <View style={{ gap: 16 }}>
          <T pal={pal} bold size={28}>What should we call you?</T>
          <T pal={pal} color={pal.muted}>A nickname only — no surname, please.</T>
          <TextInput value={nick} onChangeText={t => setNick(t.slice(0, 16))} placeholder="Nickname" accessibilityLabel="Nickname" autoFocus
            style={{ minHeight: TAP, borderRadius: 16, backgroundColor: pal.card, borderWidth: 2, borderColor: pal.primary, paddingHorizontal: 16, fontSize: 22, fontFamily: FONT.bold, color: pal.ink }} />
          <Btn pal={pal} label="Next" icon="›" disabled={!nick.trim()} onPress={() => setStep(1)} />
        </View>
      )}
      {step === 1 && (
        <View style={{ gap: 14 }}>
          <T pal={pal} bold size={28}>Make your avatar</T>
          <View style={{ alignItems: 'center' }}><Avatar parts={av} size={140} /></View>
          <T pal={pal} bold>Face</T>
          <Pick n={SKINS.length} sel={av.skin} on={i => setAv({ ...av, skin: i })} render={i => dot(SKINS[i])} label={i => `Face colour ${i + 1}`} />
          <T pal={pal} bold>Hair or hijab</T>
          <Pick n={HEADS.length} sel={av.head} on={i => setAv({ ...av, head: i })} render={i => <Avatar parts={{ ...av, head: i }} size={48} />} label={i => HEADS[i]} />
          <T pal={pal} bold>Outfit</T>
          <Pick n={OUTFITS.length} sel={av.outfit} on={i => setAv({ ...av, outfit: i })} render={i => dot(OUTFITS[i])} label={i => `Outfit colour ${i + 1}`} />
          <T pal={pal} bold>Background</T>
          <Pick n={BGS.length} sel={av.bg} on={i => setAv({ ...av, bg: i })} render={i => dot(BGS[i])} label={i => `Background ${i + 1}`} />
          <Btn pal={pal} label="Next" icon="›" onPress={() => setStep(2)} />
        </View>
      )}
      {step === 2 && (
        <View style={{ gap: 14 }}>
          <T pal={pal} bold size={28}>Pick your colours</T>
          {Object.entries(PALETTES).map(([k, p]) => (
            <Pressable key={k} onPress={() => setTheme(k)} accessibilityRole="button" accessibilityLabel={`${p.name} colours`} accessibilityState={{ selected: theme === k }}
              style={[card(p), { flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 3, borderColor: theme === k ? p.ink : 'transparent', backgroundColor: p.bg }]}>
              {[p.primary, p.secondary, p.accent].map(c => <View key={c} style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: c }} />)}
              <T pal={p} bold size={19}>{p.name}</T>
              {theme === k && <T pal={p} bold size={22} style={{ marginLeft: 'auto' }}>✓</T>}
            </Pressable>
          ))}
          <Btn pal={pal} label="Next" icon="›" onPress={() => setStep(3)} />
        </View>
      )}
      {step === 3 && (
        <View style={{ gap: 14 }}>
          <T pal={pal} bold size={28}>How old are you?</T>
          <Btn pal={pal} label="7 to 10" onPress={() => { setOlder(false); finish(false); }} kind={!older ? 'primary' : 'ghost'} a11y="Age 7 to 10, simple mode" />
          <Btn pal={pal} label="11 to 17" onPress={() => { setOlder(true); finish(true); }} kind={older ? 'primary' : 'ghost'} a11y="Age 11 to 17, adds roots and example ayah" />
          <T pal={pal} color={pal.muted}>11–17 also shows the root, part of speech and the ayah where each word first appears.</T>
        </View>
      )}
    </Screen>
  );
}

// ---------------- Home / Today ----------------
export function Home({ pal, p, go, switchUser }: { pal: Palette; p: Profile; go: Go; switchUser: () => void }) {
  const due = dueWords(p);
  const next = useMemo(() => nextLesson(p), [p]);
  return (
    <Screen pal={pal}>
      <View style={styles.row}>
        <Pressable onPress={() => go({ name: 'profile' })} accessibilityRole="button" accessibilityLabel="My profile"><Avatar parts={p.avatar} size={56} /></Pressable>
        <View style={{ flex: 1 }}>
          <T pal={pal} bold size={22}>Salaam, {p.nickname}!</T>
          <T pal={pal} color={pal.muted}>🔥 {p.streak} day streak · {Object.keys(p.words).length} words learnt</T>
        </View>
      </View>
      <View style={[card(pal), { alignItems: 'center', gap: 12 }]}>
        <Noor pal={pal} size={110} />
        {next
          ? <>
              <T pal={pal} bold size={22} center>Today: {STAGES.find(s => s.id === next.stage)!.title}, lesson {next.lesson}</T>
              <Btn pal={pal} label="Start lesson" icon="▶" onPress={() => go({ name: 'lesson', stage: next.stage, lesson: next.lesson })} style={{ alignSelf: 'stretch' }} />
            </>
          : <T pal={pal} bold size={20} center>All prototype lessons done — great work!</T>}
        {due.length > 0 && <Btn pal={pal} label={`Review ${due.length} word${due.length > 1 ? 's' : ''}`} icon="↻" kind="accent" onPress={() => go({ name: 'quiz', mode: 'review', stage: 'review', ids: due })} style={{ alignSelf: 'stretch' }} />}
      </View>
      <View style={styles.row}>
        <Btn pal={pal} label="Journey map" icon="🗺" kind="secondary" onPress={() => go({ name: 'map' })} style={{ flex: 1 }} />
        <Btn pal={pal} label="Me" kind="ghost" onPress={() => go({ name: 'profile' })} style={{ flex: 1 }} />
      </View>
      <Btn pal={pal} label="Switch learner" kind="ghost" onPress={switchUser} />
    </Screen>
  );
}

export function nextLesson(p: Profile) {
  for (const s of STAGES) for (let l = 1; l <= lessonCount(s.id); l++) if (!p.lessons[`${s.id}-${l}`]) return { stage: s.id, lesson: l };
  return null;
}
const stageDone = (p: Profile, s: string) => Array.from({ length: lessonCount(s) }, (_, i) => p.lessons[`${s}-${i + 1}`]).every(Boolean);
const stageOpen = (p: Profile, idx: number) => idx === 0 || p.stagesPassed.includes(STAGES[idx - 1].id);

// ---------------- Journey map ----------------
export function JourneyMap({ pal, p, go }: { pal: Palette; p: Profile; go: Go }) {
  const locked = [29, 28, 27];
  return (
    <Screen pal={pal}>
      <View style={styles.row}>
        <Btn pal={pal} label="Home" icon="‹" kind="ghost" onPress={() => go({ name: 'home' })} />
        <T pal={pal} bold size={22} style={{ flex: 1, textAlign: 'center' }}>Journey map</T>
      </View>
      <T pal={pal} color={pal.muted} center>From the Starter island to Juz' 30, then on towards Juz' 1.</T>
      {[...locked.map(j => ({ locked: j })).reverse(), ...STAGES.map((s, i) => ({ s, i })).reverse()].map((it, k) => {
        if ('locked' in it) return (
          <View key={k} style={[card(pal), { opacity: 0.55, flexDirection: 'row', alignItems: 'center', gap: 12 }]} accessible accessibilityLabel={`Juz' ${it.locked}, locked`}>
            <T pal={pal} size={28}>🔒</T><T pal={pal} bold size={19}>Juz' {it.locked}</T><T pal={pal} color={pal.muted} style={{ marginLeft: 'auto' }}>Coming in the full app</T>
          </View>
        );
        const { s, i } = it, open = stageOpen(p, i), passed = p.stagesPassed.includes(s.id), n = lessonCount(s.id);
        const learnt = stageWords(s.id).filter(w => p.words[w.id]).length;
        return (
          <View key={k} style={[card(pal), { gap: 10, borderWidth: 4, borderColor: passed ? pal.accent : open ? pal.primary : 'transparent', opacity: open ? 1 : 0.55 }]}>
            <View style={styles.row}>
              <T pal={pal} size={30}>{passed ? '🏮' : open ? '⭐' : '🔒'}</T>
              <View style={{ flex: 1 }}>
                <T pal={pal} bold size={21}>{s.title}</T>
                <T pal={pal} color={pal.muted}>{s.surahs} · {learnt}/{stageWords(s.id).length} words{passed ? ' · passed ✓' : ''}</T>
              </View>
            </View>
            {open && (
              <View style={styles.wrap}>
                {Array.from({ length: n }, (_, l) => {
                  const st = p.lessons[`${s.id}-${l + 1}`], avail = l === 0 || !!p.lessons[`${s.id}-${l}`];
                  return <Btn key={l} pal={pal} label={`Lesson ${l + 1}${st ? ' ' + '★'.repeat(st) : ''}`} kind={st ? 'ghost' : 'primary'} disabled={!avail} onPress={() => go({ name: 'lesson', stage: s.id, lesson: l + 1 })} />;
                })}
                <Btn pal={pal} label="Stage test" icon="🏁" kind="accent" disabled={!stageDone(p, s.id)} onPress={() => go({ name: 'quiz', mode: 'test', stage: s.id, ids: stageWords(s.id).map(w => w.id) })} a11y={`${s.title} stage test, pass mark 80 percent`} />
              </View>
            )}
          </View>
        );
      })}
    </Screen>
  );
}

// ---------------- My profile + certificate wall ----------------
export function MyProfile({ pal, p, go }: { pal: Palette; p: Profile; go: Go }) {
  return (
    <Screen pal={pal}>
      <View style={styles.row}>
        <Btn pal={pal} label="Home" icon="‹" kind="ghost" onPress={() => go({ name: 'home' })} />
      </View>
      <View style={{ alignItems: 'center', gap: 6 }}>
        <Avatar parts={p.avatar} size={130} />
        <T pal={pal} bold size={30}>{p.nickname}</T>
      </View>
      <View style={styles.row}>
        {[['🔥', `${p.streak}`, 'day streak'], ['📖', `${Object.keys(p.words).length}`, 'words learnt'], ['🏅', `${p.certs.length}`, 'certificates']].map(([i, v, l]) => (
          <View key={l} style={[card(pal), { flex: 1, alignItems: 'center', padding: 12 }]} accessible accessibilityLabel={`${v} ${l}`}>
            <T pal={pal} size={24}>{i}</T><T pal={pal} bold size={24}>{v}</T><T pal={pal} size={14} color={pal.muted} center>{l}</T>
          </View>
        ))}
      </View>
      <T pal={pal} bold size={22}>Certificate wall</T>
      {p.certs.length === 0 && <T pal={pal} color={pal.muted}>Finish a stage test to earn your first certificate.</T>}
      <View style={styles.wrap}>
        {p.certs.map((c, i) => (
          <Pressable key={i} onPress={() => go({ name: 'cert', index: i })} accessibilityRole="button" accessibilityLabel={`Open certificate ${c.title}`}
            style={{ width: 160, backgroundColor: '#FFFDF6', borderRadius: 16, borderWidth: 4, borderColor: pal.primary, padding: 12, alignItems: 'center', gap: 4 }}>
            <T pal={pal} size={26}>🏅</T><T pal={pal} bold center>{c.title}</T><T pal={pal} size={13} color={pal.muted}>{c.date}</T>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}

// ---------------- Parent area (gated) ----------------
export function Parent({ go }: { go: Go }) {
  const pal = BASE;
  const { state, setSettings, deleteProfile } = useStore();
  const [q] = useState(() => { const a = 6 + Math.floor(Math.random() * 4), b = 6 + Math.floor(Math.random() * 4); return { a, b }; });
  const [ans, setAns] = useState('');
  const [open, setOpen] = useState(false);
  if (!open) return (
    <Screen pal={pal}>
      <Btn pal={pal} label="Back" icon="‹" kind="ghost" onPress={() => go({ name: 'welcome' })} style={{ alignSelf: 'flex-start' }} />
      <T pal={pal} bold size={26}>For grown-ups</T>
      <T pal={pal}>To continue, type the answer: what is {q.a} × {q.b}?</T>
      <TextInput value={ans} onChangeText={setAns} keyboardType="number-pad" accessibilityLabel="Answer" placeholder="Answer"
        style={{ minHeight: TAP, borderRadius: 16, backgroundColor: pal.card, borderWidth: 2, borderColor: pal.primary, paddingHorizontal: 16, fontSize: 22, color: pal.ink }} />
      <Btn pal={pal} label="Continue" onPress={() => (Number(ans) === q.a * q.b ? setOpen(true) : setAns(''))} />
    </Screen>
  );
  const s = state.settings;
  const Toggle = ({ label, v, on }: { label: string; v: boolean; on: (b: boolean) => void }) => (
    <View style={[styles.row, { minHeight: TAP }]}><T pal={pal} style={{ flex: 1 }}>{label}</T><Switch value={v} onValueChange={on} accessibilityLabel={label} /></View>
  );
  return (
    <Screen pal={pal}>
      <Btn pal={pal} label="Done" icon="‹" kind="ghost" onPress={() => go({ name: 'welcome' })} style={{ alignSelf: 'flex-start' }} />
      <T pal={pal} bold size={26}>Parent area</T>
      <View style={[card(pal), { gap: 4 }]}>
        <T pal={pal} bold size={19}>Sound</T>
        <Toggle label="Word recitation" v={s.recitation} on={b => setSettings({ ...s, recitation: b })} />
        <Toggle label="Auto-play word when a card opens" v={s.autoPlay} on={b => setSettings({ ...s, autoPlay: b })} />
        <Toggle label="Sound effects (none in the prototype yet)" v={s.sfx} on={b => setSettings({ ...s, sfx: b })} />
        <T pal={pal} size={14} color={pal.muted}>No background music. All audio is stored in the app.</T>
      </View>
      <View style={[card(pal), { gap: 8 }]}>
        <T pal={pal} bold size={19}>Learners</T>
        {state.profiles.map(p => (
          <View key={p.id} style={styles.row}>
            <Avatar parts={p.avatar} size={44} /><T pal={pal} style={{ flex: 1 }}>{p.nickname}</T>
            <Btn pal={pal} label="Edit" kind="ghost" onPress={() => go({ name: 'setup', editId: p.id })} />
            <Btn pal={pal} label="Delete" kind="secondary" onPress={() => deleteProfile(p.id)} a11y={`Delete ${p.nickname}`} />
          </View>
        ))}
        {!state.profiles.length && <T pal={pal} color={pal.muted}>No learners yet.</T>}
      </View>
      <View style={[card(pal), { gap: 8 }]}>
        <T pal={pal} bold size={19}>Privacy</T>
        <T pal={pal}>Everything stays on this device. No accounts, no ads, no purchases, no tracking — free forever.</T>
      </View>
      <View style={[card(pal), { gap: 8 }]}>
        <T pal={pal} bold size={19}>About and credits</T>
        <T pal={pal}>Quran text: Tanzil Project (Uthmani 1.1), CC BY 3.0, used verbatim.</T>
        <Btn pal={pal} label="tanzil.net" kind="ghost" onPress={() => Linking.openURL('https://tanzil.net')} />
        <T pal={pal}>Word audio: QuranHive Word-by-Word Audio Dataset — © QuranHive, licensed under CC BY 4.0.</T>
        <T pal={pal}>Fonts: Amiri Quran and Nunito, SIL Open Font License 1.1.</T>
        <T pal={pal}>Word list and meanings: written by the {APP_NAME} team — DRAFT, awaiting review by a qualified Arabic scholar.</T>
        <T pal={pal} size={14} color={pal.muted}>Mascot, avatars and art are original.</T>
      </View>
    </Screen>
  );
}
