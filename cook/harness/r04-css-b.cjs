// Round 4 stylesheet edits, part b: ticket route replaces the panel strip, marker-band link
// underlines replace the wavy ones, typographic emphasis replaces the drawn box, larger faint
// margin doodles, hand wobble on every doodle, writing links as rows, one heading scale.
const fs = require('fs');
const edit = (f, pairs) => {
  let s = fs.readFileSync(f, 'utf8');
  for (const [a, b] of pairs) { if (!s.includes(a)) throw new Error(f + ' missing: ' + a.slice(0, 90)); s = s.replace(a, b); }
  return s;
};
const f = 'assets/css/pages/landing.css';
let s = edit(f, [
  // Light theme: cleaner amber, faint vignette so the sheet has some depth.
  [`  --lp-amber: #a86f00;`, `  --lp-amber: #c27400;`],
  // Hand wobble on every doodle (filter defined once in page.html).
  [`[data-theme="light"] .landing .doodle { stroke-width: calc(var(--sw, 2.4) * 1.25); }`,
   `[data-theme="light"] .landing .doodle { stroke-width: calc(var(--sw, 2.4) * 1.25); }
.landing .doodle { filter: url(#lp-wobble); }`],
  // Links: a marker band under the text instead of a wavy underline.
  [`  text-decoration: underline wavy var(--lp-coral) 1.5px;
  text-underline-offset: 7px;
}`, `  text-decoration: underline 0.34em color-mix(in srgb, var(--lp-coral) 42%, transparent);
  text-underline-offset: -0.14em;
  text-decoration-skip-ink: none;
}`],
  [`.lp-cta:hover { text-decoration-color: var(--lp-mint); }`, `.lp-cta:hover { text-decoration-color: color-mix(in srgb, var(--lp-mint) 55%, transparent); }`],
  [`.lp-role a { text-decoration: underline wavy var(--lp-blue) 1.5px; text-underline-offset: 6px; }`,
   `.lp-role a { text-decoration: underline 0.3em color-mix(in srgb, var(--lp-blue) 40%, transparent); text-underline-offset: -0.12em; text-decoration-skip-ink: none; }`],
  [`.lp-job__intro a { color: var(--lp-blue); text-decoration: underline wavy 1.5px; text-underline-offset: 5px; }`,
   `.lp-job__intro a { text-decoration: underline 0.3em color-mix(in srgb, var(--lp-blue) 40%, transparent); text-underline-offset: -0.12em; text-decoration-skip-ink: none; }`],
  [`.lp-cta { font-size: 23px; text-decoration-thickness: 2px; text-underline-offset: 8px; }`, `.lp-cta { font-size: 23px; }`],
  // Hero: the role phrase is set in the display face, no box.
  [`.lp-hl {
  position: relative;
  padding: 0 0.12em;
  color: inherit;
  background: color-mix(in srgb, var(--lp-amber) 13%, transparent);
  border-radius: 3px;
  white-space: nowrap;
}
.lp-hl__box { position: absolute; left: -0.3em; top: -0.16em; width: calc(100% + 0.6em); height: calc(100% + 0.32em); color: var(--lp-amber); stroke-width: 2.6; pointer-events: none; }`,
   `.lp-hl { font-family: var(--lp-display); font-weight: 400; font-size: 1.16em; line-height: 1; color: var(--lp-amber); white-space: nowrap; }`],
  [`  .lp-hero .lp-hl__box path { animation-delay: 1.1s; }
`, ``],
  // Margin doodles: one large faint doodle per section in the empty areas, and colours.
  [`.lp-decor__item--key { color: var(--lp-amber); }`, `.lp-decor__item--key,
.lp-decor__item--headset { color: var(--lp-amber); }
.lp-decor__item--mail { color: var(--lp-coral); }
.lp-decor__item--big { opacity: calc(var(--lp-decor-opacity, 0.6) * 0.5); }`],
  [`.lp-decor--about .lp-decor__item:nth-child(1) {`, `.lp-decor--hero .lp-decor__item:nth-child(6) { --sw: 2; left: 820px; top: 318px; width: 88px; height: 88px; rotate: -10deg; opacity: 0.32; }
.lp-decor--about .lp-decor__item:nth-child(3) { --sw: 2; right: 96px; top: 470px; width: 78px; height: 78px; rotate: 8deg; opacity: 0.35; }
.lp-decor--writing .lp-decor__item:nth-child(4) { --sw: 3.2; left: 290px; top: 236px; width: 40px; height: 40px; rotate: -6deg; }
.lp-decor--contact .lp-decor__item:nth-child(4) { --sw: 2; left: 10px; bottom: -6px; width: 86px; height: 86px; rotate: -8deg; opacity: 0.35; }
.lp-decor--about .lp-decor__item:nth-child(1) {`],
  [`.lp-decor--process .lp-decor__item:nth-child(1) { left: 330px; top: 0;`, `.lp-decor--process .lp-decor__item:nth-child(1) { left: 560px; top: 6px;`],
  // About: the tools heading leads its group labels.
  [`.lp-tools__title { margin-bottom: 22px; font-size: 22px; color: var(--lp-ink); }`,
   `.lp-tools__title { margin-bottom: 20px; font-family: var(--lp-display); font-size: 32px; line-height: 1.1; color: var(--lp-ink); }`],
  // Work: project titles sit below the company name in size.
  [`font-family: var(--lp-display); font-weight: 400; font-size: 25px; line-height: 1.3; color: var(--lp-ink); background: linear-gradient(176deg`,
   `font-family: var(--lp-display); font-weight: 400; font-size: 23px; line-height: 1.3; color: var(--lp-ink); background: linear-gradient(176deg`],
  // Writing: the four links become wide rows so titles stop wrapping.
  [`.lp-places { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 18px; }`,
   `.lp-places { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }`],
  [`  display: flex;
  flex-direction: column;
  gap: 4px;
  height: 100%;
  padding: 14px 16px;`, `  display: grid;
  grid-template-columns: 40px minmax(0, 1fr);
  column-gap: 14px;
  align-items: center;
  padding: 12px 18px;`],
  [`.lp-place__icon { color: var(--c); }`, `.lp-place__icon { grid-row: span 2; color: var(--c); }`],
  [`.lp-place__sub { font-size: 15px;`, `.lp-place__sub { font-size: 16px;`],
  // Contact: same heading scale as every other section.
  [`.lp-contact__title { font-size: clamp(56px, 7vw, 84px) !important; }
`, ``],
  // Phones: the rows already stack.
  [`  .lp-places { grid-template-columns: minmax(0, 1fr); }
`, ``],
]);

