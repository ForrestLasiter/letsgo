'use strict';
// Let's Go! — English for Spanish speakers. The app talks to you in Spanish and teaches English.
// Every course item is { en, es }: en = the English being learned, es = its Spanish meaning.
(() => {
  // ---------- Course ----------
  const UNITS = window.LETSGO_UNITS;
  const LEVELS = [];
  UNITS.forEach((u, ui) => {
    u.levels.forEach((l, li) => LEVELS.push({
      id: `u${ui + 1}l${li + 1}`, unit: ui, kind: 'lesson', title: l.title, tip: l.tip,
      items: l.items.map(([en, es]) => ({ en, es })),
    }));
    LEVELS.push({
      id: `u${ui + 1}test`, unit: ui, kind: 'test', title: `Examen de la unidad ${ui + 1}`,
      tip: 'Una mezcla de todo lo de esta unidad. Saca 80% o más para aprobar y abrir la siguiente unidad.',
      items: u.levels.flatMap((l) => l.items.map(([en, es]) => ({ en, es }))),
    });
  });
  const LESSON_COUNT = LEVELS.length;
  // Each unit gets its own icon and color (used for decoration only; text stays high-contrast).
  const UNIT_META = [['👋', '#fbbf24'], ['👪', '#fb7185'], ['🍎', '#34d399'], ['🏠', '#38bdf8'], ['⏰', '#a78bfa'],
    ['🏙️', '#fb923c'], ['⚡', '#f472b6'], ['☀️', '#2dd4bf'], ['✈️', '#818cf8'], ['📜', '#a3e635'],
    ['🔮', '#c084fc'], ['💬', '#fbbf24'], ['🤸', '#fb7185'], ['🏘️', '#34d399'], ['💍', '#38bdf8'],
    ['🙇', '#a78bfa'], ['🎩', '#fb923c'], ['🏔️', '#f472b6'], ['🔷', '#2dd4bf'], ['🅰️', '#818cf8'],
    ['🛋️', '#a3e635'], ['🙌', '#c084fc'], ['🦜', '#fbbf24'], ['👻', '#fb7185'], ['🔁', '#34d399'],
    ['🏦', '#38bdf8'], ['☕', '#a78bfa'], ['🗽', '#fb923c'], ['🍼', '#f472b6'], ['🤝', '#2dd4bf'],
    ['👆', '#818cf8'], ['🙏', '#a3e635'], ['🌦️', '#c084fc'], ['⛺', '#fbbf24'], ['🤷', '#fb7185'],
    ['🎲', '#34d399'], ['✉️', '#38bdf8'], ['🧾', '#a78bfa'], ['🍔', '#fb923c'], ['👴', '#f472b6'],
    ['⌛', '#2dd4bf'], ['🐑', '#818cf8'], ['🛑', '#a3e635'], ['🔀', '#c084fc'], ['👇', '#fbbf24'],
    ['✅', '#fb7185'], ['💊', '#34d399'], ['💵', '#38bdf8'], ['🎄', '#a78bfa'], ['📚', '#fb923c'],
    ['📏', '#f472b6'], ['💞', '#2dd4bf'], ['🧹', '#818cf8'], ['🍳', '#a3e635'], ['🌎', '#c084fc'],
    ['🚗', '#fbbf24'], ['📱', '#fb7185'], ['💡', '#34d399'], ['🤔', '#38bdf8'], ['🗣️', '#a78bfa'],
    ['🎒', '#fb923c'], ['🔢', '#f472b6'], ['🗺️', '#2dd4bf'], ['👃', '#818cf8'], ['🏛️', '#a3e635'],
    ['🏅', '#c084fc'], ['👗', '#fbbf24'], ['⛪', '#fb7185'], ['📢', '#34d399'], ['🧩', '#38bdf8'],
    ['🐶', '#a78bfa'], ['📋', '#fb923c'], ['🍕', '#f472b6'], ['📅', '#2dd4bf'], ['🎸', '#818cf8'],
    ['🥗', '#a3e635'], ['📦', '#c084fc'], ['👔', '#fbbf24'], ['🚆', '#fb7185'], ['🎬', '#34d399'],
    ['🧸', '#38bdf8'], ['🎂', '#a78bfa'], ['🚀', '#fb923c'], ['🌟', '#f472b6'], ['🦉', '#2dd4bf'],
    ['🛒', '#818cf8'], ['🛎️', '#a3e635'], ['🏥', '#c084fc'], ['🔗', '#fbbf24'], ['⚠️', '#fb7185'],
    ['🎺', '#34d399'], ['🚓', '#38bdf8'], ['🌻', '#a78bfa'], ['🗨️', '#fb923c'], ['❤️', '#f472b6'],
    ['📍', '#2dd4bf'], ['🧮', '#818cf8'], ['💰', '#a3e635'], ['🎭', '#c084fc'], ['🖼️', '#fbbf24'],
    ['🐄', '#fb7185'], ['🔨', '#34d399'], ['💻', '#38bdf8'], ['🚨', '#a78bfa'], ['🏕️', '#fb923c'],
    ['🔧', '#f472b6'], ['🦅', '#2dd4bf'], ['🗳️', '#818cf8'], ['🎯', '#a3e635'], ['🛍️', '#c084fc'],
    ['🎨', '#fbbf24'], ['💇', '#fb7185'], ['📕', '#34d399'], ['📺', '#38bdf8'], ['🐋', '#a78bfa'],
    ['🐞', '#fb923c'], ['😴', '#f472b6'], ['🌠', '#2dd4bf'], ['🧷', '#818cf8'], ['🕊️', '#a3e635'],
    ['🎙️', '#c084fc'], ['🔑', '#fbbf24'], ['☂️', '#fb7185'], ['📼', '#34d399'], ['⏭️', '#38bdf8'],
    ['🍟', '#a78bfa'], ['🚇', '#fb923c'], ['🏗️', '#f472b6'], ['🗯️', '#2dd4bf'], ['🏷️', '#818cf8'],
    ['🪢', '#a3e635'], ['🦷', '#c084fc'], ['🏪', '#fbbf24'], ['🦺', '#fb7185'], ['🧽', '#34d399'],
    ['🦁', '#38bdf8'], ['🏈', '#a78bfa'], ['🤳', '#fb923c'], ['🕯️', '#f472b6'], ['📿', '#2dd4bf'],
    ['🔌', '#818cf8'], ['🧬', '#a3e635'], ['📐', '#c084fc'], ['🪝', '#fbbf24'], ['🧭', '#fb7185'],
    ['👂', '#34d399'], ['📓', '#38bdf8'], ['🧴', '#a78bfa'], ['🌪️', '#fb923c'], ['🪪', '#f472b6'],
    ['🛂', '#2dd4bf'], ['📑', '#818cf8'], ['💼', '#a3e635'], ['🍽️', '#c084fc'], ['🌿', '#fbbf24'],
    ['📞', '#fb7185'], ['🗓️', '#34d399'], ['💳', '#38bdf8'], ['✝️', '#a78bfa'], ['💐', '#fb923c'],
    ['🏨', '#fbbf24'], ['🏭', '#fb7185'], ['🔠', '#34d399'], ['🤜', '#38bdf8'], ['⚽', '#a78bfa'], ['🧱', '#fb923c'], ['🖍️', '#f472b6']];
  const unitMeta = (ui) => { const m = UNIT_META[ui % UNIT_META.length]; return { icon: m[0], color: m[1] }; };
  const SMOKE = new URLSearchParams(location.search).get('smoke') === '1';
  if (SMOKE) document.documentElement.classList.add('still'); // hidden test window can't run CSS animations
  // Windows voices talk straight to the speakers (muting the window doesn't stop them), so tests fake speech.
  if (SMOKE && 'speechSynthesis' in window) {
    Object.defineProperty(speechSynthesis, 'speak', { value: (u) => setTimeout(() => { if (u.onend) u.onend(); }, 200), configurable: true });
    window.__speechStubbed = true;
  }
  const reducedMotion = () => SMOKE || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lightQuery = matchMedia('(prefers-color-scheme: light)');
  function applyTheme() {
    const t = state.settings.theme === 'system' ? (lightQuery.matches ? 'light' : 'dark') : state.settings.theme;
    document.documentElement.dataset.theme = t === 'light' ? 'light' : 'dark';
  }
  lightQuery.addEventListener('change', () => { if (state.settings.theme === 'system') applyTheme(); });
  // Which top-bar section is showing (aria-current), and how to redraw it after Settings closes.
  let redraw = null;
  function setScreen(navId, fn) {
    if (seqDone) stopSpeech();
    redraw = fn;
    document.querySelectorAll('.actions .btn').forEach((b) => { if (b.id === navId) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  }
  const ITEM_BY_EN = new Map(LEVELS.filter((l) => l.kind === 'lesson').flatMap((l) => l.items.map((it) => [it.en, it])));
  // Spaced repetition: after each correct review a word waits longer before it comes back.
  const SRS_DAYS = [0, 1, 3, 7, 14, 30, 60, 120];
  const num = (n) => Number(n).toLocaleString('es-MX');

  // ---------- Saved progress ----------
  const DEFAULT = {
    version: 1, xp: 0, levels: {}, words: {}, srs: {}, badges: {},
    stats: { questions: 0, correct: 0, bestStreak: 0, reviews: 0, gym: 0, perfectTyped: 0 },
    streak: { count: 0, last: null }, daily: { date: null, xp: 0 }, history: {}, testedOut: {},
    settings: { sound: true, rate: 0.9, voice: '', unlockAll: false, goal: 50, theme: 'dark' },
  };
  let state = structuredClone(DEFAULT);
  let saveTimer = null;
  const save = () => { clearTimeout(saveTimer); saveTimer = setTimeout(() => window.letsgo.save(state), 150); };

  const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const yesterdayKey = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayKey(d); };
  const stars = (id) => (state.levels[id] && state.levels[id].stars) || 0;
  // Highest unit you tested out of (-1 = none). Everything up to and including it is open.
  const testedOutTo = () => Math.max(-1, ...Object.keys(state.testedOut || {}).map(Number));
  const isUnlocked = (i) => state.settings.unlockAll || i === 0 || stars(LEVELS[i - 1].id) >= 1 || LEVELS[i].unit <= testedOutTo();
  const todayXp = () => (state.daily.date === dayKey() ? state.daily.xp : 0);
  const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return dayKey(d); };
  const dueItems = () => Object.entries(state.srs).filter(([, r]) => r.due <= dayKey()).map(([k]) => ITEM_BY_EN.get(k)).filter(Boolean);
  function srsGrade(item, ok) {
    if (!ITEM_BY_EN.has(item.en)) return;
    const r = state.srs[item.en];
    if (!r) { if (ok) state.srs[item.en] = { box: 1, due: addDays(1) }; return; }
    r.box = ok ? Math.min(r.box + 1, SRS_DAYS.length - 1) : 1;
    r.due = addDays(SRS_DAYS[r.box]);
  }
  const streakNow = () => (state.streak.last === dayKey() || state.streak.last === yesterdayKey() ? state.streak.count : 0);

  // ---------- Helpers ----------
  const $ = (sel) => document.querySelector(sel);
  const main = $('#main');
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'style') el.style.cssText = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : String(kid));
    return el;
  }
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const show = (t) => t.split('/')[0];
  const stripAccents = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
  // English answers: case, punctuation and contractions don't matter ("I'm" = "I am", "don't" = "do not").
  const CONTRACTIONS = [[/\bcan't\b/g, 'can not'], [/\bcannot\b/g, 'can not'], [/\bwon't\b/g, 'will not'], [/\bshan't\b/g, 'shall not'], [/\blet's\b/g, 'let us'],
    [/\b(\w+)n't\b/g, '$1 not'], [/\bi'm\b/g, 'i am'], [/\b(\w+)'re\b/g, '$1 are'], [/\b(\w+)'ve\b/g, '$1 have'], [/\b(\w+)'ll\b/g, '$1 will'], [/\b(\w+)'d\b/g, '$1 would'],
    [/\b(it|he|she|that|what|there|here|who|where|how)'s\b/g, '$1 is']];
  const norm = (s) => {
    let t = s.toLowerCase().replace(/[’‘`´]/g, "'").replace(/[¿?¡!.,;:"“”«»()…]/g, ' ');
    for (const [re, rep] of CONTRACTIONS) t = t.replace(re, rep);
    return t.replace(/'/g, '').replace(/\s+/g, ' ').trim();
  };
  // Edit distance (swapping two neighbor letters counts as one), used to forgive a one-letter typo in longer answers.
  function dist(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
    return d[a.length][b.length];
  }
  function checkEnglish(input, target) {
    const alts = target.split('/').map(norm);
    const n = norm(input);
    if (!n) return 'wrong';
    if (alts.includes(n)) return 'exact';
    if (quiz && quiz.strict) return 'wrong';
    if (alts.some((a) => a.length >= 5 && dist(a, n) === 1)) return 'typo';
    return 'wrong';
  }
  const announce = (msg) => { const l = $('#live'); l.textContent = ''; setTimeout(() => { l.textContent = msg; }, 30); };
  const en = (text) => h('span', { lang: 'en' }, text);

  // ---------- Speech ----------
  // English is read from recorded clips (src/audio, LETSGO_AUDIO: Piper voice en_US-ljspeech-high).
  // A Windows English voice (David, Zira, Mark...) can be picked in Settings instead, and covers any text without a clip.
  const AUDIO = window.LETSGO_AUDIO || {};
  let voices = [];
  // One shared audio element for every clip (a new Audio() per clip hits Chromium's player limit).
  const clip = new Audio(); clip.preservesPitch = true;
  let player = null;
  let seqToken = 0;
  let seqDone = null; // cleanup for a running read-aloud sequence (runs when it ends or is stopped)
  const endSeq = () => { const f = seqDone; seqDone = null; if (f) f(); };
  function loadVoices() {
    const had = voices.length;
    voices = speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith('en'))
      .sort((a, b) => (b.lang === 'en-US') - (a.lang === 'en-US'));
    fillVoiceSelect();
    // Windows voices arrive a moment after start-up: redraw so the 🔊 buttons appear.
    if (!had && voices.length && redraw && !inLesson() && !$('#settings').open) redraw();
  }
  const systemVoice = () => voices.find((x) => x.name === state.settings.voice) || null;
  const canSay = (text) => !!AUDIO[show(text)] || voices.length > 0;
  const hasVoice = () => Object.keys(AUDIO).length > 0 || voices.length > 0;
  function stopSpeech() {
    seqToken++;
    endSeq();
    if (player) { player.onended = null; player.onerror = null; player.pause(); player = null; }
    if ('speechSynthesis' in window) speechSynthesis.cancel();
  }
  function playClip(t, onend, rate) {
    player = clip;
    clip.onended = onend || null; clip.onerror = onend || null; // a missing clip must not stall a read-aloud
    clip.src = `audio/${AUDIO[t]}.ogg`;
    clip.defaultPlaybackRate = rate; clip.playbackRate = rate;
    clip.play().catch(() => {});
  }
  function playOne(text, onend) {
    const t = show(text);
    const sys = systemVoice();
    if (AUDIO[t] && !sys) { playClip(t, onend, state.settings.rate); return; }
    const v = sys || voices[0];
    if (!v) { if (AUDIO[t]) playClip(t, onend, 1); else if (onend) setTimeout(onend, 0); return; }
    const u = new SpeechSynthesisUtterance(t);
    u.voice = v; u.lang = v.lang; u.rate = state.settings.rate;
    if (onend) { u.onend = onend; u.onerror = onend; }
    speechSynthesis.speak(u);
  }
  function speak(text) { stopSpeech(); playOne(text); }
  // Play texts one after another. onStep(i) runs as line i starts; onDone runs when it finishes or is stopped.
  function speakSeq(texts, onStep, onDone) {
    stopSpeech();
    const tok = seqToken; let i = 0;
    seqDone = onDone || null;
    const next = () => {
      if (tok !== seqToken) return;
      if (i >= texts.length) { endSeq(); return; }
      if (onStep) onStep(i);
      playOne(texts[i++], () => setTimeout(next, 350));
    };
    next();
  }
  const speakBtn = (text, cls = '') => canSay(text)
    ? h('button', { type: 'button', class: `speak ${cls}`, 'aria-label': `Escuchar: ${show(text)}`, onclick: () => speak(text) }, '🔊')
    : null;

  // ---------- Sound effects ----------
  let actx = null;
  function beep(good) {
    if (!state.settings.sound) return;
    actx = actx || new AudioContext();
    const notes = good ? [660, 880] : [300, 220];
    notes.forEach((f, i) => {
      const o = actx.createOscillator(); const g = actx.createGain();
      o.frequency.value = f; o.type = 'sine';
      const t = actx.currentTime + i * 0.11;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + 0.2);
    });
  }

  // ---------- Header ----------
  function renderStats() {
    const done = LEVELS.filter((l) => stars(l.id) > 0).length;
    $('#streakStat').replaceChildren(h('span', { 'aria-hidden': 'true' }, '🔥 '), h('b', {}, streakNow()), h('span', { class: 'sr-only' }, ' días de racha'));
    $('#xpStat').replaceChildren(h('span', { 'aria-hidden': 'true' }, '⭐ '), h('b', {}, num(state.xp)), ' XP');
    $('#levelStat').replaceChildren(h('span', { 'aria-hidden': 'true' }, '🏁 '), h('b', {}, done), ` / ${LESSON_COUNT}`, h('span', { class: 'sr-only' }, ' niveles completados'));
    const due = dueItems().length;
    $('#reviewBtn').textContent = due ? `Repaso (${due})` : 'Repaso';
  }

  // ---------- Home ----------
  let lastFocusId = null;
  function goalRing(tx, goal) {
    const pct = Math.min(1, tx / goal);
    const C = 2 * Math.PI * 58;
    const ring = h('div', { class: 'ring', role: 'progressbar', 'aria-label': 'Meta diaria', 'aria-valuemin': 0, 'aria-valuemax': goal, 'aria-valuenow': Math.min(tx, goal), 'aria-valuetext': `${tx} de ${goal} XP hoy` });
    // Numbers only go into this markup, so innerHTML is safe here.
    ring.innerHTML = `<svg viewBox="0 0 140 140" aria-hidden="true"><defs><linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fcd34d"/><stop offset="1" stop-color="#f59e0b"/></linearGradient></defs>`
      + `<circle class="track" cx="70" cy="70" r="58" fill="none" stroke-width="14"/>`
      + `<circle class="fill" cx="70" cy="70" r="58" fill="none" stroke-width="14" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${C.toFixed(1)}"/></svg>`;
    ring.append(h('div', { class: 'center', 'aria-hidden': 'true' }, h('b', {}, tx), h('span', {}, `de ${goal} XP`)));
    requestAnimationFrame(() => requestAnimationFrame(() => { const f = ring.querySelector('.fill'); if (f) f.setAttribute('stroke-dashoffset', (C * (1 - pct)).toFixed(1)); }));
    return ring;
  }
  const unitOpen = new Map(); // remembers Show/Hide choices while the app is open
  function setUnitOpen(ui, open) {
    unitOpen.set(ui, open);
    const body = document.getElementById(`unitbody${ui}`); const t = document.getElementById(`unittoggle${ui}`);
    if (!body || !t) return;
    body.hidden = !open;
    body.parentElement.classList.toggle('collapsed', !open);
    t.setAttribute('aria-expanded', String(open));
    t.setAttribute('aria-label', `${open ? 'Ocultar' : 'Mostrar'} los niveles de la unidad ${ui + 1}`);
    t.textContent = open ? 'Ocultar' : 'Mostrar';
  }
  function starRow(s) {
    return h('span', { class: 'stars', 'aria-hidden': 'true' }, [0, 1, 2].map((k) => h('span', { class: k < s ? '' : 'off' }, k < s ? '★' : '☆')));
  }
  // ---------- Word of the day ----------
  // The same word all day, a new one tomorrow (picked from the whole course by the date).
  function wordOfDay(d = new Date()) {
    const all = LEVELS.filter((l) => l.kind === 'lesson').flatMap((l) => l.items.map((it) => ({ en: it.en, es: it.es, unit: l.unit, title: l.title })));
    let x = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
    x = Math.imul(x ^ (x >>> 16), 0x45d9f3b); x = Math.imul(x ^ (x >>> 16), 0x45d9f3b); x ^= x >>> 16;
    return all[(x >>> 0) % all.length];
  }
  function wordOfDayCard() {
    const w = wordOfDay(); const m = unitMeta(w.unit);
    const known = !!state.words[w.en];
    return h('section', { class: 'card wotd rise', id: 'wotd', style: `--u:${m.color}`, 'aria-label': 'Palabra del día' },
      h('span', { class: 'wotd-ico', 'aria-hidden': 'true' }, m.icon),
      h('div', { class: 'wotd-text' },
        h('span', { class: 'kind' }, 'Word of the day · Palabra del día'),
        h('b', { lang: 'en', class: 'wotd-en' }, show(w.en)),
        h('span', { class: 'wotd-es' }, w.es),
        h('span', { class: 'note' }, `De la unidad ${w.unit + 1}: ${UNITS[w.unit].title} · ${w.title}${known ? ' · ya la practicaste' : ''}`)),
      speakBtn(w.en));
  }

  function renderHome() {
    quiz = null;
    setScreen(null, renderHome);
    renderStats();
    const nextIdx = LEVELS.findIndex((l, i) => isUnlocked(i) && stars(l.id) === 0);
    const goal = state.settings.goal;
    const tx = todayXp();
    const hr = new Date().getHours();
    const greet = hr < 12 ? 'Good morning' : hr < 19 ? 'Good afternoon' : 'Good evening';
    const streak = streakNow();
    const due = dueItems().length;
    const nl = nextIdx >= 0 ? LEVELS[nextIdx] : null;
    const nm = nl ? unitMeta(nl.unit) : null;
    const hero = h('section', { class: 'hero', 'aria-label': 'Hoy' },
      h('div', { class: 'card hello rise' },
        h('div', { class: 'kicker' }, streak ? `🔥 Día ${streak} de tu racha` : '¡Vamos! Let\'s go — a aprender inglés'),
        h('h1', { lang: 'en' }, `${greet}!`),
        h('p', {}, nl ? '¿Listo para un poco de inglés hoy? Sigue justo donde te quedaste.' : '¡Felicidades! Terminaste todos los niveles. Sigue practicando con el Repaso, los Cuentos y el Gimnasio de verbos.'),
        nl ? h('div', { class: 'next-card', style: `--u:${nm.color}` },
          h('span', { class: 'ico', 'aria-hidden': 'true' }, nl.kind === 'test' ? '🏆' : nm.icon),
          h('div', { class: 'what' }, h('span', {}, `Unidad ${nl.unit + 1} · ${nl.kind === 'test' ? 'Examen' : `Nivel ${nextIdx + 1}`}`), h('b', {}, nl.title)),
          h('button', { type: 'button', class: 'btn primary big', id: 'continueBtn', onclick: () => openLevel(nextIdx), 'aria-label': `Continuar: ${nl.title}` }, 'Continuar →')) : null),
      h('div', { class: 'card goal-card rise' },
        h('div', { class: 'kind' }, 'Meta diaria'),
        goalRing(tx, goal),
        h('div', { class: 'chips' },
          tx >= goal ? h('span', { class: 'chip hot' }, 'Meta cumplida ✅') : null,
          due ? h('button', { type: 'button', class: 'chip hot', id: 'reviewHeroBtn', onclick: startReview }, `🔁 ${due} por repasar`) : null,
          h('span', { class: 'chip' }, `🔥 ${streak} día${streak === 1 ? '' : 's'}`))));

    const backLevel = LEVELS.find((l) => `tile-${l.id}` === lastFocusId);
    const units = UNITS.map((u, ui) => {
      const m = unitMeta(ui);
      const lv = LEVELS.map((l, i) => ({ l, i })).filter((x) => x.l.unit === ui);
      const doneN = lv.filter((x) => stars(x.l.id) > 0).length;
      const anyOpenU = lv.some((x) => isUnlocked(x.i));
      // Open by default: the current unit, units in progress, and the one you just came back from.
      const def = (nl && nl.unit === ui) || (doneN > 0 && doneN < lv.length) || (backLevel && backLevel.unit === ui);
      const expanded = unitOpen.has(ui) ? unitOpen.get(ui) : !!def;
      const body = h('div', { class: 'unit-body', id: `unitbody${ui}`, hidden: !expanded });
      const toggle = h('button', { type: 'button', class: 'btn ghost small unit-toggle', id: `unittoggle${ui}`, 'aria-expanded': String(expanded), 'aria-controls': `unitbody${ui}`,
        'aria-label': `${expanded ? 'Ocultar' : 'Mostrar'} los niveles de la unidad ${ui + 1}`,
        onclick: () => setUnitOpen(ui, body.hidden) }, expanded ? 'Ocultar' : 'Mostrar');
      const sec = h('section', { class: `unit ${expanded ? '' : 'collapsed'}`, id: `unitsec${ui}`, style: `--u:${m.color}`, 'aria-labelledby': `unit${ui}` },
        h('div', { class: 'unit-head' },
          h('span', { class: 'unit-ico', 'aria-hidden': 'true' }, m.icon),
          h('div', { class: 'unit-titles' },
            h('h2', { id: `unit${ui}`, tabindex: '-1' }, `Unidad ${ui + 1}: ${u.title}`),
            h('span', { class: 'en', lang: 'en' }, u.en)),
          h('div', { class: 'unit-count' },
            h('b', {}, `${doneN} / ${lv.length}`), h('span', { class: 'note' }, ' listos'),
            doneN === lv.length ? h('div', {}, h('span', { class: 'done-chip' }, '✓ Completa')) : null,
            h('div', { class: 'mini-bar', 'aria-hidden': 'true' }, h('span', { style: `width:${Math.round((doneN / lv.length) * 100)}%` }))),
          !anyOpenU ? h('button', { type: 'button', class: 'btn ghost small testout-btn', id: `testout${ui}`, 'aria-label': `Saltar la unidad ${ui + 1} con un examen`, onclick: () => openTestOut(ui) }, '⏩ Saltar') : null,
          toggle),
        body);
      body.append(h('p', { class: 'desc' }, u.desc), h('div', { class: 'tiles' }, lv.map(({ l, i }) => {
        const open = isUnlocked(i);
        const s = stars(l.id);
        const label = `${l.kind === 'test' ? 'Examen' : `Nivel ${i + 1}`}: ${l.title}. ${open ? (s ? `${s} de 3 estrellas` : 'Sin hacer') : 'Bloqueado'}`;
        const node = !open ? '🔒' : s > 0 ? '✓' : l.kind === 'test' ? '🏆' : String(i + 1);
        return h('button', {
          type: 'button', id: `tile-${l.id}`, class: ['tile', l.kind === 'test' ? 'test' : '', s > 0 ? 'done' : '', i === nextIdx ? 'next' : ''].join(' ').trim(),
          disabled: !open, 'aria-label': label, onclick: () => openLevel(i),
        },
        h('span', { class: 'node', 'aria-hidden': 'true' }, node),
        h('span', { class: 'name', 'aria-hidden': 'true' }, l.kind === 'test' ? 'Examen' : l.title),
        starRow(s));
      })));
      return sec;
    });
    const jump = h('nav', { class: 'card unit-jump', 'aria-label': 'Ir a una unidad' },
      h('div', { class: 'kind' }, `Tu camino · ${UNITS.length} unidades`),
      h('div', { class: 'jump-row' }, UNITS.map((u, ui) => {
        const lv = LEVELS.map((l, i) => ({ l, i })).filter((x) => x.l.unit === ui);
        const doneN = lv.filter((x) => stars(x.l.id) > 0).length;
        const anyOpen = lv.some((x) => isUnlocked(x.i));
        const cur = nl && nl.unit === ui;
        const m = unitMeta(ui);
        const jst = doneN === lv.length ? 'done' : cur ? 'current' : anyOpen ? '' : 'locked';
        return h('button', {
          type: 'button', class: `jump ${jst}`, style: `--u:${m.color}`,
          'aria-label': `Unidad ${ui + 1}: ${u.title}. ${doneN} de ${lv.length} listos${cur ? ', estás aquí' : ''}${jst === 'locked' ? ', bloqueada' : ''}`,
          title: `Unidad ${ui + 1}: ${u.title}`,
          onclick: () => {
            setUnitOpen(ui, true);
            document.getElementById(`unitsec${ui}`).scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
            document.getElementById(`unit${ui}`).focus({ preventScroll: true });
          },
        }, h('span', { 'aria-hidden': 'true' }, m.icon));
      })));
    main.replaceChildren(h('div', { class: 'wrap' }, hero, wordOfDayCard(), jump, units));
    const back = lastFocusId && document.getElementById(lastFocusId);
    if (back) { back.focus(); back.scrollIntoView({ block: 'center' }); } else main.focus();
  }

  // ---------- Level preview ----------
  function openLevel(i) {
    const l = LEVELS[i];
    setScreen(null, () => openLevel(i));
    lastFocusId = `tile-${l.id}`;
    const list = l.kind === 'lesson'
      ? h('ul', { class: 'vocab', 'aria-label': 'Palabras de este nivel' }, l.items.map((it) =>
        h('li', {}, speakBtn(it.en), h('div', {}, h('div', { lang: 'en' }, h('b', {}, show(it.en))), h('div', { class: 'es' }, it.es)))))
      : h('p', {}, `${l.items.length} palabras y frases de la unidad ${l.unit + 1}. Te tocan 15 preguntas.`);
    const um = unitMeta(l.unit);
    main.replaceChildren(h('div', { class: 'wrap' }, h('div', { class: 'card rise', style: `--u:${um.color}` },
      h('div', { class: 'preview-head' },
        h('span', { class: 'unit-ico', 'aria-hidden': 'true' }, l.kind === 'test' ? '🏆' : um.icon),
        h('div', {},
          h('div', { class: 'kind' }, l.kind === 'test' ? `Unidad ${l.unit + 1} · Examen` : `Unidad ${l.unit + 1} · Nivel ${i + 1}`),
          h('h1', { style: 'margin:0' }, l.title))),
      h('div', { class: 'tip' }, h('strong', {}, 'Consejo: '), l.tip),
      list,
      h('div', { class: 'controls' },
        h('button', { type: 'button', class: 'btn ghost', onclick: renderHome }, '← Volver'),
        h('div', { class: 'btn-row' },
          l.kind === 'lesson' ? h('button', { type: 'button', class: 'btn', id: 'flashBtn', onclick: () => renderFlashcards(i) }, '🃏 Tarjetas') : null,
          h('button', { type: 'button', class: 'btn primary big', id: 'startBtn', onclick: () => startQuiz(l) }, 'Empezar'))))));
    main.focus();
    $('#startBtn').focus();
  }

  // ---------- Test out of a unit ----------
  function openTestOut(ui) {
    const test = LEVELS.find((l) => l.unit === ui && l.kind === 'test');
    const um = unitMeta(ui);
    setScreen(null, () => openTestOut(ui));
    lastFocusId = `testout${ui}`;
    main.replaceChildren(h('div', { class: 'wrap' }, h('div', { class: 'card rise', style: `--u:${um.color}` },
      h('div', { class: 'preview-head' },
        h('span', { class: 'unit-ico', 'aria-hidden': 'true' }, '⏩'),
        h('div', {},
          h('div', { class: 'kind' }, `Unidad ${ui + 1} · Saltar con examen`),
          h('h1', { style: 'margin:0' }, UNITS[ui].title))),
      h('p', {}, '¿Ya sabes algo de inglés? Adelántate aprobando el examen de esta unidad.'),
      h('ul', { class: 'testout-rules' },
        h('li', {}, `15 preguntas de toda la unidad ${ui + 1}.`),
        h('li', {}, 'Necesitas 80% o más para aprobar.'),
        h('li', {}, ui ? `Si apruebas, se abren todos los niveles de las unidades 1 a ${ui + 1}.` : 'Si apruebas, se abren todos los niveles de la unidad 1.'),
        h('li', {}, 'No pierdes nada de tu progreso. Los niveles que saltes siguen ahí para jugarlos cuando quieras.')),
      h('div', { class: 'controls' },
        h('button', { type: 'button', class: 'btn ghost', onclick: renderHome }, '← Volver'),
        h('button', { type: 'button', class: 'btn primary big', id: 'testOutStart', onclick: () => startTestOut(ui) }, 'Empezar el examen')))));
    main.focus();
    $('#testOutStart').focus();
    return test;
  }
  function startTestOut(ui) {
    const test = LEVELS.find((l) => l.unit === ui && l.kind === 'test');
    startQuiz(test);
    quiz.testOut = ui;
    quiz.again = () => startTestOut(ui);
  }

  // ---------- Flashcards ----------
  const flash = { esFirst: false };
  function renderFlashcards(i, order) {
    const l = LEVELS[i];
    const um = unitMeta(l.unit);
    setScreen(null, () => renderFlashcards(i));
    const cards = order || l.items.slice();
    let k = 0; let flipped = false;
    const face = h('div', { class: 'flash-face' });
    const counter = h('span', { class: 'note', 'aria-live': 'polite' });
    const card = h('button', { type: 'button', class: 'flash-card', id: 'flashCard', 'aria-describedby': 'flashHelp', onclick: () => { flipped = !flipped; draw(true); } }, face);
    const draw = (spoke) => {
      const it = cards[k];
      const showEn = flash.esFirst ? flipped : !flipped;
      card.classList.toggle('back', flipped);
      face.replaceChildren(
        h('span', { class: 'flash-side' }, flipped ? 'Respuesta' : (flash.esFirst ? 'Español' : 'English')),
        showEn ? h('span', { class: 'flash-word', lang: 'en' }, show(it.en)) : h('span', { class: 'flash-word' }, it.es),
        flipped ? (showEn ? h('span', { class: 'flash-sub' }, it.es) : h('span', { class: 'flash-sub', lang: 'en' }, show(it.en))) : h('span', { class: 'flash-sub note' }, 'Haz clic o pulsa Espacio para voltearla'));
      counter.textContent = `Tarjeta ${k + 1} de ${cards.length}`;
      if (spoke !== false && showEn) speak(it.en);
    };
    const go = (d) => { k = (k + d + cards.length) % cards.length; flipped = false; draw(); card.focus(); };
    const wrap = h('div', { class: 'wrap' }, h('div', { class: 'card rise', style: `--u:${um.color}` },
      h('div', { class: 'preview-head' },
        h('span', { class: 'unit-ico', 'aria-hidden': 'true' }, '🃏'),
        h('div', {}, h('div', { class: 'kind' }, `Tarjetas · Unidad ${l.unit + 1}`), h('h1', { style: 'margin:0' }, l.title))),
      card,
      h('p', { id: 'flashHelp', class: 'note flash-help' }, 'Espacio o Enter voltea la tarjeta · ← → cambian de tarjeta'),
      h('div', { class: 'flash-nav' },
        h('button', { type: 'button', class: 'btn', onclick: () => go(-1), 'aria-label': 'Tarjeta anterior' }, '← Atrás'),
        counter,
        h('button', { type: 'button', class: 'btn', onclick: () => go(1), 'aria-label': 'Siguiente tarjeta' }, 'Siguiente →')),
      h('div', { class: 'controls' },
        h('div', { class: 'btn-row' },
          h('button', { type: 'button', class: 'btn ghost', onclick: () => renderFlashcards(i, shuffle(l.items.slice())) }, '🔀 Mezclar'),
          h('button', { type: 'button', class: 'btn ghost', 'aria-pressed': String(flash.esFirst), onclick: (e) => { flash.esFirst = !flash.esFirst; e.currentTarget.setAttribute('aria-pressed', String(flash.esFirst)); flipped = false; draw(false); } }, 'Español primero')),
        h('div', { class: 'btn-row' },
          h('button', { type: 'button', class: 'btn ghost', onclick: () => openLevel(i) }, 'Listo'),
          h('button', { type: 'button', class: 'btn primary big', onclick: () => startQuiz(l) }, 'Empezar el nivel')))));
    wrap.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    });
    main.replaceChildren(wrap);
    draw(false);
    card.focus();
  }

  // ---------- Quiz building ----------
  // Question types: mc_en_es = see English, pick the Spanish meaning; mc_es_en = see Spanish, pick the English;
  // type = write it in English; build = put English words in order; cloze = fill the English blank; listen; match.
  let quiz = null;
  const inLesson = () => !!quiz && !quiz.finished;
  const stripPunct = (w) => w.replace(/[?!.,;:"]/g, '');
  function distractors(item, pool, key, n = 3) {
    const seen = new Set([key === 'en' ? show(item.en) : item.es]);
    const out = [];
    for (const src of pool) {
      for (const it of shuffle(src.slice())) {
        const v = key === 'en' ? show(it.en) : it.es;
        if (!seen.has(v)) { seen.add(v); out.push(it); }
        if (out.length >= n) return out;
      }
    }
    return out;
  }
  function makeQuestion(type, item, pools) {
    const q = { type, item };
    if (type === 'mc_en_es' || type === 'listen') q.options = shuffle([item, ...distractors(item, pools, 'es')]);
    if (type === 'mc_es_en') q.options = shuffle([item, ...distractors(item, pools, 'en')]);
    if (type === 'build') {
      const words = stripPunct(show(item.en)).split(/\s+/).filter(Boolean);
      const lower = new Set(words.map((w) => w.toLowerCase()));
      const extra = shuffle(pools[0].filter((x) => x !== item).flatMap((x) => stripPunct(show(x.en)).split(/\s+/)))
        .filter((w) => w && !lower.has(w.toLowerCase())).filter((w, i, a) => a.indexOf(w) === i).slice(0, 2);
      let bank = shuffle([...words, ...extra]);
      for (let tries = 0; tries < 5 && bank.join(' ') === words.join(' '); tries++) bank = shuffle(bank);
      q.bank = bank;
    }
    if (type === 'cloze') {
      // Blank out one word (3+ letters when possible); options are that word plus 3 real words from the course.
      const toks = show(item.en).split(/\s+/);
      let cand = toks.map((w, i) => ({ w: stripPunct(w), i })).filter((x) => x.w.length >= 3);
      if (!cand.length) cand = toks.map((w, i) => ({ w: stripPunct(w), i })).filter((x) => x.w);
      const pick = cand[Math.floor(Math.random() * cand.length)];
      q.toks = toks; q.blank = pick.i;
      q.answer = { en: pick.w, es: pick.w };
      const seen = new Set([pick.w.toLowerCase()]); const others = [];
      for (const pool of pools) {
        for (const w of shuffle(pool.flatMap((x) => show(x.en).split(/\s+/).map(stripPunct)))) {
          const k = w.toLowerCase();
          if (w.length >= 2 && !seen.has(k)) { seen.add(k); others.push({ en: w, es: w }); }
          if (others.length >= 3) break;
        }
        if (others.length >= 3) break;
      }
      q.options = shuffle([q.answer, ...others]);
    }
    return q;
  }
  function allowedTypes(item) {
    const t = ['mc_en_es', 'mc_es_en', 'type'];
    if (canSay(item.en)) t.push('listen');
    if (show(item.en).split(/\s+/).length >= 3) t.push('build', 'build', 'cloze', 'cloze');
    return t;
  }
  function startQuiz(level, practiceItems) {
    const practice = !!practiceItems;
    const unitItems = practice ? practiceItems : LEVELS.filter((l) => l.unit === level.unit && l.kind === 'lesson').flatMap((l) => l.items);
    const allItems = LEVELS.filter((l) => l.kind === 'lesson').flatMap((l) => l.items);
    const base = practice ? practiceItems : level.items;
    const picked = shuffle(base.slice()).slice(0, level && level.kind === 'test' ? 15 : 12);
    const pools = [base, unitItems, allItems];
    const questions = picked.map((item, i) => {
      // Ease in: the first two questions are always multiple choice.
      const types = i < 2 ? ['mc_en_es', 'mc_es_en'] : allowedTypes(item);
      return makeQuestion(types[Math.floor(Math.random() * types.length)], item, pools);
    });
    // One matching round in every lesson/test.
    const pairPool = [];
    for (const it of shuffle(base.slice())) {
      if (!pairPool.some((p) => p.es === it.es || show(p.en) === show(it.en))) pairPool.push(it);
      if (pairPool.length === 5) break;
    }
    if (pairPool.length >= 4) questions.splice(Math.min(3, questions.length), 0, { type: 'match', items: pairPool });
    runQuiz(level, questions, { practice, pools });
  }
  function runQuiz(level, questions, opts) {
    quiz = Object.assign({ level, practice: false, questions, i: 0, total: 0, correct: 0, retried: new Set(), missed: [], xp: 0, answered: false }, opts);
    renderQuestion();
  }

  // ---------- Quiz rendering ----------
  const KIND_LABEL = {
    cloze: 'Completa la frase', mc_en_es: '¿Qué significa?', mc_es_en: 'Elige el inglés', listen: 'Escucha y elige el significado',
    type: 'Escríbelo en inglés', build: 'Arma la frase en inglés', match: 'Une las parejas',
  };
  let ui = {};
  function renderQuestion() {
    stopSpeech();
    const q = quiz.questions[quiz.i];
    quiz.answered = false;
    ui = { selected: null };
    const pct = Math.round((quiz.i / quiz.questions.length) * 100);
    const top = h('div', { class: 'lesson-top' },
      h('button', { type: 'button', class: 'btn ghost', onclick: quitQuiz, 'aria-label': 'Salir de la lección' }, '✕ Salir'),
      h('div', { class: 'bar', role: 'progressbar', 'aria-label': 'Progreso de la lección', 'aria-valuemin': 0, 'aria-valuemax': quiz.questions.length, 'aria-valuenow': quiz.i, 'aria-valuetext': `Pregunta ${quiz.i + 1} de ${quiz.questions.length}` },
        h('span', { style: `width:${pct}%` })),
      h('span', { class: `combo ${(quiz.combo || 0) >= 3 ? 'pop' : ''}`, 'aria-hidden': 'true' }, (quiz.combo || 0) >= 3 ? `🔥 ${quiz.combo} seguidas` : ''),
      h('span', { class: 'note' }, `${quiz.i + 1} / ${quiz.questions.length}`));
    const card = h('div', { class: 'card rise', id: 'qcard' },
      h('div', { class: 'kind' }, (q.retry ? 'Otra vez · ' : '') + (q.kindLabel || KIND_LABEL[q.type])));
    const controls = h('div', { class: 'controls', id: 'controls' });
    const checkBtn = h('button', { type: 'button', class: 'btn primary big', id: 'checkBtn', onclick: check, disabled: q.type !== 'type' }, 'Comprobar');

    if (q.type === 'mc_en_es' || q.type === 'mc_es_en' || q.type === 'listen' || q.type === 'cloze') {
      if (q.type === 'cloze') {
        const sentence = h('span', { lang: 'en', class: 'cloze' }, q.toks.map((w, i) => {
          if (i !== q.blank) return w + ' ';
          const word = stripPunct(w); const at = w.indexOf(word);
          return h('span', {}, w.slice(0, at), h('span', { class: 'blank' }, h('span', { class: 'sr-only' }, ' espacio en blanco '), ' '.repeat(Math.max(4, word.length))), w.slice(at + word.length), ' ');
        }));
        card.append(h('h1', { class: 'prompt' }, sentence), h('p', { class: 'cloze-es' }, q.item.es));
      }
      if (q.type === 'mc_en_es') card.append(q.prompt ? h('h1', { class: 'prompt' }, q.prompt()) : h('h1', { class: 'prompt' }, speakBtn(q.item.en), en(show(q.item.en))));
      if (q.type === 'mc_es_en') card.append(h('h1', { class: 'prompt' }, q.prompt ? q.prompt() : q.item.es));
      if (q.type === 'listen') {
        card.append(h('div', { class: 'prompt' }, speakBtn(q.item.en, 'huge'), h('span', { class: 'note' }, 'Pulsa la bocina (o Espacio) para oírlo otra vez.')));
        setTimeout(() => speak(q.item.en), 250);
      }
      const englishOpts = q.type === 'mc_es_en' || q.type === 'cloze' || q.englishOptions;
      const opts = h('div', { class: 'options', role: 'group', 'aria-label': 'Respuestas' }, q.options.map((o, idx) => {
        const label = englishOpts ? show(o.en) : o.es;
        return h('button', {
          type: 'button', class: 'opt', 'aria-pressed': 'false', 'data-idx': idx, lang: englishOpts ? 'en' : null,
          onclick: (e) => selectOption(idx, e.currentTarget),
        }, h('span', { class: 'key', 'aria-hidden': 'true' }, idx + 1), label);
      }));
      card.append(opts);
      if (q.type === 'listen') controls.append(h('button', { type: 'button', class: 'btn ghost', onclick: cantListen }, 'No puedo escuchar ahora'));
      else controls.append(h('span'));
      controls.append(checkBtn);
    } else if (q.type === 'type') {
      card.append(h('h1', { class: 'prompt', id: 'typePrompt' }, q.prompt ? q.prompt() : q.item.es));
      const input = h('input', { class: 'answer-input', id: 'answer', lang: 'en', autocomplete: 'off', spellcheck: 'false', 'aria-labelledby': 'typePrompt', placeholder: 'Type in English…' });
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); quiz.answered ? next() : check(); } });
      card.append(input);
      const hintBtn = h('button', { type: 'button', class: 'btn ghost small', id: 'hintBtn', onclick: () => {
        if (quiz.answered) return;
        const target = show(q.item.en); const cur = input.value;
        let n = 0; while (n < cur.length && n < target.length && cur[n].toLowerCase() === target[n].toLowerCase()) n++;
        input.value = target.slice(0, Math.min(target.length, n + 1));
        q.hinted = true; input.focus();
        announce(`Pista: ${input.value}`);
      } }, '💡 Pista');
      card.append(h('div', { class: 'hint-row' }, hintBtn, h('span', { class: 'note' }, 'Cada pista muestra una letra más. Una respuesta con pista gana la mitad de XP.')));
      controls.append(h('span', { class: 'note' }, quiz.strict
        ? 'En el gimnasio la ortografía cuenta: "went" y "wend" no son lo mismo.'
        : 'No importan las mayúsculas ni los signos. "I\'m" y "I am" valen igual.'), checkBtn);
      setTimeout(() => input.focus(), 0);
    } else if (q.type === 'build') {
      card.append(h('h1', { class: 'prompt' }, q.item.es));
      ui.chosen = [];
      const row = h('div', { class: 'build-row', id: 'buildRow', 'aria-label': 'Tu frase', role: 'group' });
      const bank = h('div', { class: 'bank', id: 'bank', 'aria-label': 'Banco de palabras', role: 'group' });
      q.bank.forEach((w, idx) => bank.append(wordBtn(w, idx)));
      card.append(row, bank);
      controls.append(h('span', { class: 'note' }, 'Toca las palabras en orden. Toca una palabra colocada para quitarla.'), checkBtn);
    } else if (q.type === 'match') {
      renderMatch(q, card);
      controls.append(h('span', { class: 'note' }, 'Elige una palabra en inglés y luego su significado en español.'), h('span'));
    }
    card.append(controls);
    main.replaceChildren(h('div', { class: 'wrap' }, top, card));
    if (q.type !== 'type') { main.focus(); const first = card.querySelector('.opt, .word'); if (first) first.focus(); }
  }
  function selectOption(idx, btn) {
    if (quiz.answered) return;
    ui.selected = idx;
    document.querySelectorAll('#qcard .options .opt').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    $('#checkBtn').disabled = false;
  }
  function wordBtn(w, idx) {
    return h('button', { type: 'button', class: 'word', lang: 'en', 'data-idx': idx, onclick: (e) => moveWord(e.currentTarget) }, w);
  }
  function moveWord(btn) {
    if (quiz.answered) return;
    const row = $('#buildRow'); const bank = $('#bank');
    const toRow = btn.parentElement === bank;
    (toRow ? row : bank).append(btn);
    btn.focus();
    $('#checkBtn').disabled = row.children.length === 0;
  }
  function cantListen() {
    const q = quiz.questions[quiz.i];
    quiz.questions[quiz.i] = Object.assign(makeQuestion('mc_en_es', q.item, quiz.pools), { retry: q.retry });
    renderQuestion();
  }

  function renderMatch(q, card) {
    ui.match = { left: null, right: null, done: 0, mistakes: 0 };
    const leftItems = shuffle(q.items.slice()); const rightItems = shuffle(q.items.slice());
    const left = h('div', { class: 'col', role: 'group', 'aria-label': 'Inglés' });
    const right = h('div', { class: 'col', role: 'group', 'aria-label': 'Español' });
    const pick = (side, it, btn) => {
      const m = ui.match;
      if (btn.classList.contains('done')) return;
      card.querySelectorAll(`.match .col:${side === 'left' ? 'first' : 'last'}-child .opt`).forEach((b) => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');
      m[side] = { it, btn };
      if (side === 'left') speak(it.en);
      if (m.left && m.right) {
        const L = m.left; const R = m.right;
        m.left = m.right = null;
        L.btn.setAttribute('aria-pressed', 'false'); R.btn.setAttribute('aria-pressed', 'false');
        if (L.it === R.it) {
          [L.btn, R.btn].forEach((b) => { b.classList.add('done'); b.disabled = true; b.append(h('span', { class: 'mark' }, h('span', { 'aria-hidden': 'true' }, '✓'), h('span', { class: 'sr-only' }, ' unida'))); });
          m.done++; beep(true); announce(`Pareja: ${show(L.it.en)} significa ${L.it.es}`);
          const nextBtn = card.querySelector('.match .opt:not(.done)');
          if (nextBtn) nextBtn.focus();
          if (m.done === q.items.length) finishAnswer(m.mistakes === 0, null, m.mistakes === 0 ? '¡Todas las parejas unidas!' : `Todas unidas — ${m.mistakes} error${m.mistakes > 1 ? 'es' : ''}.`);
        } else {
          m.mistakes++; beep(false); announce('No es pareja. Inténtalo otra vez.');
          [L.btn, R.btn].forEach((b) => { b.classList.add('flash'); setTimeout(() => b.classList.remove('flash'), 500); });
        }
      }
    };
    leftItems.forEach((it) => left.append(h('button', { type: 'button', class: 'opt', lang: 'en', 'aria-pressed': 'false', onclick: (e) => pick('left', it, e.currentTarget) }, show(it.en))));
    rightItems.forEach((it) => right.append(h('button', { type: 'button', class: 'opt', 'aria-pressed': 'false', onclick: (e) => pick('right', it, e.currentTarget) }, it.es)));
    card.append(h('div', { class: 'match' }, left, right));
  }

  // ---------- Grading ----------
  function check() {
    if (quiz.answered) return;
    const q = quiz.questions[quiz.i];
    let result = 'wrong';
    if (q.options) {
      if (ui.selected == null) return;
      result = q.options[ui.selected] === (q.answer || q.item) ? 'exact' : 'wrong';
      document.querySelectorAll('#qcard .options .opt').forEach((b, idx) => {
        b.disabled = true;
        if (q.options[idx] === (q.answer || q.item)) { b.classList.add('right'); b.append(h('span', { class: 'mark' }, h('span', { 'aria-hidden': 'true' }, '✓ '), 'Correcta')); }
        else if (idx === ui.selected) { b.classList.add('wrong'); b.append(h('span', { class: 'mark' }, h('span', { 'aria-hidden': 'true' }, '✗ '), 'Tu respuesta')); }
      });
    } else if (q.type === 'type') {
      const input = $('#answer');
      if (!input.value.trim()) { input.focus(); return; }
      result = checkEnglish(input.value, q.item.en);
      input.readOnly = true;
    } else if (q.type === 'build') {
      const said = [...$('#buildRow').children].map((b) => b.textContent).join(' ');
      result = checkEnglish(said, q.item.en) === 'exact' ? 'exact' : 'wrong';
    }
    const ok = result !== 'wrong';
    let note = null;
    if (result === 'typo') note = 'Casi perfecto — revisa cómo se escribe:';
    finishAnswer(ok, q.item, note, result === 'typo');
  }

  function finishAnswer(ok, item, note, typoWarn) {
    const q = quiz.questions[quiz.i];
    quiz.answered = true;
    beep(ok);
    quiz.combo = ok ? (quiz.combo || 0) + 1 : 0;
    if (!ok) { const c = $('#qcard'); if (c) { c.classList.remove('rise', 'shake'); void c.offsetWidth; c.classList.add('shake'); } }
    if (!q.retry) { quiz.total++; if (ok) quiz.correct++; state.stats.questions++; if (ok) state.stats.correct++; }
    if (ok && q.type === 'type' && !typoWarn && !q.hinted) state.stats.perfectTyped++;
    if (item && !quiz.noWords) srsGrade(item, ok);
    if (item && !quiz.noWords) {
      const w = state.words[item.en] || (state.words[item.en] = { r: 0, w: 0 });
      if (ok) w.r++; else w.w++;
      if (!ok) {
        if (!quiz.missed.includes(item)) quiz.missed.push(item);
        if (!quiz.retried.has(item)) {
          quiz.retried.add(item);
          const t = show(item.en).split(/\s+/).length >= 3 ? 'build' : 'mc_es_en';
          quiz.questions.push(Object.assign(makeQuestion(t, item, quiz.pools), { retry: true }));
        }
      }
    }
    quiz.xp += ok ? (q.retry ? 3 : quiz.practice || q.hinted ? 5 : 10) : 0;
    const shownMeaning = q.meaning || item;

    const fb = h('div', { class: `feedback ${ok ? 'good' : 'bad'}`, role: 'status' });
    const text = h('div', {});
    let spoken;
    if (q.type === 'match') {
      text.append(h('div', { class: 'title' }, ok ? 'Perfect!' : '¡Listo!'), h('div', {}, note));
      spoken = note;
    } else if (q.story) {
      const title = ok ? pickPraise() : 'Casi.';
      text.append(h('div', { class: 'title' }, title));
      if (!ok) text.append(h('div', {}, 'Respuesta correcta: ', h('b', { lang: q.englishOptions ? 'en' : null }, q.englishOptions ? item.en : item.es)));
      spoken = ok ? title : `Casi. La respuesta es ${q.englishOptions ? item.en : item.es}`;
    } else {
      const title = ok ? (typoWarn ? '¡Correcto!' : pickPraise()) : 'Casi.';
      text.append(h('div', { class: 'title' }, title));
      if (typoWarn) text.append(h('div', {}, note, ' ', en(h('b', {}, show(item.en)))));
      if (!ok) text.append(h('div', {}, 'Respuesta correcta: ', en(h('b', {}, show(item.en))), shownMeaning.es ? ` — ${shownMeaning.es}` : ''));
      else if (!typoWarn) text.append(h('div', {}, en(show(item.en)), shownMeaning.es ? ` = ${shownMeaning.es}` : ''));
      spoken = ok ? `${title} ${show(item.en)} significa ${shownMeaning.es}` : `Casi. La respuesta es ${show(item.en)}, ${shownMeaning.es}`;
      if (ok || q.type !== 'listen') setTimeout(() => speak(item.en), 150);
    }
    fb.append(text, h('button', { type: 'button', class: 'btn primary big', id: 'nextBtn', onclick: next }, 'Continuar'));
    const controls = $('#controls');
    controls.replaceWith(fb);
    announce(spoken);
    $('#nextBtn').focus();
  }
  const PRAISE = ['Great job!', 'Excellent!', 'Perfect!', 'Well done!', 'Awesome!', 'You got it!', '¡Muy bien!'];
  const pickPraise = () => PRAISE[Math.floor(Math.random() * PRAISE.length)];

  function next() {
    if (!quiz || !quiz.answered) return;
    quiz.i++;
    if (quiz.i >= quiz.questions.length) finishQuiz(); else renderQuestion();
  }
  function quitQuiz() {
    if (quiz && quiz.i > 0 && !confirm('¿Salir de esta lección? Se perderá tu progreso en ella.')) return;
    renderHome();
  }

  // ---------- Results ----------
  function finishQuiz() {
    quiz.finished = true;
    const acc = quiz.total ? quiz.correct / quiz.total : 0;
    const L = quiz.level;
    let s = 0;
    if (!quiz.practice) {
      if (L.kind === 'test') s = acc >= 0.95 ? 3 : acc >= 0.88 ? 2 : acc >= 0.8 ? 1 : 0;
      else s = acc >= 0.95 ? 3 : acc >= 0.8 ? 2 : acc >= 0.6 ? 1 : 0;
    }
    if (quiz.mode === 'review') state.stats.reviews++;
    if (quiz.mode === 'gym') state.stats.gym++;
    if (quiz.mode === 'story') {
      state.stories = state.stories || {};
      const rec = state.stories[quiz.storyIdx] || { best: 0, reads: 0 };
      rec.best = Math.max(rec.best, quiz.correct); rec.reads++;
      state.stories[quiz.storyIdx] = rec;
      quiz.xp += 10; // reading bonus
    }
    let xp = quiz.xp + s * 5;
    if (L && L.kind === 'test' && s) xp = Math.round(xp * 1.5);
    const prev = L ? stars(L.id) : 0;
    if (L && !quiz.practice) {
      const rec = state.levels[L.id] || { stars: 0, best: 0, plays: 0 };
      rec.stars = Math.max(rec.stars, s); rec.best = Math.max(rec.best, Math.round(acc * 100)); rec.plays++;
      state.levels[L.id] = rec;
    }
    state.xp += xp;
    const today = dayKey();
    if (state.daily.date !== today) state.daily = { date: today, xp: 0 };
    state.daily.xp += xp;
    state.history[today] = (state.history[today] || 0) + xp;
    if (state.streak.last !== today) {
      state.streak.count = state.streak.last === yesterdayKey() ? state.streak.count + 1 : 1;
      state.streak.last = today;
    }
    state.stats.bestStreak = Math.max(state.stats.bestStreak, state.streak.count);
    const testOutPassed = quiz.testOut != null && s > 0;
    if (testOutPassed) { state.testedOut = state.testedOut || {}; state.testedOut[quiz.testOut] = today; }
    const newBadges = awardBadges();
    save();
    renderStats();

    const idx = L ? LEVELS.indexOf(L) : -1;
    const passed = quiz.practice || s >= 1;
    const nextIdx = idx >= 0 && idx + 1 < LEVELS.length && isUnlocked(idx + 1) ? idx + 1 : -1;
    const headline = quiz.mode === 'story' ? (quiz.correct === quiz.total ? 'Perfect! Entendiste todo el cuento.' : '¡Cuento terminado!') : quiz.mode === 'review' ? '¡Repaso del día terminado!' : quiz.mode === 'gym' ? '¡Rutina del gimnasio terminada!' : quiz.practice ? '¡Práctica terminada!'
      : s === 3 ? 'Perfect! ¡Tres estrellas!' : s >= 1 ? 'Well done! Nivel aprobado.'
        : L.kind === 'test' ? 'Todavía no — necesitas 80%.' : 'Todavía no — necesitas 60%.';
    const xpEl = h('b', {}, `+${xp}`);
    const unitDone = !!L && L.kind === 'test' && prev === 0 && s > 0 && !testOutPassed;
    const card = h('div', { class: 'card result rise' },
      h('h1', {}, headline),
      quiz.practice ? null : h('div', { class: 'result-stars', role: 'img', 'aria-label': `${s} de 3 estrellas` }, [0, 1, 2].map((k) => h('span', { class: k < s ? 'on' : '' }, k < s ? '★' : '☆'))),
      h('div', { class: 'result-grid' },
        h('div', {}, h('b', {}, `${Math.round(acc * 100)}%`), 'aciertos'),
        h('div', {}, xpEl, 'XP ganados'),
        h('div', {}, h('b', {}, streakNow()), 'días de racha')),
      unitDone ? h('div', { class: 'banner', style: `--u:${unitMeta(L.unit).color}` },
        h('span', { class: 'unit-ico', 'aria-hidden': 'true' }, unitMeta(L.unit).icon),
        h('div', {}, `¡Unidad ${L.unit + 1} completa! 🎉`, L.unit + 1 < UNITS.length ? h('div', { class: 'note' }, `Sigue: unidad ${L.unit + 2} — ${UNITS[L.unit + 1].title}`) : h('div', { class: 'note' }, 'Era la última unidad. Amazing!'))) : null,
      testOutPassed ? h('p', { class: 'unlock', id: 'testOutMsg' }, '⏩ ¡Aprobaste el examen! ', h('b', {}, L.unit ? `Las unidades 1 a ${L.unit + 1} ya están abiertas.` : 'La unidad 1 ya está abierta.')) : null,
      !quiz.practice && prev === 0 && s > 0 && nextIdx > 0 ? h('p', { class: 'unlock' }, '🔓 Nuevo nivel desbloqueado: ', h('b', {}, LEVELS[nextIdx].title)) : null,
      newBadges.length ? h('div', { class: 'tip' }, h('strong', {}, newBadges.length > 1 ? '🏅 Nuevas insignias: ' : '🏅 Nueva insignia: '), newBadges.map((b) => `${b.icon} ${b.name}`).join(', ')) : null,
      quiz.missed.length ? h('div', { class: 'missed-box' }, h('h2', {}, 'Palabras para repasar'),
        h('ul', { class: 'vocab missed' }, quiz.missed.map((it) => h('li', {}, speakBtn(it.en), h('div', {}, h('div', { lang: 'en' }, h('b', {}, show(it.en))), h('div', { class: 'es' }, it.es)))))) : null,
      h('div', { class: 'controls' },
        h('button', { type: 'button', class: 'btn ghost', onclick: renderHome }, 'Inicio'),
        h('div', { style: 'display:flex;gap:10px' },
          h('button', { type: 'button', class: 'btn', onclick: quiz.again || (() => startQuiz(L)) }, quiz.mode === 'story' ? 'Leer otra vez' : quiz.practice ? 'Otra vez' : 'Intentar de nuevo'),
          quiz.mode === 'story' ? h('button', { type: 'button', class: 'btn primary big', id: 'allStoriesBtn', onclick: renderStories }, 'Todos los cuentos →') : null,
          passed && nextIdx > 0 ? h('button', { type: 'button', class: 'btn primary big', id: 'nextLevelBtn', onclick: () => openLevel(nextIdx) }, 'Siguiente nivel →') : null)));
    main.replaceChildren(h('div', { class: 'wrap' }, card));
    countUp(xpEl, xp);
    if (s === 3 || unitDone || (quiz.practice && quiz.total > 0 && quiz.correct === quiz.total)) confetti();
    announce(`${headline} ${Math.round(acc * 100)} por ciento. ${xp} XP ganados.`);
    main.focus();
    const nb = $('#nextLevelBtn'); if (nb) nb.focus();
  }

  // ---------- Celebration ----------
  function countUp(el, to) {
    if (reducedMotion() || to <= 0) return;
    const t0 = performance.now();
    const f = (t) => { const k = Math.min(1, (t - t0) / 700); el.textContent = '+' + Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }
  function confetti() {
    if (reducedMotion()) return;
    const old = document.getElementById('confetti'); if (old) old.remove();
    const c = h('canvas', { id: 'confetti', 'aria-hidden': 'true' }); document.body.append(c);
    const ctx = c.getContext('2d'); const W = (c.width = innerWidth); const H = (c.height = innerHeight);
    const colors = ['#fbbf24', '#fb7185', '#34d399', '#38bdf8', '#a78bfa', '#f472b6'];
    const ps = Array.from({ length: 90 }, () => ({ x: W / 2 + (Math.random() - 0.5) * W * 0.35, y: H * 0.32, vx: (Math.random() - 0.5) * 10, vy: -Math.random() * 10 - 3,
      r: Math.random() * 7 + 5, c: colors[Math.floor(Math.random() * colors.length)], a: Math.random() * 6, va: (Math.random() - 0.5) * 0.3 }));
    const t0 = performance.now();
    const step = (t) => {
      const k = (t - t0) / 1800; ctx.clearRect(0, 0, W, H);
      for (const p of ps) {
        p.vy += 0.25; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.a += p.va;
        ctx.save(); ctx.globalAlpha = Math.max(0, 1 - k); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore();
      }
      if (k < 1 && c.isConnected) requestAnimationFrame(step); else c.remove();
    };
    requestAnimationFrame(step);
  }

  // ---------- Practice ----------
  function startPractice() {
    setScreen('practiceBtn', startPractice);
    const played = LEVELS.filter((l) => l.kind === 'lesson' && state.levels[l.id]).flatMap((l) => l.items);
    if (played.length < 4) {
      main.replaceChildren(h('div', { class: 'wrap' }, h('div', { class: 'card empty rise' },
        h('div', { class: 'big', 'aria-hidden': 'true' }, '🎯'),
        h('h1', {}, 'Todavía no hay nada que practicar'),
        h('p', {}, 'Termina uno o dos niveles primero. La práctica mezcla las palabras que más fallas.'),
        h('button', { type: 'button', class: 'btn primary', onclick: renderHome }, 'Volver al inicio'))));
      main.focus();
      return;
    }
    const score = (it) => { const w = state.words[it.en] || { r: 0, w: 0 }; return w.w * 2 - w.r + Math.random() * 1.5; };
    const items = played.slice().sort((a, b) => score(b) - score(a)).slice(0, 10);
    startQuiz({ id: 'practice', unit: -1, kind: 'practice', title: 'Práctica' }, items);
    quiz.again = startPractice;
  }

  // ---------- Daily review (spaced repetition) ----------
  function startReview() {
    setScreen('reviewBtn', startReview);
    const due = shuffle(dueItems()).slice(0, 15);
    if (!due.length) {
      const total = Object.keys(state.srs).length;
      quiz = null;
      main.replaceChildren(h('div', { class: 'wrap' }, h('div', { class: 'card empty rise' },
        h('div', { class: 'big', 'aria-hidden': 'true' }, total ? '🎉' : '🧠'),
        h('h1', {}, total ? '¡Estás al día!' : 'Todavía no hay nada que repasar'),
        h('p', {}, total
          ? `Tienes ${total} palabras en tu memoria. Cada una regresa según un horario — 1 día, 3 días, una semana, 2 semanas, un mes — para que no se te olvide. Vuelve mañana.`
          : 'Las palabras que contestas bien en las lecciones entran a tu memoria y regresan aquí según un horario para que nunca se te olviden.'),
        h('button', { type: 'button', class: 'btn primary', onclick: renderHome }, 'Volver al inicio'))));
      main.focus();
      return;
    }
    const all = LEVELS.filter((l) => l.kind === 'lesson').flatMap((l) => l.items);
    const questions = due.map((item) => {
      const types = allowedTypes(item).filter((t) => t !== 'mc_en_es');
      return makeQuestion(types[Math.floor(Math.random() * types.length)], item, [due, all]);
    });
    runQuiz({ id: 'review', unit: -1, kind: 'practice', title: 'Repaso del día' }, questions, { practice: true, pools: [due, all], mode: 'review', again: startReview });
  }

  // ---------- Verb Gym (English verb forms) ----------
  const VB = window.LETSGO_VERBS;
  const gymPrefs = () => (state.gymPrefs = state.gymPrefs || { forms: ['past'], set: 'all' });
  function renderGym() {
    quiz = null;
    setScreen('gymBtn', renderGym);
    const p = gymPrefs();
    p.forms = p.forms.filter((f) => VB.FORMS[f]);
    const formBoxes = Object.entries(VB.FORMS).map(([k, f]) => h('label', { class: 'row' },
      h('input', { type: 'checkbox', value: k, checked: p.forms.includes(k), onchange: (e) => {
        p.forms = e.target.checked ? [...new Set([...p.forms, k])] : p.forms.filter((t) => t !== k); save();
        $('#gymStart').disabled = p.forms.length === 0;
      } }), f.label));
    const setRadios = [['all', 'Todos los verbos'], ['regular', 'Solo regulares'], ['irregular', 'Solo irregulares']].map(([k, label]) =>
      h('label', { class: 'row' }, h('input', { type: 'radio', name: 'gymset', value: k, checked: p.set === k, onchange: () => { p.set = k; save(); } }), label));
    main.replaceChildren(h('div', { class: 'wrap' }, h('div', { class: 'card' },
      h('h1', {}, '🏋️ Gimnasio de verbos'),
      h('p', {}, `Practica las formas de los verbos en inglés hasta que salgan solas. ${VB.verbs.length} verbos, ${Object.keys(VB.FORMS).length} formas. 15 repeticiones por rutina — la mitad escritas, la mitad de opción múltiple. Aquí la ortografía cuenta.`),
      h('fieldset', { class: 'gym-set' }, h('legend', {}, 'Formas'), formBoxes),
      h('fieldset', { class: 'gym-set' }, h('legend', {}, 'Verbos'), setRadios),
      h('details', { class: 'gym-table' }, h('summary', {}, 'Ver las reglas'),
        h('ul', {}, VB.RULES.map((r) => h('li', {}, r)))),
      h('div', { class: 'controls' },
        h('button', { type: 'button', class: 'btn ghost', onclick: renderHome }, '← Volver'),
        h('button', { type: 'button', class: 'btn primary big', id: 'gymStart', disabled: p.forms.length === 0, onclick: startGym }, 'Empezar rutina')))));
    main.focus();
  }
  function startGym() {
    const p = gymPrefs();
    const verbs = VB.verbs.filter((v) => p.set === 'all' || (p.set === 'irregular' ? v.irregular : !v.irregular));
    const questions = [];
    for (let n = 0; n < 15; n++) {
      const v = verbs[Math.floor(Math.random() * verbs.length)];
      const fk = p.forms[Math.floor(Math.random() * p.forms.length)];
      const F = VB.FORMS[fk];
      const form = v.forms[fk];
      const item = { en: form, es: '' };
      const prompt = () => h('span', {}, en(h('span', {}, v.base)), h('span', { class: 'note gym-es' }, ` (${v.es})`), h('br'),
        h('span', { class: 'gym-tense' }, F.label), h('br'), h('span', { class: 'note gym-es', lang: 'en' }, F.frame.replace('___', '_____')));
      const base = { item, prompt, kindLabel: 'Gimnasio de verbos', meaning: { es: `${v.base} → ${F.short}` } };
      if (n % 2 === 0) questions.push(Object.assign(base, { type: 'type' }));
      else {
        // Distractors: the verb's other forms plus the "regular" guess (goed, eated) — the mistakes people really make.
        const pool = [...new Set([...Object.values(v.forms), ...VB.wrongGuesses(v, fk)])].filter((f) => f !== form);
        const opts = shuffle(pool).slice(0, 3).map((f) => ({ en: f, es: '' }));
        questions.push(Object.assign(base, { type: 'mc_es_en', options: shuffle([item, ...opts]) }));
      }
    }
    runQuiz({ id: 'gym', unit: -1, kind: 'practice', title: 'Gimnasio de verbos' }, questions, { practice: true, gym: true, noWords: true, strict: true, mode: 'gym', pools: [[]], again: startGym });
  }

  // ---------- Stories ----------
  const STORIES = window.LETSGO_STORIES;
  const storyUnlocked = (st) => state.settings.unlockAll || LEVELS.some((l) => l.unit === st.unit - 1 && stars(l.id) > 0);
  const storiesRead = () => Object.keys(state.stories || {}).length;
  function renderStories() {
    quiz = null;
    setScreen('storiesBtn', renderStories);
    main.replaceChildren(h('div', { class: 'wrap' },
      h('div', { class: 'page-head' }, h('span', { class: 'unit-ico', 'aria-hidden': 'true' }, '📖'), h('h1', { style: 'margin:0' }, 'Cuentos')),
      h('p', { class: 'note' }, 'Cuentos cortos en inglés con las palabras de cada unidad. Un cuento se abre cuando terminas un nivel de su unidad. Léelo, toca "Español" en cualquier línea si te atoras y luego contesta 3 preguntas.'),
      h('div', { class: 'tiles story-tiles' }, STORIES.map((st, i) => {
        const sm = unitMeta(st.unit - 1);
        const open = storyUnlocked(st);
        const rec = (state.stories || {})[i];
        const label = `Cuento ${i + 1}, unidad ${st.unit}: ${st.title}. ${open ? (rec ? `Mejor puntaje ${rec.best} de ${st.questions.length}` : 'Sin leer') : 'Bloqueado — termina un nivel de la unidad ' + st.unit}`;
        return h('button', { type: 'button', id: `story-${i}`, class: `tile ${rec ? 'done' : ''}`, style: `--u:${sm.color}`, disabled: !open, 'aria-label': label, onclick: () => openStory(i) },
          h('span', { class: 'node', 'aria-hidden': 'true' }, open ? (rec ? '✓' : sm.icon) : '🔒'),
          h('span', { class: 'en-title', lang: 'en', 'aria-hidden': 'true' }, st.en),
          h('span', { class: 'note', 'aria-hidden': 'true' }, st.title),
          h('span', { class: 'stars', 'aria-hidden': 'true' }, rec ? `✓ ${rec.best}/${st.questions.length}` : ''));
      }))));
    main.focus();
  }
  function openStory(i) {
    quiz = null;
    setScreen('storiesBtn', () => openStory(i));
    lastFocusId = `story-${i}`;
    const st = STORIES[i];
    const lines = h('ol', { class: 'story' }, st.lines.map(([line, es], n) => {
      const tid = `tr-${i}-${n}`;
      const tr = h('p', { class: 'story-es', id: tid, hidden: true }, es);
      const toggle = h('button', { type: 'button', class: 'btn ghost small', 'aria-expanded': 'false', 'aria-controls': tid, onclick: (e) => {
        const openNow = tr.hidden; tr.hidden = !openNow; e.currentTarget.setAttribute('aria-expanded', String(openNow));
      } }, 'Español');
      return h('li', {}, h('div', { class: 'story-line' }, speakBtn(line), h('p', { lang: 'en', class: 'story-en' }, line), toggle), tr);
    }));
    const showAll = h('button', { type: 'button', class: 'btn ghost', 'aria-pressed': 'false', onclick: (e) => {
      const on = e.currentTarget.getAttribute('aria-pressed') !== 'true';
      e.currentTarget.setAttribute('aria-pressed', String(on));
      e.currentTarget.textContent = on ? 'Ocultar el español' : 'Mostrar todo en español';
      lines.querySelectorAll('.story-es').forEach((p) => { p.hidden = !on; });
      lines.querySelectorAll('[aria-controls]').forEach((b) => b.setAttribute('aria-expanded', String(on)));
    } }, 'Mostrar todo en español');
    // Read it to me: each line lights up while it is read; the button becomes Stop.
    const lis = [...lines.children];
    const mark = (n) => lis.forEach((li, k) => {
      li.classList.toggle('reading', k === n);
      if (k === n) { li.setAttribute('aria-current', 'true'); li.scrollIntoView({ block: 'nearest', behavior: reducedMotion() ? 'auto' : 'smooth' }); } else li.removeAttribute('aria-current');
    });
    let reading = false;
    const readAll = st.lines.every((l) => canSay(l[0])) ? h('button', { type: 'button', class: 'btn ghost', id: 'readAllBtn', onclick: (e) => {
      const btn = e.currentTarget;
      if (reading) { stopSpeech(); return; }
      reading = true; btn.textContent = '⏹ Parar';
      speakSeq(st.lines.map((l) => l[0]), mark, () => { reading = false; btn.textContent = '🔊 Léemelo'; mark(-1); });
    } }, '🔊 Léemelo') : null;
    main.replaceChildren(h('div', { class: 'wrap' }, h('div', { class: 'card' },
      h('div', { class: 'kind' }, `Cuento ${i + 1} · Unidad ${st.unit}`),
      h('h1', {}, h('span', { lang: 'en' }, st.en)),
      h('p', { class: 'note' }, st.title),
      h('div', { class: 'story-tools' }, readAll, showAll),
      lines,
      h('div', { class: 'controls' },
        h('button', { type: 'button', class: 'btn ghost', onclick: renderStories }, '← Todos los cuentos'),
        h('button', { type: 'button', class: 'btn primary big', id: 'storyQuizBtn', onclick: () => startStoryQuiz(i) }, 'Contestar las preguntas →')))));
    main.focus();
  }
  function startStoryQuiz(i) {
    const st = STORIES[i];
    // Questions are asked in Spanish, answers are in Spanish, so they test understanding of the English story.
    const questions = st.questions.map(([q, opts, ans]) => {
      const items = opts.map((o) => ({ en: o, es: o }));
      return { type: 'mc_en_es', item: items[ans], options: shuffle(items.slice()), prompt: () => q, story: true, noSpeak: true, kindLabel: `Pregunta del cuento · ${st.en}` };
    });
    runQuiz({ id: `story${i}`, unit: -1, kind: 'practice', title: st.title }, questions,
      { practice: true, noWords: true, mode: 'story', storyIdx: i, pools: [[]], again: () => openStory(i) });
  }

  // ---------- Dictionary ----------
  const DICT = LEVELS.filter((l) => l.kind === 'lesson').flatMap((l) => l.items.map((it) => ({
    it, unit: l.unit, level: l.title, key: stripAccents(`${show(it.en)} ${it.es}`.toLowerCase()),
  })));
  const wordStatus = (it) => { const r = state.srs[it.en]; return !r ? 'new' : r.box >= 5 ? 'mastered' : 'learning'; };
  const STATUS_TEXT = { new: 'Sin aprender', learning: 'Aprendiendo', mastered: 'Dominada' };
  let dictQuery = ''; let dictFilter = null;
  function renderWords() {
    quiz = null;
    setScreen('wordsBtn', renderWords);
    if (!dictFilter) dictFilter = Object.keys(state.srs).length ? 'learned' : 'all';
    const counts = { learned: 0, mastered: 0 };
    for (const d of DICT) { const st = wordStatus(d.it); if (st !== 'new') counts.learned++; if (st === 'mastered') counts.mastered++; }
    const list = h('ul', { class: 'vocab dict-list', 'aria-label': 'Palabras' });
    const status = h('p', { class: 'note', role: 'status' });
    const draw = () => {
      const q = stripAccents(dictQuery.trim().toLowerCase());
      const hits = DICT.filter((d) => {
        const st = wordStatus(d.it);
        if (dictFilter === 'learned' && st === 'new') return false;
        if (dictFilter === 'mastered' && st !== 'mastered') return false;
        if (dictFilter === 'new' && st !== 'new') return false;
        return !q || d.key.includes(q);
      });
      const shown = hits.slice(0, 150);
      list.replaceChildren(...shown.map((d) => {
        const st = wordStatus(d.it); const m = unitMeta(d.unit);
        return h('li', { style: `--u:${m.color}` }, speakBtn(d.it.en),
          h('div', { class: 'dict-main' }, h('div', { lang: 'en' }, h('b', {}, show(d.it.en))), h('div', { class: 'es' }, d.it.es),
            h('div', { class: 'dict-meta' }, h('span', { class: `st st-${st}` }, STATUS_TEXT[st]), h('span', { class: 'note' }, ` · Unidad ${d.unit + 1} · ${d.level}`))));
      }));
      status.textContent = hits.length > shown.length ? `Mostrando ${shown.length} de ${hits.length} resultados — escribe más para afinar la búsqueda.` : `${hits.length} ${hits.length === 1 ? 'resultado' : 'resultados'}`;
      if (!hits.length) list.append(h('li', { class: 'dict-empty' }, dictFilter === 'learned' && !counts.learned ? 'Todavía no hay palabras aprendidas — termina un nivel y aparecerán aquí.' : 'Nada. Prueba otra forma de escribirlo o búscalo en español.'));
    };
    let t = null;
    const input = h('input', { type: 'search', id: 'dictSearch', class: 'answer-input dict-search', value: dictQuery, placeholder: 'Busca en inglés o en español…', autocomplete: 'off', spellcheck: 'false',
      oninput: (e) => { dictQuery = e.target.value; clearTimeout(t); t = setTimeout(draw, 120); } });
    const filter = h('fieldset', { class: 'seg dict-filter' }, h('legend', { class: 'sr-only' }, 'Mostrar'),
      [['all', `Todas (${DICT.length})`], ['learned', `Aprendidas (${counts.learned})`], ['mastered', `Dominadas (${counts.mastered})`], ['new', 'Sin aprender']].map(([v, label]) =>
        h('label', {}, h('input', { type: 'radio', name: 'dictFilter', value: v, checked: dictFilter === v, onchange: () => { dictFilter = v; draw(); } }), label)));
    main.replaceChildren(h('div', { class: 'wrap' }, h('div', { class: 'card rise' },
      h('div', { class: 'page-head' }, h('span', { class: 'unit-ico', 'aria-hidden': 'true' }, '🔎'), h('h1', { style: 'margin:0' }, 'Palabras')),
      h('p', { class: 'note' }, 'Todas las palabras y frases del curso. Los acentos no importan al buscar.'),
      h('label', { for: 'dictSearch', class: 'sr-only' }, 'Buscar palabras'), input, filter, status, list)));
    draw();
    input.focus();
  }

  // ---------- Rules of thumb (Reglas) ----------
  const RULES = window.LETSGO_RULES || [];
  const RULE_GROUPS = { words: 'Palabras', grammar: 'Gramática' };
  let rulesQuery = ''; let rulesFilter = 'all';
  function renderRules() {
    quiz = null;
    setScreen('rulesBtn', renderRules);
    const list = h('div', { class: 'rules-list', id: 'rulesList' });
    const status = h('p', { class: 'note', role: 'status' });
    const draw = () => {
      const q = stripAccents(rulesQuery.trim().toLowerCase());
      const hits = RULES.map((r, i) => [r, i]).sort((a, b) => (a[0].group === 'grammar') - (b[0].group === 'grammar')).filter(([r]) => (rulesFilter === 'all' || r.group === rulesFilter)
        && (!q || stripAccents([r.title, r.rule, r.watch || '', ...r.examples.flat()].join(' ').toLowerCase()).includes(q)));
      list.replaceChildren(...hits.map(([r, i]) => h('details', { class: 'card rule', id: `rule-${i}`, open: q ? true : null },
        h('summary', {}, h('span', { class: 'rule-tag' }, RULE_GROUPS[r.group]), h('span', { class: 'sr-only' }, ': '), h('span', { class: 'rule-title' }, r.title)),
        h('p', { class: 'rule-text' }, r.rule),
        h('ul', { class: 'vocab rule-ex', 'aria-label': 'Ejemplos' }, r.examples.map(([e, s]) =>
          h('li', {}, speakBtn(e), h('div', {}, h('div', { lang: 'en' }, h('b', {}, e)), h('div', { class: 'es' }, s))))),
        r.watch ? h('p', { class: 'rule-watch' }, h('b', {}, 'Ojo: '), r.watch) : null)));
      status.textContent = `${hits.length} ${hits.length === 1 ? 'regla' : 'reglas'}`;
      if (!hits.length) list.append(h('p', { class: 'note' }, 'Ninguna regla coincide. Prueba otra palabra, en español o en inglés.'));
    };
    let t = null;
    const input = h('input', { type: 'search', id: 'rulesSearch', class: 'answer-input dict-search', value: rulesQuery, placeholder: 'Busca en las reglas…', autocomplete: 'off', spellcheck: 'false',
      oninput: (e) => { rulesQuery = e.target.value; clearTimeout(t); t = setTimeout(draw, 120); } });
    const counts = { all: RULES.length, words: RULES.filter((r) => r.group === 'words').length, grammar: RULES.filter((r) => r.group === 'grammar').length };
    const filter = h('fieldset', { class: 'seg dict-filter' }, h('legend', { class: 'sr-only' }, 'Mostrar'),
      [['all', 'Todas'], ['words', 'Palabras'], ['grammar', 'Gramática']].map(([v, label]) =>
        h('label', {}, h('input', { type: 'radio', name: 'rulesFilter', value: v, checked: rulesFilter === v, onchange: () => { rulesFilter = v; draw(); } }), `${label} (${counts[v]})`)));
    const setAll = (open) => list.querySelectorAll('details').forEach((d) => { d.open = open; });
    main.replaceChildren(h('div', { class: 'wrap' },
      h('div', { class: 'page-head' }, h('span', { class: 'unit-ico', 'aria-hidden': 'true' }, '👍'), h('h1', { style: 'margin:0' }, 'Reglas de oro')),
      h('p', { class: 'note' }, 'Reglas cortas que funcionan casi siempre, para las palabras y para la gramática. Abre una regla para ver ejemplos que puedes escuchar y la trampa más común.'),
      h('label', { for: 'rulesSearch', class: 'sr-only' }, 'Buscar en las reglas'), input, filter,
      h('div', { class: 'story-tools' },
        h('button', { type: 'button', class: 'btn ghost small', onclick: () => setAll(true) }, 'Abrir todas'),
        h('button', { type: 'button', class: 'btn ghost small', onclick: () => setAll(false) }, 'Cerrar todas')),
      status, list));
    draw();
    main.focus();
  }

  // ---------- Achievements ----------
  const done = () => LEVELS.filter((l) => stars(l.id) > 0).length;
  // Counters used by the badges; "n" lets locked badges show progress (e.g. 34 / 200).
  const testsPassed = () => LEVELS.filter((l) => l.kind === 'test' && stars(l.id) > 0).length;
  const threeStars = () => LEVELS.filter((l) => stars(l.id) === 3).length;
  const wordsKnown = () => Object.keys(state.srs).length;
  const wordsMastered = () => Object.values(state.srs).filter((r) => r.box >= 5).length;
  const UNIT_COUNT = new Set(LEVELS.map((l) => l.unit)).size;
  const B = (id, icon, name, desc, n, goal) => ({ id, icon, name, desc, n, goal, test: () => n() >= goal });
  const BADGES = [
    B('first', '🌱', 'Primeros pasos', 'Termina tu primer nivel', done, 1),
    B('ten', '🚶', 'En camino', 'Termina 10 niveles', done, 10),
    B('thirty', '🏃', 'Agarrando vuelo', 'Termina 30 niveles', done, 30),
    B('half', '⛰️', 'Sesenta y contando', 'Termina 60 niveles', done, 60),
    B('all', '🎓', 'Graduado', `Termina los ${LESSON_COUNT} niveles`, done, LESSON_COUNT),
    B('unit', '🏆', 'Campeón de unidad', 'Aprueba un examen de unidad', testsPassed, 1),
    B('units5', '🥇', 'Cinco unidades', 'Aprueba 5 exámenes de unidad', testsPassed, 5),
    B('unitsAll', '🏰', 'Gran campeón', `Aprueba los ${UNIT_COUNT} exámenes de unidad`, testsPassed, UNIT_COUNT),
    B('perfect', '⭐', 'Perfect!', 'Saca 3 estrellas en un nivel', threeStars, 1),
    B('perfect25', '🌟', 'Perfeccionista', 'Saca 3 estrellas en 25 niveles', threeStars, 25),
    B('streak3', '🔥', 'Calentando', 'Llega a 3 días de racha', () => state.stats.bestStreak, 3),
    B('streak7', '📅', 'Una semana completa', 'Llega a 7 días de racha', () => state.stats.bestStreak, 7),
    B('streak30', '💪', 'Imparable', 'Llega a 30 días de racha', () => state.stats.bestStreak, 30),
    B('streak100', '🌋', 'En llamas', 'Llega a 100 días de racha', () => state.stats.bestStreak, 100),
    B('xp1000', '💎', '1,000 XP', 'Gana 1,000 XP', () => state.xp, 1000),
    B('xp5000', '👑', '5,000 XP', 'Gana 5,000 XP', () => state.xp, 5000),
    B('words100', '📚', 'Coleccionista', 'Aprende 100 palabras', wordsKnown, 100),
    B('words500', '🧠', 'Diccionario andante', 'Aprende 500 palabras', wordsKnown, 500),
    B('master100', '🎯', '¡Se me quedó!', 'Domina 100 palabras', wordsMastered, 100),
    B('review1', '🔁', 'Buena memoria', 'Termina un repaso del día', () => state.stats.reviews, 1),
    B('review20', '🗝️', 'Nunca se olvida', 'Termina 20 repasos del día', () => state.stats.reviews, 20),
    B('gym1', '🏋️', 'Al gimnasio', 'Termina una rutina de verbos', () => state.stats.gym, 1),
    B('gym20', '🦾', 'Máquina de verbos', 'Termina 20 rutinas de verbos', () => state.stats.gym, 20),
    B('reader', '📖', 'Ratón de biblioteca', 'Lee tu primer cuento', storiesRead, 1),
    B('reader10', '📚', 'Amante de los cuentos', 'Lee 10 cuentos', storiesRead, 10),
    B('readerAll', '🏛️', 'Credencial de biblioteca', `Lee los ${STORIES.length} cuentos`, storiesRead, STORIES.length),
    B('typist', '⌨️', 'Buena ortografía', 'Escribe 100 respuestas perfectas sin pistas', () => state.stats.perfectTyped || 0, 100),
  ];
  function badgeProgress(b) {
    const cur = Math.max(0, Math.min(b.goal, Math.floor(b.n() || 0)));
    const label = `${num(cur)} / ${num(b.goal)}`;
    return h('span', { class: 'badge-prog' },
      h('span', { class: 'bar', role: 'progressbar', 'aria-label': `Progreso: ${b.name}`, 'aria-valuemin': '0', 'aria-valuemax': String(b.goal), 'aria-valuenow': String(cur), 'aria-valuetext': label },
        h('span', { style: `width:${Math.round((cur / b.goal) * 100)}%` })),
      h('span', { class: 'note' }, label));
  }
  function awardBadges() {
    const fresh = [];
    for (const b of BADGES) if (!state.badges[b.id] && b.test()) { state.badges[b.id] = dayKey(); fresh.push(b); }
    return fresh;
  }

  // ---------- Stats ----------
  // Activity calendar (last 12 weeks of XP, one square per day)
  function activityCalendar(weeks = 12) {
    const end = new Date(); end.setHours(12, 0, 0, 0);
    const start = new Date(end); start.setDate(end.getDate() - end.getDay() - (weeks - 1) * 7); // a Sunday
    const goal = state.settings.goal || 50;
    const cells = []; let activeDays = 0, total = 0;
    for (const d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const k = dayKey(d); const xp = state.history[k] || 0;
      if (xp > 0) { activeDays++; total += xp; }
      const lvl = xp <= 0 ? 0 : xp < goal / 2 ? 1 : xp < goal ? 2 : xp < goal * 2 ? 3 : 4;
      const label = `${d.toLocaleDateString('es-MX', { weekday: 'short', month: 'short', day: 'numeric' })}: ${xp} XP`;
      cells.push(h('span', { class: `day lv${lvl}${k === dayKey() ? ' today' : ''}`, title: label }));
    }
    const days = cells.length;
    return h('section', { class: 'activity', 'aria-labelledby': 'activityH' },
      h('h2', { id: 'activityH' }, 'Últimas 12 semanas'),
      h('p', { class: 'note', id: 'activitySum' }, activeDays
        ? `Practicaste ${activeDays} de los últimos ${days} días y ganaste ${num(total)} XP.`
        : 'Tus días de práctica se irán llenando aquí. Cada cuadrito es un día.'),
      h('div', { class: 'cal', role: 'img', 'aria-labelledby': 'activitySum' }, cells),
      h('div', { class: 'cal-key', 'aria-hidden': 'true' }, 'Menos',
        [0, 1, 2, 3, 4].map((n) => h('span', { class: `day lv${n}` })), 'Más'));
  }

  function renderStatsPage() {
    quiz = null;
    setScreen('statsBtn', renderStatsPage);
    const learned = Object.keys(state.srs).length;
    const mastered = Object.values(state.srs).filter((r) => r.box >= 5).length;
    const acc = state.stats.questions ? Math.round((state.stats.correct / state.stats.questions) * 100) : 0;
    const starTotal = LEVELS.reduce((n, l) => n + stars(l.id), 0);
    const earned = BADGES.filter((b) => state.badges[b.id]).length;
    main.replaceChildren(h('div', { class: 'wrap' }, h('div', { class: 'card stats-page rise' },
      h('h1', {}, 'Tus estadísticas'),
      h('div', { class: 'result-grid' },
        h('div', {}, h('b', {}, num(state.xp)), 'XP en total'),
        h('div', {}, h('b', {}, `${done()} / ${LESSON_COUNT}`), 'niveles listos'),
        h('div', {}, h('b', {}, `${starTotal} / ${LESSON_COUNT * 3}`), 'estrellas'),
        h('div', {}, h('b', {}, streakNow()), 'días de racha'),
        h('div', {}, h('b', {}, state.stats.bestStreak), 'mejor racha'),
        h('div', {}, h('b', {}, learned), 'palabras aprendidas'),
        h('div', {}, h('b', {}, mastered), 'palabras dominadas'),
        h('div', {}, h('b', {}, `${acc}%`), 'aciertos'),
        h('div', {}, h('b', {}, dueItems().length), 'por repasar'),
        h('div', {}, h('b', {}, `${storiesRead()} / ${STORIES.length}`), 'cuentos leídos')),
      h('p', { class: 'note' }, '"Dominada" quiere decir que la has recordado en los repasos por un mes o más.'),
      activityCalendar(),
      h('h2', {}, `Insignias (${earned} / ${BADGES.length})`),
      h('ul', { class: 'badges' }, BADGES.map((b) => {
        const got = state.badges[b.id];
        return h('li', { class: got ? 'got' : 'locked' },
          h('span', { class: 'badge-icon', 'aria-hidden': 'true' }, got ? b.icon : '🔒'),
          h('span', { class: 'badge-text' }, h('b', {}, b.name), h('br'), h('span', { class: 'note' }, b.desc + (got ? ` — ganada el ${got}` : '')),
            got ? null : badgeProgress(b)));
      })),
      h('div', { class: 'controls' }, h('button', { type: 'button', class: 'btn ghost', onclick: renderHome }, '← Volver')))));
    main.focus();
  }

  // ---------- Settings ----------
  function fillVoiceSelect() {
    const sel = $('#setVoice');
    const rec = Object.keys(AUDIO).length ? [h('option', { value: '' }, 'Voz grabada incluida')] : [];
    sel.replaceChildren(...rec, ...voices.map((v) => h('option', { value: v.name }, `${/Windows/.test(navigator.userAgent) ? 'Windows: ' : ''}${v.name} (${v.lang})`)));
    sel.value = systemVoice() ? state.settings.voice : (rec.length ? '' : (voices[0] ? voices[0].name : ''));
    $('#voiceBox').hidden = !hasVoice();
    const nv = $('#noVoice');
    nv.hidden = hasVoice();
    nv.textContent = 'No se encontró ninguna voz en inglés. En Windows: Configuración → Hora e idioma → Voz → Agregar voces → English (United States).';
  }
  // ---------- Reset one unit (Danger zone) ----------
  const unitProgress = (ui) => {
    const lv = LEVELS.filter((l) => l.unit === ui);
    const si = STORIES.findIndex((st) => st.unit === ui + 1);
    const words = new Set(lv.flatMap((l) => l.items.map((it) => it.en)));
    const learned = [...words].filter((w) => state.srs[w] || state.words[w]).length;
    return { lv, si, words, done: lv.filter((l) => stars(l.id) > 0).length, learned, story: si >= 0 && !!(state.stories || {})[si] };
  };
  function resetUnitInfo() {
    const ui = Number($('#resetUnitSel').value); const p = unitProgress(ui);
    $('#resetUnitInfo').textContent = `Unidad ${ui + 1}: ${p.done} de ${p.lv.length} niveles listos, ${p.learned} palabras practicadas${p.si >= 0 ? `, cuento ${p.story ? "leído" : "sin leer"}` : ""}.`;
  }
  function fillResetUnit() {
    const sel = $('#resetUnitSel'); const keep = sel.value;
    sel.replaceChildren(...UNITS.map((u, ui) => h('option', { value: String(ui) }, `Unidad ${ui + 1} — ${u.title}`)));
    if (keep) sel.value = keep;
    resetUnitInfo();
  }
  function resetUnit(ui) {
    const p = unitProgress(ui);
    for (const l of p.lv) delete state.levels[l.id];
    for (const w of p.words) { delete state.srs[w]; delete state.words[w]; }
    if (p.si >= 0 && state.stories) delete state.stories[p.si];
    if (state.testedOut) delete state.testedOut[ui];
    save();
  }
  function openSettings() {
    const s = state.settings;
    $('#setSound').checked = s.sound; $('#setUnlock').checked = s.unlockAll;
    $('#setGoal').value = String(s.goal); $('#setRate').value = String(s.rate);
    $('#rateVal').textContent = `${s.rate}×`;
    document.querySelectorAll('input[name="theme"]').forEach((r) => { r.checked = r.value === (s.theme || 'dark'); });
    fillVoiceSelect();
    fillResetUnit();
    $('#settings').showModal();
  }
  function wireSettings() {
    const s = () => state.settings;
    $('#setSound').addEventListener('change', (e) => { s().sound = e.target.checked; save(); });
    document.querySelectorAll('input[name="theme"]').forEach((r) => r.addEventListener('change', () => { s().theme = r.value; applyTheme(); save(); }));
    $('#setUnlock').addEventListener('change', (e) => { s().unlockAll = e.target.checked; save(); });
    $('#setGoal').addEventListener('change', (e) => { s().goal = Number(e.target.value); save(); });
    $('#setVoice').addEventListener('change', (e) => { s().voice = e.target.value; save(); });
    $('#setRate').addEventListener('input', (e) => { s().rate = Number(e.target.value); $('#rateVal').textContent = `${s().rate}×`; save(); });
    $('#testVoice').addEventListener('click', () => speak('Hello! How are you today?'));
    $('#resetUnitSel').addEventListener('change', resetUnitInfo);
    $('#resetUnitBtn').addEventListener('click', () => {
      const ui = Number($('#resetUnitSel').value);
      if (!confirm(`¿Reiniciar la unidad ${ui + 1} (${UNITS[ui].title})? Se borrarán sus estrellas, la práctica de sus palabras y el puntaje de su cuento. Tus XP, tu racha y tus insignias se quedan. No se puede deshacer.`)) return;
      resetUnit(ui); resetUnitInfo(); announce(`La unidad ${ui + 1} se reinició.`);
    });
    $('#resetBtn').addEventListener('click', () => {
      if (!confirm('¿Borrar TODO tu progreso, XP y racha? No se puede deshacer.')) return;
      const keep = state.settings;
      state = structuredClone(DEFAULT); state.settings = keep; save();
      $('#settings').close();
    });
    $('#settings').addEventListener('close', () => { if (!inLesson()) (redraw || renderHome)(); });
  }

  // ---------- Keyboard ----------
  document.addEventListener('keydown', (e) => {
    if (!inLesson() || $('#settings').open) return;
    const q = quiz.questions[quiz.i];
    const typing = e.target.tagName === 'INPUT';
    if (e.key === 'Enter' && !typing && e.target.tagName !== 'BUTTON') { e.preventDefault(); quiz.answered ? next() : check(); return; }
    if (e.key === 'Enter' && e.target.tagName === 'BUTTON' && !quiz.answered && q.options && e.target.classList.contains('opt') && ui.selected != null
        && e.target.getAttribute('aria-pressed') === 'true') { e.preventDefault(); check(); return; }
    if (typing) return;
    if (q && q.options && !quiz.answered && /^[1-4]$/.test(e.key)) {
      const btn = document.querySelector(`#qcard .options .opt[data-idx="${Number(e.key) - 1}"]`);
      if (btn) { selectOption(Number(e.key) - 1, btn); btn.focus(); }
    }
    if (q && q.type === 'listen' && e.key === ' ' && !e.target.closest('button')) { e.preventDefault(); speak(q.item.en); }
  });

  // ---------- Boot ----------
  async function boot() {
    const saved = await window.letsgo.load();
    if (saved) {
      state = Object.assign(structuredClone(DEFAULT), saved);
      state.settings = Object.assign({}, DEFAULT.settings, saved.settings || {});
      state.stats = Object.assign({}, DEFAULT.stats, saved.stats || {});
    }
    applyTheme();
    const leave = (fn) => () => { if (!inLesson() || confirm('¿Salir de esta lección? Se perderá tu progreso en ella.')) fn(); };
    $('#homeBtn').addEventListener('click', leave(renderHome));
    $('#practiceBtn').addEventListener('click', leave(startPractice));
    $('#settingsBtn').addEventListener('click', openSettings);
    $('#reviewBtn').addEventListener('click', leave(startReview));
    $('#gymBtn').addEventListener('click', leave(renderGym));
    $('#statsBtn').addEventListener('click', leave(renderStatsPage));
    $('#storiesBtn').addEventListener('click', leave(renderStories));
    $('#wordsBtn').addEventListener('click', leave(renderWords));
    $('#rulesBtn').addEventListener('click', leave(renderRules));
    wireSettings();
    if ('speechSynthesis' in window) { speechSynthesis.onvoiceschanged = loadVoices; loadVoices(); }
    renderHome();
  }

  // Test hooks for the automated smoke test only.
  if (SMOKE) {
    window.__letsgo = { UNITS, RULES, renderRules, speakSeq, stopSpeech, openTestOut, startTestOut, isUnlocked, checkEnglish,
      AUDIO, canSay, applyTheme, wordOfDay, activityCalendar, renderWords, renderFlashcards, confettiForTest: () => confetti(), renderQuestionForTest: () => renderQuestion(), LEVELS, BADGES, STORIES, renderStories, openStory, startStoryQuiz, startReview, renderGym, startGym, renderStatsPage, dueItems, get state() { return state; }, get quiz() { return quiz; }, openLevel, startQuiz, renderHome,
      // Answer the current question correctly (or wrongly), then press Continue.
      answer(correct) {
        const q = quiz.questions[quiz.i];
        if (q.type === 'match') {
          for (const it of q.items) {
            const btns = [...document.querySelectorAll('.match .opt:not(.done)')];
            const l = btns.find((b) => b.textContent === show(it.en)); const r = btns.find((b) => b.textContent === it.es && b !== l);
            l.click(); r.click();
          }
        } else if (q.options) {
          const target = q.answer || q.item;
          const idx = correct ? q.options.indexOf(target) : q.options.findIndex((o) => o !== target);
          document.querySelector(`#qcard .opt[data-idx="${idx}"]`).click(); check();
        } else if (q.type === 'type') {
          $('#answer').value = correct ? show(q.item.en) : 'xyz'; check();
        } else if (q.type === 'build') {
          const words = stripPunct(show(q.item.en)).split(/\s+/);
          const bank = () => [...document.querySelectorAll('#bank .word')];
          if (correct) words.forEach((w) => bank().find((b) => b.textContent === w).click()); else bank()[0].click();
          check();
        }
        return q.type;
      },
      next,
    };
  }
  boot();
})();
