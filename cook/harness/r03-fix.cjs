// Round 3 fixes from the first r03 stills.
const fs = require('fs');
const edit = (f, pairs) => {
  let s = fs.readFileSync(f, 'utf8');
  for (const [a, b] of pairs) { if (!s.includes(a)) throw new Error(f + ' missing: ' + a.slice(0, 90)); s = s.replace(a, b); }
  fs.writeFileSync(f, s);
};
edit('assets/css/pages/landing.css', [
  [`.lp-decor--hero .lp-decor__item:nth-child(4) { left: 470px; bottom: -6px; width: 70px; height: 54px; rotate: -4deg; }`,
   `.lp-decor--hero .lp-decor__item:nth-child(4) { left: 650px; bottom: -64px; width: 46px; height: 46px; rotate: -4deg; }`],
  [`.lp-decor--about .lp-decor__item:nth-child(1) { left: 400px; top: 4px;`, `.lp-decor--about .lp-decor__item:nth-child(1) { left: 620px; top: 30px;`],
  [`.lp-decor__item--quote { color: var(--lp-blue); }`, `.lp-decor__item--pencil { color: var(--lp-blue); }`],
  [`  min-height: 330px;
  padding: 70px 24px 24px;`, `  min-height: 290px;
  padding: 70px 24px 24px;`],
]);
edit('layouts/_partials/landing/page.html', [
  [`(slice "quote" "squiggle" "spark")`, `(slice "pencil" "squiggle" "spark")`],
  [`<feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="3.5"/>`,
   `<feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="3"/>`],
]);
console.log('ok');
