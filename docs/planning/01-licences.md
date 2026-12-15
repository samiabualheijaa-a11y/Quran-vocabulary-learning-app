# P1 — Licence check

Date checked: **2026-12-15** for every row. Verdicts: **Use** = OK to build on now · **Ask** = needs written permission or confirmation (drafts in `01-permission-requests.md`) · **Reject** = do not use.
"Unverified – blocked" = this session's network refused the host, so the primary page was not read. Nothing below is filled in from memory.

## Summary
| Item | Chosen / candidate | Verdict |
|---|---|---|
| Quran text | Tanzil Uthmani | **Use** (primary page still to recheck) |
| Morphology / lemmas | QUL word-lemma (derived from Quranic Arabic Corpus) | **Ask** |
| English word-by-word | QUL English WBW (credited to QuranWBW.com) | **Ask** |
| Fallback morphology | Quranic Arabic Corpus v0.4 | **Ask** |
| Backup morphology | QuranMorph (Birzeit) | **Ask** (unverified – blocked) |
| Word audio | QUL word-timed recitation / QuranWBW word audio / ReciteQuran | **Ask** (all three) |
| Arabic Quran font | Amiri Quran (OFL) | **Use**; KFGQPC / QPC Hafs = **Ask** |
| UI font | Nunito / Baloo 2 / Fredoka (OFL) | **Use** |
| Lottie, sound effects, avatar art | Made in-house or commissioned | **Use** if made in-house; third-party libraries are unverified |

**Blocks P4:** morphology, English meanings and word audio are all **Ask**. Per CLAUDE.md §5, the pipeline cannot start until they are **Use**.

