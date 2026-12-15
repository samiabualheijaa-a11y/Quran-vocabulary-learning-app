import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

// ponytail: AsyncStorage for the prototype (works in a sandboxed web frame); D4's expo-sqlite comes with the real build.
export type AvatarParts = { skin: number; head: number; outfit: number; bg: number };
export type Cert = { stage: string; title: string; words: number; date: string };
export type WordProgress = { box: number; due: string }; // 5 boxes, D6
export type Profile = {
  id: string; nickname: string; avatar: AvatarParts; theme: string; older: boolean;
  words: Record<string, WordProgress>; lessons: Record<string, number>; // "stage-lesson" -> stars
  stagesPassed: string[]; certs: Cert[]; streak: number; lastDay: string;
};
export type Settings = { sfx: boolean; recitation: boolean; autoPlay: boolean };
type State = { profiles: Profile[]; settings: Settings };

const KEY = 'word-lantern-v1';
const INTERVALS = [1, 2, 4, 8, 16]; // days for boxes 1..5 (D6)
export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addDays = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return today(d); };

export function review(p: WordProgress | undefined, correct: boolean): WordProgress {
  const box = correct ? Math.min(5, (p?.box ?? 0) + 1) : 1;
  return { box, due: addDays(INTERVALS[box - 1]) };
}
export const dueWords = (p: Profile) => Object.entries(p.words).filter(([, w]) => w.due <= today()).map(([id]) => id);

function bumpStreak(p: Profile): Profile {
  const t = today();
  if (p.lastDay === t) return p;
  return { ...p, streak: p.lastDay === addDays(-1) ? p.streak + 1 : 1, lastDay: t };
}

const Ctx = createContext<{
  state: State; ready: boolean;
  saveProfile: (p: Profile) => void; deleteProfile: (id: string) => void;
  update: (id: string, f: (p: Profile) => Profile) => void; setSettings: (s: Settings) => void;
} | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>({ profiles: [], settings: { sfx: true, recitation: true, autoPlay: false } });
  const [ready, setReady] = useState(false);
  useEffect(() => {
    AsyncStorage.getItem(KEY).then(s => { if (s) setState(JSON.parse(s)); }).catch(() => {}).finally(() => setReady(true));
  }, []);
  const commit = (f: (s: State) => State) => setState(s => {
    const n = f(s);
    AsyncStorage.setItem(KEY, JSON.stringify(n)).catch(() => {}); // storage may be unavailable in a sandboxed web view
    return n;
  });
  const value = {
    state, ready,
    saveProfile: (p: Profile) => commit(s => ({ ...s, profiles: s.profiles.some(x => x.id === p.id) ? s.profiles.map(x => (x.id === p.id ? p : x)) : [...s.profiles, p] })),
    deleteProfile: (id: string) => commit(s => ({ ...s, profiles: s.profiles.filter(p => p.id !== id) })),
    update: (id: string, f: (p: Profile) => Profile) => commit(s => ({ ...s, profiles: s.profiles.map(p => (p.id === id ? bumpStreak(f(p)) : p)) })),
    setSettings: (settings: Settings) => commit(s => ({ ...s, settings })),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useStore = () => useContext(Ctx)!;

export const newProfile = (nickname: string, avatar: AvatarParts, theme: string, older: boolean): Profile => ({
  id: String(Date.now()), nickname, avatar, theme, older, words: {}, lessons: {}, stagesPassed: [], certs: [], streak: 0, lastDay: '',
});
