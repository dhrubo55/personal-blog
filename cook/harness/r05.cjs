// Round 5: doodles in the page gutters on wide screens, stronger faint doodles on the light theme,
// larger route captions with fuller node fills.
const fs = require('fs');
const edit = (f, pairs) => {
  let s = fs.readFileSync(f, 'utf8');
  for (const [a, b] of pairs) { if (!s.includes(a)) throw new Error(f + ' missing: ' + a.slice(0, 90)); s = s.replace(a, b); }
  fs.writeFileSync(f, s);
};

edit('layouts/_partials/landing/page.html', [
  [`(slice "spark" "plug" "wave" "gear" "spark" "headset")`, `(slice "spark" "plug" "wave" "gear" "spark" "headset" "squiggle" "procs")`],
  [`(slice "key" "procs" "wave")`, `(slice "key" "procs" "wave" "spark" "plug")`],
  [`(slice "check" "squiggle")`, `(slice "check" "squiggle" "spark" "wave" "key" "squiggle")`],
  [`(slice "gear" "spark")`, `(slice "gear" "spark" "squiggle" "procs")`],
  [`(slice "pencil" "squiggle" "spark" "check")`, `(slice "pencil" "squiggle" "spark" "check" "gear" "spark")`],
  [`(slice "bubbles" "at" "spark" "phone")`, `(slice "bubbles" "at" "spark" "phone" "squiggle" "plug")`],
]);

// [section, nth, css] for gutter doodles: left or right of the 1072px column.
const gutter = [
  ['hero', 7, 'left: -88px; top: 400px; width: 54px; height: 42px; rotate: 8deg;'],
  ['hero', 8, 'right: -86px; top: 430px; width: 44px; height: 44px; rotate: -10deg;'],
  ['about', 4, '--sw: 4; left: -80px; top: 120px; width: 30px; height: 30px; rotate: 14deg;'],
  ['about', 5, 'right: -88px; top: 300px; width: 46px; height: 46px; rotate: 12deg;'],
  ['work', 3, '--sw: 4; right: -80px; top: 380px; width: 30px; height: 30px; rotate: -8deg;'],
  ['work', 4, 'left: -94px; top: 640px; width: 58px; height: 58px; rotate: 6deg;'],
  ['work', 5, 'right: -88px; top: 1060px; width: 46px; height: 46px; rotate: -16deg;'],
  ['work', 6, 'left: -92px; top: 1420px; width: 56px; height: 44px; rotate: -6deg;'],
  ['process', 3, 'left: -92px; top: 250px; width: 56px; height: 44px; rotate: 10deg;'],
  ['process', 4, 'right: -88px; top: 300px; width: 46px; height: 46px; rotate: -8deg;'],
  ['writing', 5, 'left: -90px; top: 470px; width: 46px; height: 46px; rotate: 12deg;'],
  ['writing', 6, '--sw: 4; right: -80px; top: 520px; width: 30px; height: 30px; rotate: -12deg;'],
  ['contact', 5, 'left: -92px; top: 60px; width: 56px; height: 44px; rotate: -8deg;'],
  ['contact', 6, 'right: -88px; top: 330px; width: 46px; height: 46px; rotate: 10deg;'],
];
const sel = (a, n) => `.lp-decor--${a} .lp-decor__item:nth-child(${n})`;
const place = gutter.map(([a, n, css]) => `${sel(a, n)} { ${css} }`).join('\n');
const hide = gutter.map(([a, n]) => `  ${sel(a, n)}`).join(',\n');

edit('assets/css/pages/landing.css', [
  [`.lp-decor--about .lp-decor__item:nth-child(1) {`, `/* Gutter doodles, only where the page has margins wide enough to hold them. */
${place}
@media (max-width: 1239px) {
${hide} { display: none; }
}
.lp-decor--about .lp-decor__item:nth-child(1) {`],
  // Light theme: the large faint doodles were too pale on white.
  [`[data-theme="light"] .landing .doodle { stroke-width: calc(var(--sw, 2.4) * 1.25); }`,
   `[data-theme="light"] .landing .doodle { stroke-width: calc(var(--sw, 2.4) * 1.25); }
[data-theme="light"] :is(.lp-decor--hero .lp-decor__item:nth-child(6), .lp-decor--about .lp-decor__item:nth-child(3), .lp-decor--contact .lp-decor__item:nth-child(4)) { opacity: 0.55; }`],
  // Route: fuller node fills, larger captions in the main ink.
  [`  background: color-mix(in srgb, var(--c) 12%, var(--lp-bg));
  border: 2.5px solid var(--c);`, `  background: color-mix(in srgb, var(--c) 20%, var(--lp-bg));
  border: 2.5px solid var(--c);`],
  [`.lp-stop p { max-width: 200px; font-size: 15.5px; line-height: 1.55; color: var(--lp-ink-2); }`,
   `.lp-stop p { max-width: 200px; font-size: 16px; line-height: 1.55; color: var(--lp-ink); }`],
]);
console.log('ok');
