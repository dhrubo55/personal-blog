// Round 3 stylesheet edits, part b: hero box mark, tools columns, process strip,
// tinted contact cards, mobile nav fade, mobile flow rows, light theme tuning, dead rules removed.
const fs = require('fs');
const f = 'assets/css/pages/landing.css';
let s = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { if (!s.includes(a)) throw new Error('missing: ' + a.slice(0, 90)); s = s.replace(a, b); };

// Light theme: darker secondary ink, more grain.
rep(`  --lp-ink-2: #36405a;
  --lp-ink-3: #5f6880;`, `  --lp-ink-2: #2e3750;
  --lp-ink-3: #4f5870;`);
rep(`stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .9 -.42'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='.12'/%3E`,
    `stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .9 -.42'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='.2'/%3E`);
rep(`  --lp-noise: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0`,
    `  --lp-decor-opacity: 0.82;
  --lp-noise: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0`);

// Shared
rep(`.landing .mark:not(.mark--under, .mark--swoosh, .mark--rule, .mark--loop) path { vector-effect: non-scaling-stroke; }`,
    `.landing .mark:not(.mark--under, .mark--swoosh, .mark--rule, .mark--box) path { vector-effect: non-scaling-stroke; }
.lp-defs { position: absolute; width: 0; height: 0; overflow: hidden; }`);

// Hero: the aside loses its arrow, the role line sits closer, the marked phrase gets a drawn box.
rep(`.lp-aside .mark { width: 66px; height: 38px; flex: none; stroke-width: 2.2; }
`, ``);
rep(`.lp-role {
  margin-top: 90px;`, `.lp-role {
  margin-top: 56px;`);
rep(`.lp-hl {
  position: relative;
  color: inherit;
  background: none;
  white-space: nowrap;
}
.lp-hl::before {
  content: "";
  position: absolute;
  z-index: -1;
  inset: 0.2em -0.22em 0.04em -0.16em;
  background: var(--lp-hl);
  border-radius: 0.35em 0.12em 0.4em 0.1em / 0.55em 0.3em 0.5em 0.35em;
  transform: skewX(-10deg) rotate(-1.2deg);
}`, `.lp-hl {
  position: relative;
  padding: 0 0.12em;
  color: inherit;
  background: none;
  white-space: nowrap;
}
.lp-hl__box { position: absolute; left: -0.3em; top: -0.16em; width: calc(100% + 0.6em); height: calc(100% + 0.32em); color: var(--lp-amber); stroke-width: 2.6; pointer-events: none; }`);
rep(`.lp-meta { margin-top: 22px; font-size: 25px; color: var(--lp-ink-3); }
`, ``);

// Margin doodles: thicker strokes on the small ones, colors for the new subjects.
rep(`.lp-decor__item { position: absolute; width: 48px; height: 48px; opacity: 0.6; }
.lp-decor__item .doodle { width: 100%; height: 100%; stroke-width: 2.2; }`,
    `.lp-decor__item { --sw: 2.6; position: absolute; width: 48px; height: 48px; opacity: var(--lp-decor-opacity, 0.6); }
.lp-decor__item .doodle { width: 100%; height: 100%; stroke-width: var(--sw); }`);
rep(`.lp-decor__item--braces { color: var(--lp-blue); }`, `.lp-decor__item--plug { color: var(--lp-coral); }
.lp-decor__item--gear,
.lp-decor__item--procs,
.lp-decor__item--quote { color: var(--lp-blue); }
.lp-decor__item--key { color: var(--lp-amber); }
.lp-decor__item--check,
.lp-decor__item--at { color: var(--lp-mint); }`);
rep(`.lp-decor--hero .lp-decor__item:nth-child(1) { left: 455px; top: 46px; width: 38px; height: 38px; rotate: 12deg; }`,
    `.lp-decor--hero .lp-decor__item:nth-child(1) { --sw: 3.6; left: 455px; top: 46px; width: 38px; height: 38px; rotate: 12deg; }`);
rep(`.lp-decor--hero .lp-decor__item:nth-child(5) { right: 8px; top: -8px; width: 26px; height: 26px; rotate: -14deg; }`,
    `.lp-decor--hero .lp-decor__item:nth-child(5) { --sw: 4.4; right: 8px; top: -8px; width: 26px; height: 26px; rotate: -14deg; }`);
rep(`.lp-decor--about .lp-decor__item:nth-child(2) { right: 40px; bottom: 120px; width: 34px; height: 34px; rotate: 18deg; }`,
    `.lp-decor--about .lp-decor__item:nth-child(2) { --sw: 3.6; right: 40px; bottom: 120px; width: 40px; height: 40px; rotate: 18deg; }`);
