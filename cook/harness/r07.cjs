// Round 7: detail density, the weakest dimension in every round.
// - ticket cards: stronger tilts, staggered heights, fuller fills, left-aligned captions;
// - hero lead: one marker highlight on the recent work (mint on dark, yellow on light);
// - doodles: a little more hand wobble;
// - phone hero: one more doodle between the lead and the flow.
const fs = require('fs');
const edit = (f, pairs) => {
  let s = fs.readFileSync(f, 'utf8');
  for (const [a, b] of pairs) { if (!s.includes(a)) throw new Error(f + ' missing: ' + a.slice(0, 90)); s = s.replace(a, b); }
  fs.writeFileSync(f, s);
};

edit('layouts/_partials/landing/page.html', [
  [`<p class="lp-lead">{{ $h.lead }}</p>`, `<p class="lp-lead">{{ $h.lead | markdownify }}</p>`],
  [`<feDisplacementMap in="SourceGraphic" scale="2.2"/>`, `<feDisplacementMap in="SourceGraphic" scale="2.8"/>`],
]);

edit('data/landing.yml', [
  [`Lately, a lot of Gemini on Google Cloud."`, `Lately, a lot of *Gemini on Google Cloud*."`],
]);

edit('assets/css/pages/landing.css', [
  [`.lp-lead { margin-top: 26px;`, `.lp-lead em { font-style: normal; color: var(--lp-ink); background: linear-gradient(175deg, transparent 0 52%, var(--lp-hl) 52% 90%, transparent 90%); padding: 0 0.12em; }
.lp-lead { margin-top: 26px;`],
  // Tickets: tilt the whole card, stagger the heights, fuller fills, captions left-aligned.
  [`.lp-stop { --c: var(--lp-blue); --r: -1deg; display: flex;`, `.lp-stop { --c: var(--lp-blue); --r: -1.6deg; rotate: calc(var(--r) * 0.6); display: flex;`],
  [`.lp-stop:nth-child(2n) { --r: 1.2deg; }
.lp-stop:nth-child(3n) { --r: -0.4deg; }`, `.lp-stop:nth-child(2n) { --r: 1.8deg; translate: 0 10px; }
.lp-stop:nth-child(3n) { --r: -0.8deg; translate: 0 -4px; }
.lp-stop:nth-child(5) { translate: 0 6px; }`],
  [`  background: color-mix(in srgb, var(--c) 9%, var(--lp-bg));
  border: 2px solid color-mix(in srgb, var(--c) 62%, transparent);`, `  background: color-mix(in srgb, var(--c) 15%, var(--lp-bg));
  border: 2px solid color-mix(in srgb, var(--c) 70%, transparent);`],
  [`.lp-stop p { max-width: 200px;`, `.lp-stop p { align-self: stretch; text-align: left;`],
]);

// Tablet and phone: the stacked tickets stay straight; phone hero: one more doodle on the left between the lead and the flow figure.
edit('assets/css/pages/landing.css', [
  [`  .lp-decor--hero .lp-decor__item:nth-child(2) { top: 72px; }
`, `  .lp-decor--hero .lp-decor__item:nth-child(2) { top: 72px; }
  .lp-decor--hero .lp-decor__item:nth-child(5) { display: block; left: 46%; right: auto; top: auto; bottom: 250px; width: 30px; height: 30px; }
`],
]);
console.log('ok');
edit('assets/css/pages/landing.css', [
  [`  .lp-stop::before { inset: 0 0 0 33px; }
`, `  .lp-stop::before { inset: 0 0 0 33px; }
  .lp-stop, .lp-stop:nth-child(n) { rotate: none; translate: none; }
`],
]);
console.log('ok tablet');
