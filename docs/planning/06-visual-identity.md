# P6 — Visual identity (3 options each; Sami picks one of each)

The options can be mixed and matched. Every mascot is an invented character, not based on any existing brand. Name availability has **not** been checked: Sami should search the App Store, Google Play and the UK IPO trademark register before choosing.

## 1. App name
| # | Name | Meaning / why | Notes |
|---|---|---|---|
| N1 | **Kalima Trail** | *kalima* = "word"; the trail is the journey map | Easy to say in English; fits the islands/trail map |
| N2 | **Word Lantern** | Each word lights the way; lit stages = lanterns | Pairs naturally with mascot M1 |
| N3 | **Qamar Words** | *qamar* = moon; the stages are a night-sky path, Juz' 30 → 1 | Pairs with palette P-B |

## 2. Mascot concept (original)
| # | Mascot | Personality | How it animates (never the Arabic word itself) |
|---|---|---|---|
| M1 | **Noor**, a small round paper lantern with big eyes and stubby legs | Calm, encouraging, a little shy; glows brighter when you are right | Hops beside the card; glows on correct; dims and wobbles gently on wrong; floats up with sparks at stage end |
| M2 | **Fenn**, a fennec-fox explorer with a backpack and map | Curious and playful; the "trail guide" | Points at the next island; jumps on correct; scratches its head on wrong; plants a flag on certificate |
| M3 | **Zaytun**, a sprouting olive seedling in a pot | Grows one leaf per lesson, so the growth is visible | Sways; sprouts a leaf on lesson finish; blossoms on certificate |

Rules for all three: no human or religious figures, no text on the mascot body, and a simple shape so it can be drawn as Lottie vectors in-house.

## 3. Colour palette (contrast computed by `contrast_check.py`; all pairs ≥ 4.5:1)
| # | Name | Background | Primary | Secondary | Accent | Ink (text) |
|---|---|---|---|---|---|---|
| P-A | **Sunrise Garden** | cream `#FFF8EC` | teal `#00756A` | coral `#C2410C` | sun `#FFC83D` | `#1F2A44` |
| P-B | **Night Sky** | sky `#EEF4FF` | indigo `#3B3FB6` | violet `#7A3DB8` | star gold `#FFD166` | `#14213D` |
| P-C | **Oasis** | sand `#FBF3E4` | green `#2E7D32` | blue `#1565C0` | orange `#FFA94D` | `#2B2118` |

Measured ratios (output of `python3 docs/planning/contrast_check.py`):
| Text pair | P-A | P-B | P-C |
|---|---|---|---|
| ink on background | 13.50 | 14.47 | 14.28 |
| white on primary | 5.60 | 8.16 | 5.13 |
| white on secondary | 5.18 | 6.59 | 5.75 |
| ink on accent | 9.22 | 11.08 | 8.28 |
| ink on white card | 14.26 | 15.97 | 15.75 |
| primary text on background | 5.30 | 7.39 | 4.65 |

Rule: the accent colours (yellow and orange) only ever carry **dark** text, never white. Correct/wrong feedback always uses ✓/✗ icons as well as colour. The profile colour themes (D10) reuse these three palettes, so children choose between them.

## 4. Font pairing (all OFL 1.1, verdict Use in `01-licences.md`)
| # | Quran Arabic | UI (Latin) | Feel |
|---|---|---|---|
| F1 | **Amiri Quran** | **Nunito** (rounded, very legible) | Warm and calm; safest for ages 7–17 |
| F2 | **Amiri Quran** | **Baloo 2** (chunky, friendly) | Most playful; best for the younger mode |
| F3 | **Scheherazade New** | **Fredoka** (soft, round) | Bold and clear Arabic; cartoony UI |

Arabic size: at least 2× the UI body size on cards. The Arabic font must pass the P4 render test on every Tanzil Uthmani mark before it is final. KFGQPC stays a fallback pending R6.

## 5. Mood board (description, one page)
- **Overall:** a picture-book adventure at golden hour. Soft rounded shapes, flat colour with one gentle gradient, generous white space. It should feel safe, bright and calm, never noisy or casino-like.
- **Journey map:** 30 small islands (or stars, for P-B) joined by a dotted trail that winds bottom → top, Juz' 30 at the bottom. Locked islands are grey with a padlock and a label; done islands glow with the accent colour and a small flag; the current island bobs gently.
- **Cards:** big white rounded cards (radius 24) with a soft shadow. The Arabic word is centred and large, with the round speaker button to its right (RTL-aware). The English meaning appears after the flip, in the UI font.
- **Texture and pattern:** a light geometric pattern (8-point stars, low opacity) only in headers and on certificates, never behind the Arabic text.
- **Certificates:** a cream paper look, a border in the palette's primary colour, a geometric corner ornament, the mascot holding a ribbon, and a large clear nickname. They should look like something a child is proud to show.
- **Iconography:** chunky 2 px-stroke rounded icons, always with a text label.
- **Avoid:** photos, any depiction of prophets or religious figures, imagery of real places used as decoration, the Arabic text used as a pattern or rotated, neon colours, flashing.

**Recommended set (my suggestion, not a decision):** N2 Word Lantern + M1 Noor + P-A Sunrise Garden + F1 Amiri Quran/Nunito. They work together: the lantern lights the islands, and the palette is warm.
