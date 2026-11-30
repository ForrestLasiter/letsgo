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

## v0.3.0 — done (2026-11-28)
- A story for every unit: 108 new stories (units 13–120) in stories2–4.js, each on its unit's topic with 3 questions in Spanish. 120 stories total, like Vamos.
- New stories are appended in unit order, so saved story progress (kept by index) is unchanged.

## v0.4.0 — done (2026-11-28)
- Recorded audio like Vamos: every English word/phrase, story line and Verb Gym form has a clip, made offline with Piper TTS (voice en_US-ljspeech-high, public domain; Opus 24 kbps). scripts/make-audio.js records new texts; validate fails on any text without a clip. Windows voices stay as an option in Ajustes.

## v0.5.0 — done (2026-11-28)
- **Units 121–140** (+120 levels → 840, 6,805 words/phrases): job interviews, renting a home, insurance, used to / would / be used to, will vs. going to, fast food & drive-thru, bus/train/subway, the passive voice, reported speech, question tags, phrasal verbs (up/out/off), dentist & eye doctor, starting a business, jobsite safety, cleaning work, wild animals & the zoo, football & baseball, social media & online safety, funerals & comfort, Psalms & Bible verses.
- **20 more stories** (140), 1,008 more recordings (8,127 clips, 33 MB).

## v0.6.0 — done (2026-11-29)
- **Web version** on GitHub Pages (https://forrestlasiter.github.io/letsgo/), progress in the browser; Windows installers on GitHub Releases.
- **Units 141–160** (+120 levels → 960, 7,666 words/phrases): phrasal verbs (on/in/down/over), gerunds & infinitives, too & enough, who/which/that, into/through/across, sound-alike words, parents & school, the pharmacy, storms & natural disasters, the DMV, becoming a citizen, taxes, talking with your boss, restaurant work, landscaping, phone calls, dates/addresses/phone numbers, credit & budgets, the life of Jesus, compliments & encouragement.
- **20 more stories** (160) with recordings.

## Next
- Bigger-milestone badges (100 / 300 / 600 levels, 25 / 60 unit tests).
- Pronunciation pairs (ship/sheep, live/leave).
- Pronunciation tips per level (silent letters, -ed endings, "th").

## v0.7.0 — done (2026-11-29)
- **1,000 levels**: units 161–167 (levels19.js; hotel, factory and warehouse, word families, arguing and making up, soccer, prefixes, Sunday school) and stories 161–167 (stories7.js).
- **No repeats**: the cross-level check now ignores capitals and punctuation; 33 near-repeats in older units were replaced.
- **Reglas de oro** (src/rules.js): 17 word rules + 18 grammar rules, explained in Spanish, with recorded English examples, search and Palabras/Gramática filter.

## v0.8.0 — done (2026-11-29)
- Reglas de oro: 27 more (13 words, 14 grammar), now 62: th, short vs. long vowels, no e before s, contractions, its/it's, bring/take, lend/borrow, fun/funny, too/very, used to, -ing after prepositions, if clauses, for/since, ago, tag questions, passive, his/her, have to and more. Word rules list before grammar.
