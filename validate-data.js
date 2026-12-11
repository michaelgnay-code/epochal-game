#!/usr/bin/env node
/* Checks js/data.js against the puzzle rules. Run: node scripts/validate-data.js */
const fs = require("fs"), path = require("path"), vm = require("vm");
const src = fs.readFileSync(path.join(__dirname, "..", "js", "data.js"), "utf8");
const ctx = vm.createContext({});
vm.runInContext(src + "\nthis.E=E;this.PUZZLES=PUZZLES;", ctx);
const { E, PUZZLES } = ctx;
const errs = [], yearsBetween = (a, b) => Math.abs(new Date(a) - new Date(b)) / (365.25 * 864e5);
const isoOk = s => /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(new Date(s));

Object.entries(E).forEach(([k, e]) => {
  if (!e.t || !e.tag || !e.s) errs.push(`event ${k}: needs t, tag, s`);
  if (!isoOk(e.d)) errs.push(`event ${k}: bad date "${e.d}"`);
});
PUZZLES.forEach((p, i) => {
  const n = `puzzle #${i + 1} (${p.anchor.name})`, a = p.anchor.date;
  if (!isoOk(a)) errs.push(`${n}: bad anchor date`);
  if (p.events.length !== 7) errs.push(`${n}: needs exactly 7 events, has ${p.events.length}`);
  if (p.events.some(e => !e)) { errs.push(`${n}: an event key is missing from E`); return; }
  const before = p.events.filter(e => e.d < a).length, after = p.events.filter(e => e.d > a).length;
  if (before + after !== 7) errs.push(`${n}: an event shares the anchor's exact date`);
  if (before < 2 || after < 2) errs.push(`${n}: needs at least 2 events on each side (has ${before} before / ${after} after)`);
  const ds = p.events.map(e => e.d);
  if (new Set(ds).size !== ds.length) errs.push(`${n}: two events share a date, so their order is ambiguous`);
  p.events.forEach(e => { if (yearsBetween(e.d, a) > 10) errs.push(`${n}: "${e.t}" is more than 10 years from the anchor`); });
  console.log(`ok  #${i + 1} ${p.anchor.name.padEnd(40)} ${before} before / ${after} after`);
});
if (errs.length) { console.error("\n" + errs.join("\n")); process.exit(1); }
console.log(`\n${PUZZLES.length} puzzles valid.`);
