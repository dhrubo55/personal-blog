// Round 4 stylesheet edits: more doodles on phones, heavier strokes on the light theme,
// a tint inside the drawn box, contact section spacing.
const fs = require('fs');
const f = 'assets/css/pages/landing.css';
let s = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { if (!s.includes(a)) throw new Error('missing: ' + a.slice(0, 90)); s = s.replace(a, b); };

// Light theme: full-strength doodles, strokes about 25% heavier so small icons stay at 2px or more.
rep(`  --lp-decor-opacity: 0.82;`, `  --lp-decor-opacity: 1;`);
rep(`.lp-defs { position: absolute; width: 0; height: 0; overflow: hidden; }`,
    `.lp-defs { position: absolute; width: 0; height: 0; overflow: hidden; }
[data-theme="light"] .landing .doodle { stroke-width: calc(var(--sw, 2.4) * 1.25); }`);

// The drawn box gets a faint fill so the phrase reads as marked.
rep(`.lp-hl {
  position: relative;
  padding: 0 0.12em;
  color: inherit;
  background: none;`, `.lp-hl {
  position: relative;
  padding: 0 0.12em;
  color: inherit;
  background: color-mix(in srgb, var(--lp-amber) 13%, transparent);
  border-radius: 3px;`);

// Phones and tablets: keep two or three doodles per section instead of one.
rep(`  .lp-decor--work { display: none; }`, `  .lp-decor--hero .lp-decor__item:nth-child(3) { display: block; right: 18px; bottom: 54px; width: 60px; height: 60px; }
  .lp-decor--hero .lp-decor__item:nth-child(4) { display: block; left: auto; right: 34px; bottom: 196px; width: 42px; height: 42px; }
  .lp-decor--work .lp-decor__item:nth-child(1) { right: 6px; top: -46px; width: 44px; height: 44px; }
  .lp-decor--about .lp-decor__item:nth-child(2) { display: block; right: 14px; bottom: 30px; }
  .lp-decor--process .lp-decor__item:nth-child(2) { display: block; right: 72px; top: -30px; }
  .lp-decor--writing .lp-decor__item:nth-child(3) { display: block; right: 60px; top: -34px; }
  .lp-decor--contact .lp-decor__item:nth-child(2) { display: block; right: 92px; top: -40px; width: 44px; height: 44px; }`);

// Contact: less dead space between the cards and the signature.
rep(`.lp-sign { margin-top: 48px; text-align: right; }`, `.lp-sign { margin-top: 26px; text-align: right; }`);

fs.writeFileSync(f, s);
console.log('ok');