rep(`.lp-decor--process .lp-decor__item:nth-child(1) { left: 330px; top: 4px; width: 36px; height: 36px; rotate: -12deg; }
.lp-decor--process .lp-decor__item:nth-child(2) { right: 40px; top: 18px; width: 70px; height: 54px; rotate: 6deg; }`,
    `.lp-decor--process .lp-decor__item:nth-child(1) { left: 330px; top: 0; width: 52px; height: 52px; rotate: -12deg; }
.lp-decor--process .lp-decor__item:nth-child(2) { --sw: 3.6; right: 40px; top: 18px; width: 36px; height: 36px; rotate: 6deg; }`);
rep(`.lp-decor--writing .lp-decor__item:nth-child(1) { right: 210px; top: 2px; width: 34px; height: 34px; rotate: 10deg; }`,
    `.lp-decor--writing .lp-decor__item:nth-child(1) { right: 200px; top: 0; width: 50px; height: 50px; rotate: -6deg; }`);
rep(`.lp-decor--writing .lp-decor__item:nth-child(3) { right: 120px; top: 96px; width: 50px; height: 50px; rotate: 6deg; }`,
    `.lp-decor--writing .lp-decor__item:nth-child(3) { --sw: 3.6; right: 120px; top: 96px; width: 36px; height: 36px; rotate: 6deg; }`);
rep(`.lp-decor--contact .lp-decor__item:nth-child(3) { right: 20px; top: 118px; width: 30px; height: 30px; rotate: -12deg; }`,
    `.lp-decor--contact .lp-decor__item:nth-child(2) .doodle { stroke-width: 3; }
.lp-decor--contact .lp-decor__item:nth-child(3) { --sw: 4; right: 20px; top: 118px; width: 30px; height: 30px; rotate: -12deg; }`);
rep(`.lp-decor--contact .lp-decor__item:nth-child(2) { right: 200px; top: 70px; width: 62px; height: 48px; rotate: 8deg; }`,
    `.lp-decor--contact .lp-decor__item:nth-child(2) { right: 200px; top: 64px; width: 54px; height: 54px; rotate: 8deg; }`);

// Tools: three columns, each group in its own color.
rep(`.lp-tools__title .hand { margin-left: 8px; font-size: 25px; color: var(--lp-coral); }
.lp-tools__row { display: grid; grid-template-columns: 160px minmax(0, 1fr); gap: 16px; align-items: center; margin-bottom: 16px; }
.lp-tools__group { display: flex; align-items: center; gap: 10px; font-size: 23px; color: var(--lp-ink-3); }
.lp-tools__group::before { content: ""; width: 18px; border-top: 2px solid var(--lp-line-strong); border-radius: 2px; transform: rotate(-4deg); }`,
    `.lp-tools__cols { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 28px 44px; }
.lp-tools__col { --chip: var(--lp-coral); }
.lp-tools__col:nth-child(2) { --chip: var(--lp-blue); }
.lp-tools__col:nth-child(3) { --chip: var(--lp-mint); }
.lp-tools__group { display: inline-block; margin-bottom: 12px; font-size: 25px; line-height: 1; color: var(--chip); rotate: -2deg; }`);
rep(`.lp-chip {
  --chip: var(--lp-coral);
  padding`, `.lp-chip {
  padding`);
rep(`.lp-tools__row:nth-of-type(2) .lp-chip { --chip: var(--lp-blue); }
.lp-tools__row:nth-of-type(3) .lp-chip { --chip: var(--lp-mint); }
`, ``);

// How I work: cards, tape and loop become a three-panel strip.
{
  const a = s.indexOf(`.lp-cards { list-style: none;`);
  const b = s.indexOf(`.lp-cta-row {`);
  if (a < 0 || b < 0 || b < a) throw new Error('missing: process block');
  s = s.slice(0, a) + `.lp-strip { position: relative; }
.lp-strip__note { display: inline-block; margin: 0 0 16px 4px; font-size: 27px; color: var(--lp-amber); rotate: -2deg; }
.lp-strip__panels { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1.06fr 1fr 1.08fr; gap: 18px; }
.lp-panel {
  --c: var(--lp-blue);
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  min-height: 330px;
  padding: 70px 24px 24px;
  rotate: -0.6deg;
}
.lp-panel--mint { --c: var(--lp-mint); rotate: 0.5deg; }
.lp-panel--coral { --c: var(--lp-coral); rotate: -0.3deg; }
.lp-panel::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -2;
  border: 2.5px solid var(--lp-ink);
  border-radius: 3px 6px 2px 5px;
  background: color-mix(in srgb, var(--c) 9%, var(--lp-bg));
  filter: url(#lp-rough);
}
.lp-panel::after {
  content: "";
  position: absolute;
  inset: 6px;
  z-index: -1;
  background: radial-gradient(circle, color-mix(in srgb, var(--c) 55%, transparent) 1.3px, transparent 1.9px) 0 0 / 9px 9px;
  -webkit-mask: linear-gradient(140deg, transparent 52%, #000 100%);
  mask: linear-gradient(140deg, transparent 52%, #000 100%);
  opacity: 0.55;
}
.lp-panel__cap {
  position: absolute;
  top: -1px;
  left: -1px;
  max-width: 84%;
  padding: 7px 14px 6px;
  font-family: var(--lp-display);
  font-weight: 400;
  font-size: 25px;
  line-height: 1.1;
  color: var(--lp-ink);
  background: color-mix(in srgb, var(--c) 34%, var(--lp-bg));
  border: 2.5px solid var(--lp-ink);
  border-radius: 2px 5px 3px 2px;
}
.lp-panel__doodle { display: block; align-self: center; margin: 4px 0 22px; color: var(--c); }
.lp-panel__doodle .doodle { width: 76px; height: 76px; stroke-width: 2.6; }
.lp-panel p { margin-top: auto; font-size: 16.5px; line-height: 1.6; color: var(--lp-ink-2); }
` + s.slice(b);
}

