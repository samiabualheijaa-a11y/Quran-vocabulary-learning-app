# Quran Vocabulary App — Claude Code Handover v2 (Detailed Planning Phase)

Owner: Sami · Revised: 2026-12-15 (v3: adds word audio) · Supersedes v1 and v2
Background spec: "Quran Vocabulary App – Product Spec v0.1" (Claude Doc, updated 2026-12-15 to match). If the spec and this handover disagree, this handover wins.

## 1. What we are building
- A **100% free** phone and tablet app (Android and iOS) for children and teenagers aged 7–17. It teaches the English meanings of Quranic Arabic words.
- Each **dictionary word (lemma)** is taught once, at its first appearance, going from **Juz' 30 back to Juz' 1**.
- **Every word has a play button that recites it in Arabic.**
- **Kid-first design:** simple, bright and catchy, with attractive animation, profiles children can customise, and a **certificate for every stage completed**.
- Works **fully offline**. Progress is stored **on the device only**. Several child profiles can share one device.
- No ads, no purchases, no subscriptions, no accounts — now or later.

## 2. Decisions already made (do not reopen)
| # | Decision |
|---|---|
| D1 | The unit is the lemma, not every spelling, and not the root |
| D2 | Free forever: no payments, no in-app purchases, no ads, no paid tier |
| D3 | Progress is stored on the device. No child accounts, no email, no surname, no photos |
| D4 | Stack: React Native + Expo (TypeScript), Expo Router, expo-sqlite, EAS Build/Submit |
| D5 | No third-party analytics; no data leaves the device in v1 |
| D6 | Lessons have 8 new words; spaced repetition uses 5 boxes (reviewed after 1/2/4/8/16 days); a stage unlocks at 80% on the previous stage's test |
| D7 | Two age modes: 7–10 (simple) and 11–17 (adds root, part of speech and example ayah) |
| D8 | Arabic text comes from the Tanzil Uthmani text, used **verbatim** (CC BY 3.0, credit Tanzil and link to tanzil.net) |
| D9 | **Stage = one Juz'.** Completing a stage (all lessons + passing the stage test) awards a certificate |
| D10 | Profiles can be customised: nickname, avatar, favourite colour theme, age mode |
| D11 | **A play button on every word** recites it in Arabic, in the MVP. Audio works offline: Juz' 30 and starter-pack audio ship with the app; each later stage's audio downloads once when that stage unlocks, then plays offline. No personal data is sent with the download |
| D12 | **English meanings (`meaning_en`, `meaning_en_kids`) are written in-house**, using public-domain dictionaries (Lane's Lexicon; Penrice 1873) as reference, and checked by a qualified Arabic reviewer. Third-party word-by-word meanings are used only if written permission arrives (Sami, 2026-12-15) |
| D13 | **Word audio: QuranHive word-by-word dataset (CC BY 4.0)** is the first choice. Fall-back: ayah audio cut with quran-align timings (CC BY 4.0), only with the reciter's/publisher's permission. QuranicAudio files are not used (personal use only) |

## 3. Kid-first design brief (apply to every screen)
**Look and feel**
- Simple: one main action per screen, big tap targets (at least 56 pt), very little text, icons with labels.
- Catchy: a bright, friendly palette; rounded shapes; one original mascot (an invented character, not based on any existing brand) who guides, cheers and celebrates.
- Arabic words are large and clear, in a Quran-quality font. The Arabic is never squashed, rotated or used as decoration.
- The Juz' path is a **journey map** (for example a trail of 30 islands or stars). The learner moves from Juz' 30 towards Juz' 1, and completed stages light up.

**Animation**
- Short and rewarding: a card flip on reveal, a bounce on a correct answer, a gentle shake on a wrong one, confetti or stars when a lesson finishes, and a bigger celebration plus the certificate reveal when a stage finishes.
- Each animation is 0.3–1.5 s, can be skipped, and never blocks the next tap.
- Respect the phone's "reduce motion" setting: show a simple fade instead.
- Animation libraries: React Native Reanimated for UI motion; Lottie (lottie-react-native) for character and celebration animations. Use only animation files that are made in-house or that have a licence allowing free use in apps.
- Arabic Quran words are never animated in a playful way (no spinning, bouncing or squashing of the word itself). Animate the card or mascot around the word instead.

**Word audio (play button)**
- A round speaker button next to every Arabic word: lesson cards, reviews, quizzes, the word list and the example ayah.
- One tap recites the word; tapping again replays it. While it plays, the button pulses gently and the word is highlighted.
- It plays **the word as recited in the Quran at its first appearance** (the bare dictionary form may never be recited). Store both forms; show and play the recited form.
- Optional auto-play when a card opens (setting in the parent area; default to be decided).
- A "listen and choose" quiz type: hear the word, pick its meaning.
- If the audio for a stage is not downloaded yet, the button shows a small download icon and works as soon as the pack has finished downloading.

**Sound**
- Sound effects can be switched off. The word recitation is separate from sound effects and has its own volume or mute control. **No background music by default** (many families prefer this). Music, if it is added later, must be opt-in in the parent area.

**Profiles (customisable)**
- Set-up takes under 60 seconds: nickname → avatar → colour theme → age mode.
- Avatar builder made from pre-drawn parts (face, hair or hijab, outfit, accessory, background) plus avatar frames unlocked by certificates. No photos and no camera.
- Content rules for avatars: no depictions of prophets or religious figures; modest outfits.
- The profile screen shows the avatar, a streak, words learnt, and a **certificate wall**.
- Profiles are edited or deleted behind the parental gate.

**Rewards and certificates**
| Achievement | Reward |
|---|---|
| Lesson completed | Stars (1–3, based on score) + mascot cheer |
| 7-day streak | Badge |
| **Stage (Juz') completed** | **Certificate** + a new avatar item + that stage lights up on the map |
| Starter pack of common words completed | "Starter" certificate |
| All 30 Juz' completed | Final "Quran Word Master" certificate |

Certificate contents: the child's nickname, the stage name (for example "Juz' 30 – Juz' 'Amma"), the number of words learnt, the date, the mascot, and the app name. Certificates are generated **on the device** and stored on the certificate wall. **Saving or sharing a certificate as an image or PDF sits behind the parental gate.**

**Accessibility**
- Text contrast at least 4.5:1; text sizes follow the phone's settings; screen-reader labels on all buttons.
- Colour is never the only signal (a correct answer gets ✓ plus colour).

## 4. Defaults still open (use them, but flag them in the plan)
- Surah order within a Juz': 114 → first surah of that Juz' (the order children memorise in).
- Common small words (particles) form a starter pack before Juz' 30.
- App name, mascot and colour palette: Claude Code proposes 3 options; Sami chooses.
- Publisher (personal or company account): not decided.

## 5. Licences — settle first
- The app is **free**, so the commercial-use problem goes away. Some sources still restrict redistribution or require credit, so every source needs written terms.
- Preferred source: **Quranic Universal Library (QUL, Tarteel)** for morphology, lemmas and English word-by-word meanings: https://qul.tarteel.ai/resources. Each resource has its own licence. The English word-by-word meanings may belong to Greentech Apps Foundation (QuranWBW).
- Alternative: the Quranic Arabic Corpus. Its FAQ asks for non-commercial, research-only use; confirm that a free educational app qualifies.
- Backup lemma source: QuranMorph (Birzeit): https://sina.birzeit.edu/quran
- **Word audio:** options are per-word recordings, or ayah recitations cut at word timestamps (QUL offers recitations with word-level timing). The rights belong to the reciter or publisher; get written permission to bundle and redistribute.
- Fonts, Lottie animations, sound effects and avatar art also need licences that allow free use in apps.
- **Lemma source is the open risk:** every lemma dataset found derives from the Quranic Arabic Corpus, whose FAQ allows only non-commercial **research** use. Do not run the pipeline on lemma data until R4 (Corpus) or R1 (QUL) is answered. Contingency if both refuse: lemmatise by hand, Juz' by Juz', with a qualified reviewer (see `01-licences.md`).
- **Do not build the pipeline on any data source until its licence is recorded in `docs/planning/01-licences.md`.** Draft permission requests for Sami to post or send himself. Never post or send them yourself.

## 6. Detailed planning phase — tasks and deliverables
Put all outputs in `docs/planning/`. Keep each document dense: tables and bullets, at most 3 pages each.

| # | Task | Deliverable | Done when |
|---|---|---|---|
| P1 | Licence check: Tanzil, QUL morphology, QUL English word-by-word, word audio (reciter), font, animations, sound effects, art | `01-licences.md` (source, URL, licence, redistribution allowed Y/N, attribution text, evidence) + draft permission requests | Every item is marked Use / Ask / Reject |
| P2 | Data acquisition: file formats, field mapping, Juz' boundary table, how word locations line up across sources, word-audio source and format, estimated audio size per Juz' | `02-data-sources.md` | The fields map to `words` (section 7) with no gaps; audio size per Juz' measured |
| P3 | Word-list pipeline design (Python): steps, how prefixes/suffixes are handled, removing repeats, the Juz' 30→1 walk, validation checks | `03-pipeline-design.md` + `pipeline/README.md` | Sami signs off the design |
| P4 | **Prototype run for Juz' 30 only** (only once P1 = Use) | `data/juz30_words.json` + Juz' 30 audio clips + `04-juz30-report.md` (counts, particles, proper nouns, 20 sample meanings, 20 sample clips checked) | The counts reproduce on a second run; every Juz' 30 word has a clip |
| P5 | Curriculum: lessons per stage, starter pack, stage-test rules, age-mode differences | `05-curriculum.md` | Lesson table for Juz' 30 complete |
| P6 | Visual identity: 3 options each for app name, mascot concept, colour palette and font pairing, with a 1-page mood board description | `06-visual-identity.md` | Sami picks one of each |
| P7 | Screens and UX: navigation map, wireframes in words for every screen, journey map, Arabic right-to-left rules, tablet layout | `07-screens-ux.md` | All screens in section 8 specified |
| P8 | Animation, sound and play-button spec: every animation (trigger, duration, library, reduce-motion fallback), every sound, and the play button's states (ready, playing, not downloaded, error) | `08-animation-sound-audio.md` | Every interaction in P7 has an entry |
| P9 | Profiles and avatar builder: parts list, unlock rules, set-up flow, parental-gate actions | `09-profiles-avatars.md` | Set-up flow takes under 60 s on paper |
| P10 | Rewards and certificates: reward rules, certificate layout (with a sketch in words), on-device generation method, certificate wall, save/share behind the parental gate | `10-rewards-certificates.md` | All 32 certificates (starter + 30 stages + final) are defined |
| P11 | App data model + spaced-repetition rules (SQLite schema incl. profiles, avatars, rewards and certificates) | `11-app-data-model.md` + `schema.sql` | Schema covers every screen |
| P12 | Compliance checklist: Google Play Families policy, Apple Kids Category (1.3 / 5.1.4, parental gate), UK Children's Code, privacy policy outline ("we collect nothing") | `12-compliance.md` | Every item has an owner and a phase |
| P13 | Repo and build plan: folder structure, Expo config, dependencies list (each one justified), lint/test, EAS | `13-repo-and-build.md` | Ready for Sami to approve "start build" |
| P14 | Build plan: ordered tasks, each with acceptance criteria and a rough effort estimate, plus a test plan with 5 children aged 7–17 | `14-build-plan.md` | Every screen, animation, reward and pipeline step is covered |

Order: P1 → P2 → P3 → P4. P5–P13 can run alongside them (P6 before P7–P10). P14 comes last.

## 7. Target content schema (`words`)
`id, lemma_ar, recited_form_ar, lemma_translit, root_ar, pos, meaning_en, meaning_en_kids, juz, lesson, first_ref (s:a:w), example_ref, frequency, is_particle, is_proper_noun, audio_file, audio_pack (juz), source_ids`

## 8. MVP screens
| Screen | Purpose |
|---|---|
| Welcome / choose profile | Avatar tiles; "+" to add a profile |
| Profile set-up and edit | Nickname, avatar builder, colour theme, age mode |
| Home / Today | Mascot, today's lesson, reviews due, streak |
| Journey map | Juz' 30 → 1, locked and unlocked stages, % mastered |
| Lesson | Flashcards with flip animation and a play button on every word |
| Practise and quiz | Multiple choice both ways, match pairs, listen-and-choose, celebration at the end |
| Stage test | 20 words; pass mark 80% |
| Certificate reveal | Animated reveal + certificate wall entry |
| My profile | Avatar, stats, badges, certificate wall |
| Parent area (gated) | Manage profiles, sound on/off, word-audio auto-play, audio downloads, save or share certificates, about/credits |

## 9. Working rules for Claude Code
- **Ask Sami before acting if any instruction is unclear.** Once a plan is confirmed, keep the back-and-forth to a minimum: the §11 agents decide everything except the Sami-only gates.
- Never change or "correct" the Quran text. Show it exactly as the source gives it.
- Use the simplest option that works. Every new dependency must be justified in P13.
- All art, mascot and animation must be original or properly licensed. No existing characters or brands.
- Do not create store or developer accounts, accept terms, post on GitHub or send email. Prepare drafts and hand them to Sami.
- Every count you report comes from running code, never from an estimate.
- Finish each task with a 3-line summary: what was produced, the open questions, and the next task.

## 10. Out of scope for this phase
Recording new audio, cloud backup (Phase 2, if ever), store submission. (App code is now allowed — Sami, 2026-12-15 — built through the §11 loop.)

## 11. Agent workflow (Sami, 2026-12-15 — overrides "Sami signs off / picks" in §6)
Agents live in `.claude/agents/`; run the loop with `/next [task-id] [--until <task-id>]`.

| Step | Agent | Writes to `docs/work/<task-id>.md` |
|---|---|---|
| 1 Plan | `planner` | `## Plan`, Status PLANNED (or BLOCKED + questions) |
| 2 Build | `coder` | code/docs + `## Build log`, Status BUILT |
| 3 Review + check (parallel) | `reviewer`, `checker` | `## Review` PASS/CHANGES, `## Check` PASS/FAIL |
| 4 Fix loop | `coder` | max 3 rounds, then NEEDS SAMI |
| 5 Approve | `approver` | `## Approval`, APPROVED / REJECTED / NEEDS SAMI |
| 6 Commit + push | orchestrator (main session) | only after APPROVED |

**The approver gives final approval** in place of Sami, except for these **Sami-only gates** (things only he can do or legally decide):
- Sending permission requests, and changing any licence verdict to **Use** (needs his written evidence in `docs/planning/evidence/`).
- Creating store or developer accounts, accepting terms, signing in to QUL or other services, store submission, choosing the publisher.
- Choosing the app name, mascot, palette and fonts (P6) — personal/brand choice.
- Running the test sessions with real children (P14).
Where a task hits a gate, the approver sets NEEDS SAMI and the loop moves to the next unblocked task.
