'use strict';
// The English texts that get a recorded clip (shared by make-audio.js and validate.js).
module.exports = (w) => {
  const texts = new Set();
  for (const u of w.LETSGO_UNITS) for (const l of u.levels) for (const [e] of l.items) texts.add(e.split('/')[0]);
  for (const st of w.LETSGO_STORIES) for (const [e] of st.lines) texts.add(e);
  for (const r of w.LETSGO_RULES || []) for (const [e] of r.examples) texts.add(e);
  for (const v of w.LETSGO_VERBS.verbs) { texts.add(v.base); for (const f of Object.values(v.forms)) texts.add(f.split('/')[0]); }
  texts.add('Hello! How are you today?');
  return texts;
};
