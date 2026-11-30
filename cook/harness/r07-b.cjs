// Round 7, part b. Answers the round 6 critics:
// - "beyond the blog" rows (icon, title, subtitle, ending in Resume) repeat the reference's link list;
//   they become one ruled index card with a margin line, no icons;
// - the centred arrow link under the tickets repeats the reference's centred call to action; it moves left;
// - phone nav: the clipped "Search" read as a bug to both critics; the menu wraps to two tidy rows;
// - phone work doodles: checklist off the screen edge, squiggle off the role line.
const fs = require('fs');
const f = 'assets/css/pages/landing.css';
let s = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { if (!s.includes(a)) throw new Error('missing: ' + a.slice(0, 90)); s = s.replace(a, b); };

{
  const a = s.indexOf(`.lp-places { list-style: none;`);
  const endMark = `.lp-place__sub { font-size: 16px; line-height: 1.35; color: var(--lp-ink-3); }
`;
  const b = s.indexOf(endMark);
  if (a < 0 || b < a) throw new Error('missing: places block');
  s = s.slice(0, a) + `/* "beyond the blog": one ruled index card, a margin line on the left, one link per two ruled lines. */
.lp-places {
  --rule: 34px;
  --edge: color-mix(in srgb, var(--lp-blue) 60%, transparent);
  --fill: color-mix(in srgb, var(--lp-blue) 7%, var(--lp-bg));
  --drop: 3px 4px 0 -1px color-mix(in srgb, var(--lp-blue) 30%, transparent);
  list-style: none;
  margin: 0;
  padding: 12px 22px 14px 62px;
  border: 2px solid transparent;
  border-radius: 6px 12px 8px 5px;
  rotate: 0.8deg;
}
.lp-places::after {
  content: "";
  position: absolute;
  inset: 12px 6px 14px;
  z-index: -1;
  background:
    linear-gradient(90deg, transparent 0 40px, color-mix(in srgb, var(--lp-coral) 60%, transparent) 40px 42px, transparent 42px),
    repeating-linear-gradient(180deg, transparent 0 calc(var(--rule) - 1.5px), color-mix(in srgb, var(--lp-blue) 30%, transparent) calc(var(--rule) - 1.5px) var(--rule));
  pointer-events: none;
}
.lp-place { display: block; text-decoration: none; color: var(--lp-ink); }
.lp-place__icon { display: none; }
.lp-place__title { display: block; font-family: var(--lp-display); font-size: 23px; line-height: var(--rule); }
.lp-place__sub { display: block; font-family: var(--lp-note); font-size: 21px; line-height: var(--rule); color: var(--lp-ink-3); }
.lp-places li:nth-child(1) .lp-place__title { color: var(--lp-blue); }
.lp-places li:nth-child(2) .lp-place__title { color: var(--lp-mint); }
.lp-places li:nth-child(3) .lp-place__title { color: var(--lp-coral); }
.lp-places li:nth-child(4) .lp-place__title { color: var(--lp-amber); }
.lp-place:hover .lp-place__title { text-decoration: underline wavy 1.5px; text-underline-offset: 5px; }
` + s.slice(b + endMark.length);
}
rep(`:is(.lp-layer, .lp-place, .lp-ccard, .lp-stop) { position: relative; isolation: isolate; }
:is(.lp-layer, .lp-place, .lp-ccard)::before {`, `:is(.lp-layer, .lp-places, .lp-ccard, .lp-stop) { position: relative; isolation: isolate; }
:is(.lp-layer, .lp-places, .lp-ccard)::before {`);
rep(`.lp-cta-row { margin-top: 34px; text-align: center; }`, `.lp-cta-row { margin-top: 34px; }`);
{
  const a = s.indexOf(`  body:has(.landing) #menu { flex-wrap: nowrap;`);
  const b = s.indexOf(`\n`, a);
  if (a < 0) throw new Error('missing: phone menu');
  s = s.slice(0, a) + `  body:has(.landing) #menu { flex-wrap: wrap; gap: 0 20px; }` + s.slice(b);
}
rep(`  .lp-decor--work .lp-decor__item:nth-child(1) { top: -44px; right: 8px; width: 40px; height: 40px; }`,
    `  .lp-decor--work .lp-decor__item:nth-child(1) { top: -40px; right: 20px; width: 40px; height: 40px; }`);
rep(`  .lp-decor--work .lp-decor__item:nth-child(2) { display: block; left: auto; right: 14px; top: 200px;`,
    `  .lp-decor--work .lp-decor__item:nth-child(2) { display: block; left: auto; right: 18px; top: 150px;`);
if (/--r: 1\.3deg|lp-place:hover \{ rotate/.test(s)) throw new Error('old place rules left over');
fs.writeFileSync(f, s);
console.log('ok');