## Detail
| # | Source | URL | Licence | Redistrib. | Attribution text | Evidence (quote · where · date) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Tanzil Uthmani text | https://tanzil.net/download | CC BY 3.0 + terms of use | **Y**, verbatim only | "Quran text: Tanzil Project — tanzil.net" + keep the copyright block in data files | "Permission is granted to copy and distribute verbatim copies of this text, but CHANGING IT IS NOT ALLOWED." "…can be used in any website or application, provided that its source (Tanzil Project) is clearly indicated, and a link is made to tanzil.net". Read from the header block mirrored in Tarteel's official repo `github.com/TarteelAI/quran-assets/text/README.md`. tanzil.net itself: **unverified – blocked** | **Use** (recheck tanzil.net when it can be reached) |
| 2 | QUL word-lemma morphology | https://qul.tarteel.ai/resources/morphology/word-lemma | **"Licence: Not yet confirmed"** | Unclear | TBC; QUL credits "Dr. Kais Dukes — original digitized Quran morphology" and "Mustafa Jibaly — improving… morphology" | Resource page, licence field: "Licence Not yet confirmed". QUL FAQ: "Some data may have restrictions or require attribution… review the licensing information provided by each resource's author". qul.tarteel.ai/credits | **Ask** |
| 2b | QUL word-root / word-stem | …/morphology/quran-word-roots, …/word-stem | "Not yet confirmed" | Unclear | as 2 | Same licence field on both pages | **Ask** (same request as 2) |
| 3 | QUL English word-by-word | https://qul.tarteel.ai/resources/translation/english-word-by-word-translation | **"Not yet confirmed"** | Unclear | TBC — likely QuranWBW.com and/or Greentech | QUL credits: "QuranWBW.com — For providing word-by-word translations"; Greentech Apps Foundation is listed as an organisation, with no resource named. Whether Greentech owns it is **not established** | **Ask** (QUL + QuranWBW + Greentech) |
| 4 | Quranic Arabic Corpus v0.4 | https://corpus.quran.com/download | "GNU General Public License" + verbatim-only terms | Y verbatim; derived works unclear | "Quranic Arabic Corpus — corpus.quran.com" | File header: "License: GNU General Public License… Permission is granted to copy and distribute verbatim copies of this file, but CHANGING IT IS NOT ALLOWED… can be used in any website or application, provided its source… is clearly indicated". Read from the mirror `github.com/asim/reminder/arabic/morphology/ATTRIBUTION.txt`. The FAQ wording ("non-commercial / research") is **unverified – blocked** | **Ask** — the GPL plus "no changes" terms conflict with a derived lemma list shipped through app stores |
| 4b | mustafa0x/quran-morphology (Corpus fork) | github.com/mustafa0x/quran-morphology | No LICENSE file (404) | N | — | README: "This is a fork of Quranic Arabic Corpus Morphology v0.4" | **Reject** as an independent source |
| 5 | QuranMorph (Birzeit) | https://sina.birzeit.edu/quran | — | Unclear | — | **Unverified – blocked** | **Ask** (backup only) |
| 6 | Audio A: QUL ayah recitations with word segments (e.g. Husary *Muallim*, Minshawi *with kids*, Afasy) | https://qul.tarteel.ai/resources/recitation/mahmoud-khalil-al-husary-muallim | **"Not yet confirmed"** | Unclear | Reciter + audio host + "word timings: QUL / Collin Fair" | Page tags: "With segments"; licence field "Not yet confirmed". Credits: "EveryAyah.com and QuranicAudio.com — collecting and providing Quran recitations"; "Collin Fair — original word-by-word timestamps". Rights sit with the reciter/publisher | **Ask** |
| 7 | Audio B: QuranWBW word audio | github.com/marwan/quranwbw | No LICENSE file (404) → all rights reserved | N without permission | TBC | README: "all word-by-word audio files are served from our CDN". quranwbw.com itself: **unverified – blocked** | **Ask** |
| 8 | Audio C: ReciteQuran.com (word-by-word recitation by Imam Wisam Sharieff) | reciteQuran.com | — | Unclear | TBC | QUL credits: "Sami Rifai and ReciteQuran.com — For providing wbw and tajweed recitations of Imam Wisam Sharieff". Site not read (host not in the allowlist) | **Ask** |
| 9 | Amiri Quran font | github.com/google/fonts/tree/main/ofl/amiriquran | SIL OFL 1.1 | **Y** (bundle; do not sell the font alone) | Ship OFL.txt in about/credits | "Copyright 2010-2022 The Amiri Quran Project Authors… licensed under the SIL Open Font License, Version 1.1" — OFL.txt | **Use** (P4: check it renders every Tanzil Uthmani mark) |
| 10 | Scheherazade New (Arabic backup) | …/ofl/scheherazadenew | OFL 1.1 | Y | OFL.txt | "Copyright (c) 1994-2026, SIL Global… SIL Open Font License, Version 1.1" | **Use** |
| 11 | KFGQPC / QPC Hafs font | https://qul.tarteel.ai/resources/font/qpc-hafs-font | **"Not yet confirmed"** | Unclear | King Fahd Complex | QUL credits: "King Fahd Quran Printing Complex — publishing many of the original images and fonts". The KFGQPC site was not read | **Ask** |
| 12 | Me Quran font | …/resources/font/me-quran-font | "Not yet confirmed" | Unclear | — | Licence field | **Ask** (only if Amiri fails P4) |
| 13 | UI fonts: Nunito, Baloo 2, Fredoka, Lexend | github.com/google/fonts/tree/main/ofl/… | OFL 1.1 | Y | OFL.txt per font | Each OFL.txt: "…licensed under the SIL Open Font License, Version 1.1". Lexend has a Reserved Font Name ("RevReading Lexend"), so it can only be shipped unmodified | **Use** |
| 14 | Lottie animations | — | In-house: owned by the app | Y | none | Plan: make in-house or commission with a written assignment of rights. LottieFiles' free licence was **not read** (host not in the allowlist) | **Use** (in-house) · third-party = **Ask** |
| 15 | Sound effects | — | In-house / commissioned | Y | none | Same approach as 14. CC0 packs were not checked | **Use** (in-house) · third-party = **Ask** |
| 16 | Avatar art | — | Commissioned, rights assigned in writing | Y | Artist credit (optional) | No third-party art planned; the art follows the content rules in CLAUDE.md §3 | **Use** |
| — | QUL platform code (FYI) | github.com/TarteelAI/quranic-universal-library | MIT | Y | — | LICENSE: "MIT License, Copyright (c) 2024-present Tarteel, Inc". **Covers the code only, not the data** | n/a |

## Notes for Sami
- QUL downloads need a free account ("Downloads need a free account"). You need to sign in and download the files yourself; I must not create accounts.
- Hosts not read in this session: **tanzil.net, corpus.quran.com, quranwbw.com, sina.birzeit.edu** (refused by the proxy). Also not tried, because they are outside the allowlist: reciteQuran.com, lottiefiles.com, KFGQPC site. Allow them in the environment settings, or paste their pages in, and I'll replace the mirror-based evidence.
- GPL question (row 4): if the Corpus is the lemma source, the derived word list may have to be published under GPL. That could be fine for a free app, but you should decide it before P3.
