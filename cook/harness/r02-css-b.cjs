// Round 2 stylesheet edits, part b: motion and small screens.
const fs = require('fs');
const f = 'assets/css/pages/landing.css';
let s = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { if (!s.includes(a)) throw new Error('missing: ' + a.slice(0, 90)); s = s.replace(a, b); };

rep(`@keyframes lp-rise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }`,
`@keyframes lp-rise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@keyframes lp-bob { from { translate: 0 0; } to { translate: 0 -7px; } }`);

rep(`  .lp-flow { animation-delay: 0.7s; }
`, `  .lp-flow { animation-delay: 0.7s; }
  .lp-hero .lp-decor path { stroke-dasharray: 1; stroke-dashoffset: 1; animation: lp-draw 0.9s ease-out 1.2s forwards; }
  .lp-hero .lp-decor__item:nth-child(2) path { animation-delay: 1.45s; }
  .lp-hero .lp-decor__item:nth-child(3) path { animation-delay: 1.7s; }
  .lp-hero .lp-decor__item:nth-child(4) path { animation-delay: 1.95s; }
  .lp-hero .lp-decor__item:nth-child(5) path { animation-delay: 2.2s; }
  .lp-decor__item { animation: lp-bob 5.5s ease-in-out infinite alternate; }
  .lp-decor__item:nth-child(2n) { animation-duration: 7s; animation-delay: -2.5s; }
  .lp-decor__item:nth-child(3n) { animation-duration: 6.2s; animation-delay: -1.2s; }
`);

rep(`    .lp-section .draw path { stroke-dasharray: 1; stroke-dashoffset: 1; animation: lp-draw linear both; animation-timeline: view(); animation-range: entry 0% entry 100%; }`,
`    .lp-section .draw path,
    .lp-section .lp-decor path,
    .lp-states :is(ellipse, path) { stroke-dasharray: 1; stroke-dashoffset: 1; animation: lp-draw linear both; animation-timeline: view(); animation-range: entry 0% entry 100%; }`);

// Tablet and phone
rep(`  .lp-about__cup { display: none; }`, `  .lp-states { justify-self: start; margin: 4px 0 0 8px; }
  .lp-decor__item:not(:first-child) { display: none; }
  .lp-decor--hero .lp-decor__item:nth-child(1) { left: auto; right: 30px; top: 18px; }
  .lp-decor--hero .lp-decor__item:nth-child(4) { display: block; left: auto; right: 12px; bottom: 6px; }
  .lp-decor--about .lp-decor__item:nth-child(1),
  .lp-decor--work .lp-decor__item:nth-child(1),
  .lp-decor--process .lp-decor__item:nth-child(1) { left: auto; right: 12px; top: 4px; }
  .lp-decor--writing .lp-decor__item:nth-child(1) { right: 16px; top: 8px; }
  .lp-decor--contact .lp-decor__item:nth-child(1) { right: 4px; top: -6px; width: 70px; height: 70px; }`);
rep(`  .lp-contact__plane { right: 8px; width: 180px; height: 80px; }
  .lp-trail { width: 150px; height: 60px; }
`, ``);
rep(`@media (max-width: 520px) {
  body:has(.landing) .logo a { font-size: 26px; }
  body:has(.landing) #menu a { font-size: 18px; }`, `@media (max-width: 700px) {
  body:has(.landing) #menu { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; gap: 22px; margin-inline: calc(var(--gap) * -1); padding-inline: var(--gap); max-width: 100vw; }
  body:has(.landing) #menu::-webkit-scrollbar { display: none; }
  body:has(.landing) .header-nav { min-height: 0; padding-bottom: 6px; }
  body:has(.landing) .top-link { display: none; }
}

@media (max-width: 520px) {
  body:has(.landing) .logo a { font-size: 26px; }
  body:has(.landing) #menu a { font-size: 18px; }`);
rep(`  .lp-aside { margin: 18px 0 0; font-size: 22px; }`, `  .lp-aside { margin: 30px 0 0; font-size: 20px; }
  .lp-aside span { max-width: none; }`);
rep(`  .lp-role { margin-top: 30px; font-size: 23px; }
  .lp-role-note { margin-left: 36px; font-size: 21px; }`, `  .lp-role { margin-top: 28px; font-size: 23px; }
  .lp-hl { white-space: normal; }
  .lp-role-note { margin: 12px 0 0 28px; font-size: 20px; }
  .lp-lead { margin-top: 26px; }`);
rep(`  .lp-job__items li { grid-template-columns: 34px minmax(0, 1fr); gap: 12px; }
  .lp-job__icon .doodle { width: 32px; height: 32px; }`, `  .lp-job__items li { grid-template-columns: 34px minmax(0, 1fr); column-gap: 10px; align-items: center; }
  .lp-job__items li > div { display: contents; }
  .lp-job__items p { grid-column: 1 / -1; }
  .lp-job__icon .doodle { width: 32px; height: 32px; }
  .lp-job__intro { margin-bottom: 32px; }`);
rep(`  .lp-link__title { font-size: 20px; }
  .lp-contact__plane { top: 10px; width: 120px; height: 60px; }
  .lp-contact__plane .doodle { width: 40px; height: 40px; }
  .lp-trail { width: 100px; height: 44px; }
`, `  .lp-places { grid-template-columns: minmax(0, 1fr); }
  .lp-post { grid-template-columns: 78px minmax(0, 1fr); column-gap: 12px; }
  .lp-post__date { font-size: 20px; }
  .lp-flow__step span { max-width: 96px; font-size: 18px; }
`);
rep(`  .lp-sign__name { font-size: 64px; }`, `  .lp-sign__name { font-size: 56px; }`);

fs.writeFileSync(f, s);
console.log('ok', s.split('\n').length, 'lines');
