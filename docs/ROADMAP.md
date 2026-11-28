# Let's Go! roadmap

## v0.1.0 — done (2026-11-28)
Built from Vamos, turned around for Spanish speakers learning English.
- Whole interface in Spanish; lessons, stories and the verb gym teach English.
- 12 units / 72 levels / 612 items, tips in Spanish about common mistakes.
- English answer checking: contractions, case and punctuation ignored; one-letter typo forgiven outside the gym.
- Verb gym rebuilt for English: 83 verbs × he/she/it, past, participle, -ing.
- 12 stories with Spanish questions.
- Speech through the built-in Windows English voices (test runs stub speech so they stay silent).

## v0.2.0 — done (2026-11-28)
- 108 new units: 120 units / 600 lessons (+120 unit tests) / 5,937 words and phrases, the same size as Vamos.
- Topics follow Vamos, but its Spanish-grammar units became the hard parts of English: a/an/the, object pronouns, past continuous vs. past simple, might/must, for/since, present perfect, make/do and say/tell, this/that, conditionals, past perfect, verbs + prepositions, false friends, -ing vs. to, in/on/at, countable nouns, get + adjective, adjective order, I wish / should have, linking words.
- Units 13+ are written in a compact text form (levelsN.js, parsed by LETSGO_ADD at the end of levels.js).
- Installer: npm run dist → dist/LetsGo-Setup-<version>.exe.

## Next
- Stories for units 13–120 (only units 1–12 have one; Vamos has a story per unit).
- Bigger-milestone badges (100 / 300 / 600 levels, 25 / 60 unit tests).
- Pronunciation pairs (ship/sheep, live/leave).
- Recorded English audio clips (Piper voice like Vamos) — needs a voice download, ask first.
- Pronunciation tips per level (silent letters, -ed endings, "th").
