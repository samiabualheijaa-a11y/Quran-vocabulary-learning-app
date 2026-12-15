import wordsJson from '../assets/data/words.json';
import ayahsJson from '../assets/data/ayahs.json';

export type Word = {
  id: string; lemma_ar: string; recited_form_ar: string; lemma_translit: string; root_ar: string | null; pos: string;
  meaning_en: string; meaning_en_kids: string; juz: string; lesson: number; first_ref: string; example_ref: string;
  frequency: number; is_particle: boolean; is_proper_noun: boolean; audio_file: string; audio_pack: string;
};

export const WORDS = wordsJson as Word[];
export const AYAHS = ayahsJson as Record<string, string>;

export type Stage = { id: string; title: string; subtitle: string; surahs: string };
// Journey order: starter first, then Juz' 30 towards Juz' 1 (only these two have content in the prototype).
export const STAGES: Stage[] = [
  { id: 'starter', title: 'Starter', subtitle: 'Al-Fatiha', surahs: 'Al-Fatiha' },
  { id: '30', title: "Juz' 30", subtitle: "Juz' 'Amma (demo: 3 surahs)", surahs: 'An-Nas · Al-Falaq · Al-Ikhlas' },
];

export const stageWords = (stage: string) => WORDS.filter(w => w.juz === stage);
export const lessonWords = (stage: string, lesson: number) => WORDS.filter(w => w.juz === stage && w.lesson === lesson);
export const lessonCount = (stage: string) => Math.max(0, ...stageWords(stage).map(w => w.lesson));
export const meaning = (w: Word, older: boolean) => (older ? w.meaning_en : w.meaning_en_kids);

export const SURAH_NAMES: Record<string, string> = { '1': 'Al-Fatiha', '112': 'Al-Ikhlas', '113': 'Al-Falaq', '114': 'An-Nas' };
export const refLabel = (ref: string) => {
  const [s, a] = ref.split(':');
  return `${SURAH_NAMES[s] ?? 'Surah ' + s} ${s}:${a}`;
};

export function shuffle<T>(xs: T[]): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
