// Round 10. Both critics, rounds 7 to 9: doodles read small, thin and faint.
// - dark theme doodles 0.6 to 0.8 opacity;
// - default doodle 48px to 56px, stroke 2.6 to 2.9;
// - the three main hero doodles (plug, headset, waveform) a size up.
const fs = require('fs');
const edit = (f, pairs) => {
  let s = fs.readFileSync(f, 'utf8');
  for (const [a, b] of pairs) { if (!s.includes(a)) throw new Error(f + ' missing: ' + a.slice(0, 90)); s = s.split(a).join(b); }
  fs.writeFileSync(f, s);
};
edit('assets/css/pages/landing.css', [
  [`.lp-decor__item { --sw: 2.6; position: absolute; width: 48px; height: 48px; opacity: var(--lp-decor-opacity, 0.6); }`,
   `.lp-decor__item { --sw: 2.9; position: absolute; width: 56px; height: 56px; opacity: var(--lp-decor-opacity, 0.8); }`],
  [`.lp-decor--hero .lp-decor__item:nth-child(2) { left: 640px; top: 112px; width: 58px; height: 58px; rotate: 9deg; }`,
   `.lp-decor--hero .lp-decor__item:nth-child(2) { left: 634px; top: 104px; width: 68px; height: 68px; rotate: 9deg; }`],
  [`.lp-decor--hero .lp-decor__item:nth-child(3) { right: 300px; bottom: 26px; width: 64px; height: 64px; rotate: -6deg; }`,
   `.lp-decor--hero .lp-decor__item:nth-child(3) { right: 296px; bottom: 20px; width: 76px; height: 76px; rotate: -6deg; }`],
  [`.lp-decor--hero .lp-decor__item:nth-child(4) { left: 650px; bottom: -64px; width: 46px; height: 46px; rotate: -4deg; }`,
   `.lp-decor--hero .lp-decor__item:nth-child(4) { left: 646px; bottom: -70px; width: 58px; height: 58px; rotate: -4deg; }`],
]);
console.log('ok');