// Writing: link subtitles in the body face.
rep(`.lp-place__sub { font-family: var(--lp-note); font-size: 19px; line-height: 1.2; color: var(--lp-ink-3); }`,
    `.lp-place__sub { font-size: 15px; line-height: 1.35; color: var(--lp-ink-3); }`);

// Contact cards: one tint per card, bigger icons.
rep(`.lp-ccard {
  --r: -0.8deg;`, `.lp-ccard {
  --c: var(--lp-coral);
  --r: -0.8deg;`);
rep(`  border: 2px solid var(--lp-line-strong);
  border-radius: 15px 225px 15px 255px / 255px 15px 225px 15px;
  background: color-mix(in srgb, var(--lp-ink) 5%, transparent);
  box-shadow: 2px 3px 0 -1px var(--lp-line);`, `  border: 2px solid color-mix(in srgb, var(--c) 70%, transparent);
  border-radius: 15px 225px 15px 255px / 255px 15px 225px 15px;
  background: color-mix(in srgb, var(--c) 10%, transparent);
  box-shadow: 2px 3px 0 -1px color-mix(in srgb, var(--c) 40%, transparent);`);
rep(`.lp-ccards li:nth-child(2) .lp-ccard { --r: 0.9deg;`, `.lp-ccards li:nth-child(2) .lp-ccard { --c: var(--lp-blue); --r: 0.9deg;`);
rep(`.lp-ccards li:nth-child(3) .lp-ccard { --r: -0.4deg; }`, `.lp-ccards li:nth-child(3) .lp-ccard { --c: var(--lp-mint); --r: -0.4deg; }`);
rep(`.lp-ccard:hover { border-color: var(--lp-coral); rotate: 0deg; translate: 0 -3px; }
.lp-ccard__icon { flex: none; color: var(--lp-coral); }
.lp-ccard__icon .doodle { width: 34px; height: 34px; }`, `.lp-ccard:hover { border-color: var(--c); rotate: 0deg; translate: 0 -3px; }
.lp-ccard__icon { flex: none; color: var(--c); }
.lp-ccard__icon .doodle { width: 40px; height: 40px; }`);

// Motion: the box draws after the name.
rep(`  .lp-hero .lp-aside .draw path { animation-delay: 1.1s; }`, `  .lp-hero .lp-hl__box path { animation-delay: 1.1s; }`);

// Tablet
rep(`  .lp-cards { grid-template-columns: minmax(0, 1fr); gap: 72px; max-width: 460px; margin-inline: auto; }
  .lp-card { min-height: 0; }
  .lp-card--mint { margin-top: 0; }
  .lp-card__arrow { top: auto; right: auto; left: 50%; bottom: -60px; transform: translateX(-50%) rotate(90deg); }
  .lp-loop { display: none; }
`, `  .lp-tools__cols { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .lp-strip__panels { grid-template-columns: minmax(0, 1fr); max-width: 520px; }
  .lp-panel { min-height: 0; }
  .lp-panel__doodle { align-self: flex-end; margin: -38px 4px 14px 0; }
  .lp-panel__doodle .doodle { width: 60px; height: 60px; }
`);

// Phone nav: a fade on the right edge says the menu scrolls.
rep(`  body:has(.landing) #menu { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; gap: 22px; margin-inline: calc(var(--gap) * -1); padding-inline: var(--gap); max-width: 100vw; }`,
    `  body:has(.landing) #menu { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; gap: 22px; margin-inline: calc(var(--gap) * -1); padding-inline: var(--gap) 48px; max-width: 100vw; -webkit-mask: linear-gradient(90deg, #000 calc(100% - 56px), transparent); mask: linear-gradient(90deg, #000 calc(100% - 56px), transparent); }
  .lp-tools__cols { grid-template-columns: minmax(0, 1fr); gap: 22px; }`);

// Phone
rep(`  .lp-aside .mark { width: 48px; height: 30px; transform: rotate(40deg); }
`, ``);
rep(`  .lp-tools__row { grid-template-columns: minmax(0, 1fr); gap: 8px; margin-bottom: 20px; }
`, ``);
rep(`  .lp-flow__step span { max-width: 96px; font-size: 18px; }`, `  .lp-flow__steps { flex-direction: column; align-items: flex-start; gap: 0; }
  .lp-flow__step { flex-direction: row; gap: 14px; }
  .lp-flow__step span { max-width: none; font-size: 21px; }
  .lp-flow__arrow { padding: 2px 0 2px 12px; }
  .lp-flow__arrow .mark { width: 18px; height: 30px; transform: none; }`);

fs.writeFileSync(f, s);
console.log('ok', s.split('\n').length, 'lines');
