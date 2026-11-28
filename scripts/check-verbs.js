'use strict';
// Sanity-checks the Verb Gym tables and spot-checks known forms.
const fs = require('fs'); const path = require('path'); const vm = require('vm');
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'verbs.js'), 'utf8'), ctx);
const { verbs, FORMS } = ctx.window.LETSGO_VERBS;
let bad = 0;
const seen = new Set();
for (const v of verbs) {
  if (seen.has(v.base)) { bad++; console.log('duplicate verb', v.base); } seen.add(v.base);
  for (const k of Object.keys(FORMS)) if (!v.forms[k] || /\s/.test(v.forms[k])) { bad++; console.log('bad', v.base, k, v.forms[k]); }
}
const spot = {
  'go.s3': 'goes', 'watch.s3': 'watches', 'study.s3': 'studies', 'have.s3': 'has', 'play.s3': 'plays', 'be.s3': 'is', 'do.s3': 'does',
  'work.past': 'worked', 'live.past': 'lived', 'study.past': 'studied', 'stop.past': 'stopped', 'play.past': 'played', 'try.past': 'tried', 'go.past': 'went',
  'go.pp': 'gone', 'eat.pp': 'eaten', 'get.pp': 'gotten', 'plan.pp': 'planned',
  'make.ing': 'making', 'run.ing': 'running', 'lie.ing': 'lying', 'see.ing': 'seeing', 'be.ing': 'being', 'stop.ing': 'stopping', 'study.ing': 'studying', 'travel.ing': 'traveling',
};
for (const [k, want] of Object.entries(spot)) {
  const [b, f] = k.split('.'); const v = verbs.find((x) => x.base === b);
  const got = v && v.forms[f];
  if (got !== want) { bad++; console.log(`✗ ${k}: ${got} (want ${want})`); }
}
console.log(`${verbs.length} verbs checked`); if (bad) process.exit(1); else console.log('verbs OK');