// Process: panel strip out, ticket route in.
{
  const a = s.indexOf(`.lp-strip { position: relative; }`);
  const b = s.indexOf(`.lp-cta-row {`);
  if (a < 0 || b < a) throw new Error('missing: strip block');
  s = s.slice(0, a) + `.lp-route { position: relative; margin-top: 8px; }
.lp-route__line { position: absolute; left: 0; top: 22px; width: 100%; height: 40px; color: var(--lp-ink-3); stroke-width: 2.2; }
.lp-route__stops { position: relative; list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 26px; text-align: center; }
.lp-stop { --c: var(--lp-blue); display: flex; flex-direction: column; align-items: center; }
.lp-stop--mint { --c: var(--lp-mint); }
.lp-stop--amber { --c: var(--lp-amber); }
.lp-stop--coral { --c: var(--lp-coral); }
.lp-stop__node {
  display: grid;
  place-items: center;
  width: 84px;
  height: 84px;
  margin-bottom: 18px;
  color: var(--c);
  background: color-mix(in srgb, var(--c) 12%, var(--lp-bg));
  border: 2.5px solid var(--c);
  border-radius: 52% 46% 55% 45% / 48% 55% 45% 52%;
  box-shadow: 3px 4px 0 -1px color-mix(in srgb, var(--c) 35%, transparent);
  rotate: -4deg;
}
.lp-stop:nth-child(2n) .lp-stop__node { rotate: 5deg; border-radius: 46% 54% 44% 56% / 55% 45% 53% 47%; }
.lp-stop__node .doodle { width: 48px; height: 48px; }
.lp-stop h3 { margin-bottom: 8px; font-family: var(--lp-display); font-weight: 400; font-size: 25px; line-height: 1.1; color: var(--lp-ink); }
.lp-stop p { max-width: 200px; font-size: 15.5px; line-height: 1.55; color: var(--lp-ink-2); }
` + s.slice(b);
}

s = s.split(`  .lp-strip__panels { grid-template-columns: minmax(0, 1fr); max-width: 520px; }
  .lp-panel { min-height: 0; }
  .lp-panel__doodle { align-self: flex-end; margin: -38px 4px 14px 0; }
  .lp-panel__doodle .doodle { width: 60px; height: 60px; }
`).join(`  .lp-route__line { display: none; }
  .lp-route__stops { grid-template-columns: minmax(0, 1fr); gap: 22px; max-width: 560px; text-align: left; }
  .lp-route__stops::before { content: ""; position: absolute; left: 33px; top: 34px; bottom: 34px; border-left: 2.5px dashed var(--lp-line-strong); }
  .lp-stop { display: grid; grid-template-columns: 68px minmax(0, 1fr); column-gap: 18px; align-items: start; }
  .lp-stop__node { position: relative; grid-row: span 2; width: 66px; height: 66px; margin: 0; }
  .lp-stop__node .doodle { width: 38px; height: 38px; }
  .lp-stop h3 { margin: 6px 0 4px; font-size: 24px; }
  .lp-stop p { max-width: none; font-size: 16px; }
`);
if (s.includes('lp-panel') || s.includes('lp-strip')) throw new Error('strip rules left over');
fs.writeFileSync(f, s);

const p = 'layouts/_partials/landing/page.html';
fs.writeFileSync(p, edit(p, [
  [`<feDisplacementMap in="SourceGraphic" scale="3"/></filter></svg>`,
   `<feDisplacementMap in="SourceGraphic" scale="3"/></filter><filter id="lp-wobble" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="1" seed="3"/><feDisplacementMap in="SourceGraphic" scale="2.2"/></filter></svg>`],
]));
console.log('ok');
