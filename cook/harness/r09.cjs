// Round 9. Answers the round 8 critics:
// - light theme reads as a spreadsheet: dot grid instead of lines, more grain, darker amber;
// - highlighter too faint: a taller, stronger band;
// - header, job and footer rules look ruler-straight: more wobble, the job rule drawn twice;
// - heading underline read as the reference's device: the stroke gets a hand loop near its end;
// - phone work doodles sit in one column on the right edge: the sparkle moves beside the dates.
const fs = require('fs');
const edit = (f, pairs) => {
  let s = fs.readFileSync(f, 'utf8');
  for (const [a, b] of pairs) { if (!s.includes(a)) throw new Error(f + ' missing: ' + a.slice(0, 90)); s = s.split(a).join(b); }
  fs.writeFileSync(f, s);
};

edit('layouts/_partials/landing/mark.html', [
  [`<path d="M4 11.6c42-5.2 98-6.6 150-4.2 22 1 40 2.6 54 1.2 3.4-.4 6.6-2 8.4-4.6"/>`,
   `<path d="M4 12.4c40-4.6 92-6 140-4.4 14 .5 22-1.6 20-4.8-2-3-8-1.6-7.6 1.8.6 4.6 12 6.2 26 5.6 12-.5 24-2 31-3.6"/>`],
  [`<path d="M3 8.2c84-3.1 171 1.9 278-.9s206-4.1 318-.3 212 2.9 398-1.5"/>`,
   `<path d="M3 7.6c60-4.6 130 2.8 212-.4s150-5.2 236-1.8 160 4.6 250 1.2 140-3.8 296-.6"/><path d="M548 10.2c90 1.6 180-.6 272-2.8"/>`],
]);

edit('assets/css/pages/landing.css', [
  // Light paper: dots, not lines; more grain; darker amber; stronger marker.
  [`  --lp-amber: #c27400;
  --lp-hl: rgba(217, 56, 44, 0.2);
  --lp-speck: rgba(42, 86, 198, 0.075);
  --lp-grid: linear-gradient(var(--lp-speck) 1px, transparent 1px) 0 0 / 28px 28px, linear-gradient(90deg, var(--lp-speck) 1px, transparent 1px) 0 0 / 28px 28px;`,
   `  --lp-amber: #a35f00;
  --lp-hl: rgba(217, 56, 44, 0.26);
  --lp-speck: rgba(42, 86, 198, 0.2);
  --lp-grid: radial-gradient(circle at 1px 1px, var(--lp-speck) 1.1px, transparent 1.7px) 0 0 / 24px 24px;`],
  [`stroke='%231f2a44' stroke-opacity='.06'`, `stroke='%231f2a44' stroke-opacity='.09'`],
  [`filter='url(%23n)' opacity='.3'/%3E`, `filter='url(%23n)' opacity='.42'/%3E`],
  [`background: linear-gradient(175deg, transparent 0 52%, var(--lp-hl) 52% 90%, transparent 90%);`,
   `background: linear-gradient(175deg, transparent 0 44%, var(--lp-hl) 44% 94%, transparent 94%);`],
  // Header and footer rules: visible wobble.
  [`%3Cpath d='M0 6.2c84-2.6 171 1.6 278-.8s206-3.4 318-.2 212 2.4 404-1.2'`,
   `%3Cpath d='M0 5.4c70-3.6 150 2.8 250-.2s190-4.6 300-1.4 200 4.2 280 1.6 120-3 170-1.8'`],
  [`%3Cpath d='M0 4.2c120 2.6 240-1.6 380 .6s260 2.6 380 .2 160-2.4 240 .4'`,
   `%3Cpath d='M0 4.6c90 3.4 200-1.8 330 .4s240 3.6 360 .6 220-3.2 310-1'`],
]);
console.log('ok');
edit('assets/css/pages/landing.css', [
  [`  .lp-decor--work .lp-decor__item:nth-child(3) { display: block; left: auto; right: 34px; top: 300px; width: 30px; height: 30px; }`,
   `  .lp-decor--work .lp-decor__item:nth-child(3) { display: block; left: 162px; right: auto; top: 236px; width: 30px; height: 30px; }`],
]);
console.log('ok phone');
