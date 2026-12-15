# Project status — ON HOLD (2026-12-15)

## Done
- P1 licences (`docs/planning/01-licences.md`), permission drafts R1–R9 (not sent), P6 visual identity options.
- Agents (`.claude/agents/`) and `/next` loop; CLAUDE.md §11.
- Prototype: `app/` (Expo SDK 58) + `pipeline/prototype/` (draft word list, 56 lemmas: Al-Fatiha + suras 114–112).
- Private web link (owner-only until shared on claude.ai): https://claude.ai/artifact/UjmcUK8gngd38ohWRrq3Ph

## Not done (resume here)
1. Review/check/approve the prototype with the §11 agents (it has not been through them).
2. 2-page project brief for data owners.
3. Full construction plan (P14 pulled forward).
4. Update R1/R4/R9 to reference the brief and prototype link; Sami sends R1 (QUL) and R4 (Corpus).
5. Sami: pick the look (P6), find an Arabic reviewer (D12), sign in to QUL.

## Rebuild the web prototype
```bash
cd app && npm install && EXPO_OFFLINE=1 npx expo export -p web && python3 scripts/relative_web.py dist
```
