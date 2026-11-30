// Round 2 stylesheet edits, part c: fixes seen in the first r02 stills.
const fs = require('fs');
const f = 'assets/css/pages/landing.css';
let s = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { if (!s.includes(a)) throw new Error('missing: ' + a.slice(0, 90)); s = s.replace(a, b); };

rep(`.lp-role {
  margin-top: 74px;`, `.lp-role {
  margin-top: 90px;`);
rep(`.lp-decor--work .lp-decor__item:nth-child(1) { left: 470px;`, `.lp-decor--work .lp-decor__item:nth-child(1) { left: 540px;`);
rep(`body:has(.landing) #menu a {
  font-family: var(--lp-body);`, `body:has(.landing) #menu a {
  white-space: nowrap;
  font-family: var(--lp-body);`);
rep(`  .lp-hl { white-space: normal; }
`, ``);
rep(`  .lp-decor--hero .lp-decor__item:nth-child(4) { display: block; left: auto; right: 12px; bottom: 6px; }`, `  .lp-decor--hero .lp-decor__item:nth-child(2) { display: block; left: auto; right: 22px; top: 128px; width: 44px; height: 44px; }
  .lp-decor--work { display: none; }`);
rep(`  .lp-job__items p { grid-column: 1 / -1; }`, `  .lp-job__items h4 { justify-self: start; }
  .lp-job__items p { grid-column: 1 / -1; }`);

fs.writeFileSync(f, s);
console.log('ok');
