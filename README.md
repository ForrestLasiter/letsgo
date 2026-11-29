# Let's Go! — aprende inglés

A desktop app (Electron) that teaches **English to Spanish speakers**, level by level. It's Vamos turned around: every menu, tip and button is in Spanish, and the lessons are in English.

| Inicio | Lección |
|---|---|
| ![Home](docs/screenshots/home.png) | ![Lesson](docs/screenshots/lesson.png) |
| ![Story](docs/screenshots/story.png) | ![Verb gym](docs/screenshots/gym.png) |

- **140 units, 840 levels** (700 lessons + a unit test closing each unit), 6,805 English words and phrases — from greetings, numbers and family up through the present perfect, conditionals, the passive, reported speech, question tags, phrasal verbs, idioms, false friends, work, health, school, paperwork, church and Bible stories. Every level opens with a tip in Spanish about a mistake Spanish speakers often make.
- Each level opens with a tip **in Spanish** aimed at the mistakes Spanish speakers really make ("She works" needs the -s, no "I no like", adjectives before the noun, "pants" is always plural...).
- Question types: pick the meaning, pick the English, **type it in English**, **build the sentence**, **fill in the blank**, **match pairs**, and **listening**.
- Typing is forgiving where it should be: case, punctuation and contractions don't matter ("I'm" = "I am"), and a one-letter typo in a longer word is accepted with a spelling note.
- **Gimnasio de verbos** — 83 English verbs (55 irregular) in 4 forms: he/she/it (+s), simple past, past participle, and -ing. Wrong options are the real mistakes ("goed", "eated"). Spelling counts here.
- **Cuentos** — 140 short English stories, one per unit, with Spanish per line on demand, "Léemelo" read-aloud with line highlighting, and 3 questions each.
- Daily **Repaso** (spaced repetition), **Práctica** of your weakest words, **Tarjetas** (flashcards), **Palabras** (searchable dictionary, English or Spanish), test out of units, XP, streak, daily goal, 27 badges, and a **Progreso** page with a 12-week calendar.
- **Recorded audio** for every English word, phrase, story line and verb form (about 8,100 clips, made offline with Piper TTS, voice en_US-ljspeech-high, public domain). Listening works with no Windows voice; a Windows voice (David, Zira, Mark) and the speed can be picked in Ajustes.
- Progress is saved on this PC only (`%APPDATA%\LetsGo\progress.json`). No accounts, no internet.
- Dark, light, or match-Windows theme. Keyboard friendly: 1–4 picks an answer, Enter checks/continues.

## Run it
Double-click **`Start Lets Go.cmd`**, or run `npm start`.

## For developers
- `npm run validate` — checks course content, verb tables and theme contrast (WCAG AA).
- `npm run smoke` — plays through the app in a hidden, silent window (speech is stubbed) and saves screenshots to `out/`.
- `npm run dist` — builds a Windows installer into `dist/`.
- `node scripts/make-audio.js` — records any new words/story lines (needs Piper + the `en_US-ljspeech-high` voice in `../vamos-tools`, and ffmpeg). `npm run validate` fails if a text has no recording.
- Add content in `src/levels*.js` (`[English, Spanish]` pairs; `/` separates accepted English alternatives) and `src/stories*.js`. New content files only need a `<script>` tag in `src/index.html`; each new unit needs an icon in `UNIT_META` in `src/app.js`.
