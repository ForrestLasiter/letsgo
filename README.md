# Let's Go! — aprende inglés

An app that teaches **English to Spanish speakers**, level by level. It's Vamos turned around: every menu, tip and button is in Spanish, and the lessons are in English.

**[▶ Úsalo en el navegador / Use it in your browser](https://forrestlasiter.github.io/letsgo/)** · **[⬇ Descargar para Windows / Download for Windows](https://github.com/ForrestLasiter/letsgo/releases/latest)**

| Inicio | Lección |
|---|---|
| ![Home](docs/screenshots/home.png) | ![Lesson](docs/screenshots/lesson.png) |
| ![Story](docs/screenshots/story.png) | ![Verb gym](docs/screenshots/gym.png) |

- **167 units, 1,000 levels** (833 lessons + a unit test closing each unit), 7,952 English words and phrases, and no phrase is taught twice — from greetings, numbers and family up through the present perfect, conditionals, the passive, reported speech, question tags, phrasal verbs, gerunds and infinitives, who/which/that, sound-alike words, idioms, false friends, work, health, school, paperwork, the DMV, taxes, citizenship, credit, the hotel, factory and warehouse work, word families (-tion, -ness, -ful, -less), prefixes (un-, re-, dis-, mis-), arguing and making up, soccer, Sunday school, church and Bible stories. Every level opens with a tip in Spanish about a mistake Spanish speakers often make.
- Each level opens with a tip **in Spanish** aimed at the mistakes Spanish speakers really make ("She works" needs the -s, no "I no like", adjectives before the noun, "pants" is always plural...).
- Question types: pick the meaning, pick the English, **type it in English**, **build the sentence**, **fill in the blank**, **match pairs**, and **listening**.
- Typing is forgiving where it should be: case, punctuation and contractions don't matter ("I'm" = "I am"), and a one-letter typo in a longer word is accepted with a spelling note.
- **Gimnasio de verbos** — 83 English verbs (55 irregular) in 4 forms: he/she/it (+s), simple past, past participle, and -ing. Wrong options are the real mistakes ("goed", "eated"). Spelling counts here.
- **Reglas de oro** — 35 short rules of thumb for English words and grammar, explained in Spanish (a vs. an, -ed sounds, silent letters, do/does, the -s on he/she/it, make vs. do, in/on/at…), each with recorded examples and the usual trap ("Ojo"). Searchable, filter by Palabras or Gramática.
- **Cuentos** — 167 short English stories, one per unit, with Spanish per line on demand, "Léemelo" read-aloud with line highlighting, and 3 questions each.
- Daily **Repaso** (spaced repetition), **Práctica** of your weakest words, **Tarjetas** (flashcards), **Palabras** (searchable dictionary, English or Spanish), test out of units, XP, streak, daily goal, 27 badges, and a **Progreso** page with a 12-week calendar.
- **Recorded audio** for every English word, phrase, story line and verb form (about 9,100 clips, made offline with Piper TTS, voice en_US-ljspeech-high, public domain). Listening works with no Windows voice; a Windows voice (David, Zira, Mark) and the speed can be picked in Ajustes.
- No accounts. The Windows app saves progress on that PC (`%APPDATA%\LetsGo\progress.json`) and works with no internet. The web version (phones too) saves progress in that browser on that device.
- Dark, light, or match-Windows theme. Keyboard friendly: 1–4 picks an answer, Enter checks/continues.

## Run it
- **Web:** open https://forrestlasiter.github.io/letsgo/ — updated automatically from `src/` on every push to `main`.
- **Windows:** install `LetsGo-Setup-<version>.exe` from [Releases](https://github.com/ForrestLasiter/letsgo/releases/latest).
- **From source:** double-click **`Start Lets Go.cmd`**, or run `npm start`.

## For developers
- `npm run validate` — checks course content, verb tables and theme contrast (WCAG AA).
- `npm run smoke` — plays through the app in a hidden, silent window (speech is stubbed) and saves screenshots to `out/`.
- `npm run dist` — builds a Windows installer into `dist/`.
- `node scripts/make-audio.js` — records any new words/story lines (needs Piper + the `en_US-ljspeech-high` voice in `../vamos-tools`, and ffmpeg). `npm run validate` fails if a text has no recording.
- Add content in `src/levels*.js` (`[English, Spanish]` pairs; `/` separates accepted English alternatives) and `src/stories*.js`. New content files only need a `<script>` tag in `src/index.html`; each new unit needs an icon in `UNIT_META` in `src/app.js`.
