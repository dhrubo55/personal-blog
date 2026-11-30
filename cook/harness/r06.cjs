// Round 6: ticket punch notches at each card's tear line; captions left-aligned and larger;
// phone doodles spread to the left edge as well as the right.
const fs = require('fs');
const f = 'assets/css/pages/landing.css';
let s = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { if (!s.includes(a)) throw new Error('missing: ' + a.slice(0, 90)); s = s.replace(a, b); };

rep(`.lp-stop h3 { align-self: stretch;`, `.lp-stop h3 { position: relative; align-self: stretch;`);
rep(`.lp-stop p { max-width: 200px; font-size: 16px; line-height: 1.55; color: var(--lp-ink); }`,
    `.lp-stop p { max-width: 200px; font-size: 16.5px; line-height: 1.55; color: var(--lp-ink); }
/* Punch notches where the tear line meets the card edge. */
.lp-stop h3::before,
.lp-stop h3::after {
  content: "";
  position: absolute;
  bottom: -8px;
  width: 14px;
  height: 14px;
  background: var(--lp-bg);
  border: 2px solid color-mix(in srgb, var(--c) 62%, transparent);
  border-radius: 50%;
}
.lp-stop h3::before { left: -24px; }
.lp-stop h3::after { right: -24px; }`);
// Tablet and phone: the card starts at the node centre, so only the right notch is kept.
rep(`  .lp-stop::before { inset: 0 0 0 33px; }`, `  .lp-stop::before { inset: 0 0 0 33px; }
  .lp-stop h3::before { display: none; }
  .lp-stop h3::after { right: -26px; }`);
// Phones: spread doodles to the left edge.
rep(`  .lp-decor--hero .lp-decor__item:nth-child(2) { top: 72px; }
`, `  .lp-decor--hero .lp-decor__item:nth-child(2) { top: 72px; }
  .lp-decor--about .lp-decor__item:nth-child(2) { right: auto; left: 10px; bottom: 18px; }
  .lp-decor--writing .lp-decor__item:nth-child(3) { right: auto; left: 52%; top: -40px; }
  .lp-decor--contact .lp-decor__item:nth-child(2) { right: auto; left: 46%; top: -46px; }
`);
fs.writeFileSync(f, s);
console.log('ok');
