"""Prototype word list: Al-Fatiha (starter) + An-Nas, Al-Falaq, Al-Ikhlas (Juz' 30 demo).

Sources: Tanzil Uthmani text (verbatim, CC BY 3.0), QuranHive word audio (CC BY 4.0),
our own DRAFT lemma tables (lemmas_draft.tsv, word_lemmas_draft.tsv), not yet scholar-reviewed.
No Quranic Arabic Corpus / QUL data is used.

Run: python3 pipeline/prototype/build.py <dir with QuranHive mp3s>
Writes app/assets/data/words.json, app/assets/data/ayahs.json, app/assets/audio/*.mp3
"""
import csv, json, os, shutil, sys, unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
HERE = os.path.dirname(os.path.abspath(__file__))
TANZIL = os.path.join(ROOT, "pipeline/sources/quran-uthmani.txt")
OUT_DATA = os.path.join(ROOT, "app/assets/data")
OUT_AUDIO = os.path.join(ROOT, "app/assets/audio")
STAGES = [("starter", [1]), ("30", [114, 113, 112])]  # D9 + §4 default: 114 -> first surah of the Juz'
LESSON_SIZE = 8  # D6
BASMALA_ALT = (27, 30)  # QuranHive has no 1:1 clips; 27:30 ends with the identical basmala words


def is_mark(tok):  # pause/sajdah/rub marks stand alone in Tanzil; they are not words
    return not any(unicodedata.category(c) == "Lo" for c in tok)


def load_tanzil():
    ayahs = {}
    for line in open(TANZIL, encoding="utf-8"):
        if line.strip() and not line.startswith("#"):
            s, a, t = line.rstrip("\n").split("|", 2)
            ayahs[(int(s), int(a))] = t
    return ayahs


def words_of(ayahs, s, a):
    """Word tokens of an ayah, text untouched; drops marks and the unnumbered basmala before ayah 1."""
    ws = [t for t in ayahs[(s, a)].split(" ") if not is_mark(t)]
    basmala = [t for t in ayahs[(1, 1)].split(" ") if not is_mark(t)]
    if a == 1 and s not in (1, 9) and ws[:4] == basmala:
        ws = ws[4:]
    return ws


def audio_name(ayahs, s, a, w):
    if (s, a) == (1, 1):  # map to the same word in 27:30
        n = len(words_of(ayahs, *BASMALA_ALT))
        s, a, w = BASMALA_ALT[0], BASMALA_ALT[1], n - 4 + w
        assert words_of(ayahs, *BASMALA_ALT)[w - 1] == words_of(ayahs, 1, 1)[w - n + 3]
    return f"{s:03d}_{a:03d}_{w:03d}.mp3"


def build(audio_src):
    ayahs = load_tanzil()
    assert len(ayahs) == 6236, len(ayahs)
    lemmas = {r["key"]: r for r in csv.DictReader(open(os.path.join(HERE, "lemmas_draft.tsv"), encoding="utf-8"), delimiter="\t")}
    w2l = {r["loc"]: r["lemma_keys"].split(",") for r in csv.DictReader(open(os.path.join(HERE, "word_lemmas_draft.tsv"), encoding="utf-8"), delimiter="\t")}

    seen, out, freq, used_ayahs, n_words = {}, [], {}, [], 0
    for stage, surahs in STAGES:
        stage_words = []
        for s in surahs:
            a = 1
            while (s, a) in ayahs:
                used_ayahs.append((s, a))
                for i, tok in enumerate(words_of(ayahs, s, a), 1):
                    loc = f"{s}:{a}:{i}"
                    assert loc in w2l, f"no draft lemma for {loc} {tok}"
                    n_words += 1
                    for k in w2l[loc]:
                        assert k in lemmas, f"unknown lemma key {k} at {loc}"
                        freq[k] = freq.get(k, 0) + 1
                        if k not in seen:
                            seen[k] = True
                            stage_words.append((k, loc, tok, audio_name(ayahs, s, a, i)))
                a += 1
        for n, (k, loc, tok, clip) in enumerate(stage_words):
            L = lemmas[k]
            src = os.path.join(audio_src, clip)
            assert os.path.exists(src), f"missing clip {clip} for {k}"
            out.append({
                "id": k, "lemma_ar": L["lemma_ar"], "recited_form_ar": tok, "lemma_translit": L["translit"],
                "root_ar": None if L["root_ar"] == "-" else L["root_ar"], "pos": L["pos"],
                "meaning_en": L["meaning_en"], "meaning_en_kids": L["meaning_en_kids"],
                "juz": stage, "lesson": n // LESSON_SIZE + 1, "first_ref": loc,
                "example_ref": ":".join(loc.split(":")[:2]), "frequency": None,
                "is_particle": L["is_particle"] == "1", "is_proper_noun": L["is_proper_noun"] == "1",
                "audio_file": clip, "audio_pack": stage,
                "source_ids": ["tanzil-uthmani-1.1", "quranhive-wbw-audio", "draft-lemmas-unreviewed"],
            })
    for w in out:
        w["frequency"] = freq[w["id"]]  # ponytail: frequency within the prototype surahs only; whole-Quran count needs the full lemma source
    unused = set(lemmas) - set(seen)
    assert not unused, f"lemmas never used: {unused}"
    # Quran text check: every recited form is byte-identical to a Tanzil token
    for w in out:
        s, a, i = map(int, w["first_ref"].split(":"))
        assert words_of(ayahs, s, a)[i - 1] == w["recited_form_ar"]

    os.makedirs(OUT_DATA, exist_ok=True); os.makedirs(OUT_AUDIO, exist_ok=True)
    for w in out:
        shutil.copyfile(os.path.join(audio_src, w["audio_file"]), os.path.join(OUT_AUDIO, w["audio_file"]))
    json.dump(out, open(os.path.join(OUT_DATA, "words.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    clips = sorted({w["audio_file"] for w in out})
    with open(os.path.join(ROOT, "app/src/audioMap.ts"), "w", encoding="utf-8") as f:  # Metro needs static require() calls
        f.write("// Generated by pipeline/prototype/build.py. Do not edit.\nexport const AUDIO: Record<string, number> = {\n")
        f.writelines(f"  '{c}': require('../assets/audio/{c}'),\n" for c in clips)
        f.write("};\n")
    json.dump({f"{s}:{a}": ayahs[(s, a)] for s, a in used_ayahs}, open(os.path.join(OUT_DATA, "ayahs.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

    by = {}
    for w in out:
        by.setdefault(w["juz"], []).append(w)
    print(f"words read: {n_words}  lemmas: {len(out)}  clips: {len(out)}")
    for st, ws in by.items():
        print(f"stage {st}: {len(ws)} lemmas, {max(w['lesson'] for w in ws)} lessons, particles {sum(w['is_particle'] for w in ws)}, proper nouns {sum(w['is_proper_noun'] for w in ws)}")


if __name__ == "__main__":
    build(sys.argv[1])
