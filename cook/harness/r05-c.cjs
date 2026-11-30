// Round 5, part c: keep the role sentence clear of the headset doodle; move the phone plug doodle off the role line.
const fs = require('fs');
const f = 'assets/css/pages/landing.css';
let s = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { if (!s.includes(a)) throw new Error('missing: ' + a.slice(0, 90)); s = s.replace(a, b); };
rep(`  margin-top: 56px;
  max-width: 700px;`, `  margin-top: 56px;
  max-width: 640px;`);
rep(`  .lp-decor--work .lp-decor__item:nth-child(1) { top: -44px; right: 8px; width: 40px; height: 40px; }
`, `  .lp-decor--work .lp-decor__item:nth-child(1) { top: -44px; right: 8px; width: 40px; height: 40px; }
  .lp-decor--hero .lp-decor__item:nth-child(2) { top: 72px; }
`);
fs.writeFileSync(f, s);
console.log('ok');
