// Round 2 stylesheet edits (exact replacements, each must match once).
const fs = require('fs');
const f = 'assets/css/pages/landing.css';
let s = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { if (!s.includes(a)) throw new Error('missing: ' + a.slice(0, 90)); s = s.replace(a, b); };

// Tokens: dark
rep(`  --lp-ink-2: #bdb8ad;`, `  --lp-ink-2: #cdc8bd;`);
rep(`  --lp-ink-3: #8e8a82;`, `  --lp-ink-3: #9a968d;`);
rep(`  --lp-hl: rgba(62, 196, 150, 0.36);`, `  --lp-hl: rgba(62, 196, 150, 0.42);`);
rep(`  --lp-body: "Patrick Hand", "Segoe Print", "Bradley Hand", cursive;`, `  --lp-body: "Kalam", "Segoe Print", "Bradley Hand", cursive;`);
rep(`  --lp-sign: "Mrs Saint Delafield", "Segoe Script", cursive;\n`, ``);
rep(`  --lp-wrap: 1072px;\n}`, `  --lp-wrap: 1072px;
  --lp-grid: radial-gradient(circle at 1px 1px, var(--lp-speck) 1.1px, transparent 1.6px) 0 0 / 28px 28px;
  --lp-scratch: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='460' height='460'%3E%3Cg fill='none' stroke='%23ece7dc' stroke-opacity='.07' stroke-width='1.3' stroke-linecap='round'%3E%3Cpath d='M38 64l42-24M50 76l30-17M318 112l50-28M330 125l28-16M126 304l44-26M404 352l-34 20M214 214l24-14M62 398l38-22M248 40l20-11M160 170l-26 15M392 230l26-15M276 420l34-19'/%3E%3C/g%3E%3C/svg%3E");
}`);
rep(`    radial-gradient(circle at 1px 1px, var(--lp-speck) 1.1px, transparent 1.6px) 0 0 / 28px 28px,
    var(--lp-noise),`, `    var(--lp-grid),
    var(--lp-scratch),
    var(--lp-noise),`);

// Tokens: light, graph paper with navy ink
rep(`  --lp-bg: #f4f5f7;
  --lp-ink: #23262c;
  --lp-ink-2: #474b54;
  --lp-ink-3: #6b6f78;
  --lp-line: rgba(35, 38, 44, 0.22);
  --lp-line-strong: rgba(35, 38, 44, 0.55);
  --lp-coral: #d6452b;
  --lp-mint: #17906b;
  --lp-blue: #2f5fd0;
  --lp-amber: #b07d06;
  --lp-hl: rgba(46, 196, 145, 0.32);
  --lp-speck: rgba(35, 38, 44, 0.09);`, `  --lp-bg: #fbfbf8;
  --lp-ink: #1f2a44;
  --lp-ink-2: #36405a;
  --lp-ink-3: #5f6880;
  --lp-line: rgba(31, 42, 68, 0.22);
  --lp-line-strong: rgba(31, 42, 68, 0.55);
  --lp-coral: #d9382c;
  --lp-mint: #11805e;
  --lp-blue: #2a56c6;
  --lp-amber: #a86f00;
  --lp-hl: rgba(255, 205, 0, 0.55);
  --lp-speck: rgba(42, 86, 198, 0.075);
  --lp-grid: linear-gradient(var(--lp-speck) 1px, transparent 1px) 0 0 / 28px 28px, linear-gradient(90deg, var(--lp-speck) 1px, transparent 1px) 0 0 / 28px 28px;
  --lp-scratch: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='460' height='460'%3E%3Cg fill='none' stroke='%231f2a44' stroke-opacity='.06' stroke-width='1.3' stroke-linecap='round'%3E%3Cpath d='M38 64l42-24M50 76l30-17M318 112l50-28M330 125l28-16M126 304l44-26M404 352l-34 20M214 214l24-14M62 398l38-22M248 40l20-11M160 170l-26 15M392 230l26-15M276 420l34-19'/%3E%3C/g%3E%3C/svg%3E");`);

// Footer
rep(`  font-family: var(--lp-body);
  font-size: 16px;
  color: var(--lp-ink-3);
}`, `  font-family: var(--lp-body);
  font-size: 17px;
  color: var(--lp-ink-3);
  padding-top: 30px;
}`);

// Marks: only uniformly scaled marks keep non-scaling strokes (dash drawing breaks on stretched ones)
rep(`.landing .mark path { vector-effect: non-scaling-stroke; }`, `.landing .mark:not(.mark--under, .mark--swoosh, .mark--rule, .mark--loop) path { vector-effect: non-scaling-stroke; }`);
rep(`.lp-head .mark--under { width: 82%; height: 16px; margin-top: 2px; color: var(--lp-coral); stroke-width: 3; }`, `.lp-head .mark--under { width: 82%; height: 16px; margin-top: 10px; color: var(--lp-coral); stroke-width: 3.2; }`);

// Hero spacing, highlighter, lead
rep(`.lp-role {
  margin-top: 46px;`, `.lp-role {
  margin-top: 74px;`);
rep(`.lp-hl {
  color: inherit;
  padding: 0 0.12em;
  background: linear-gradient(100deg, transparent 0 0.2em, var(--lp-hl) 0.32em calc(100% - 0.28em), transparent calc(100% - 0.12em)) 0 64% / 100% 72% no-repeat;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}`, `.lp-hl {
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
}`);
rep(`  margin: 2px 0 0 250px;`, `  margin: 14px 0 0 250px;`);
rep(`.lp-lead { margin-top: 26px; max-width: 610px; font-size: 22px; line-height: 1.55; color: var(--lp-ink-2); }
.lp-meta { margin-top: 24px; font-size: 25px; color: var(--lp-ink-3); }`, `.lp-lead { margin-top: 22px; max-width: 640px; font-size: 22px; line-height: 1.6; color: var(--lp-ink-2); }
.lp-meta { margin-top: 22px; font-size: 25px; color: var(--lp-ink-3); }

/* Scattered margin doodles */
.lp-decor { position: absolute; inset: 0; pointer-events: none; }
.lp-decor__item { position: absolute; width: 48px; height: 48px; opacity: 0.6; }
.lp-decor__item .doodle { width: 100%; height: 100%; stroke-width: 2.2; }
.lp-decor__item--spark { color: var(--lp-amber); }
.lp-decor__item--braces { color: var(--lp-blue); }
.lp-decor__item--wave { color: var(--lp-mint); }
.lp-decor__item--squiggle { color: var(--lp-coral); }
.lp-decor__item--bubbles { color: var(--lp-blue); opacity: 0.9; }
.lp-decor--hero .lp-decor__item:nth-child(1) { left: 455px; top: 46px; width: 38px; height: 38px; rotate: 12deg; }
.lp-decor--hero .lp-decor__item:nth-child(2) { left: 640px; top: 112px; width: 58px; height: 58px; rotate: 9deg; }
.lp-decor--hero .lp-decor__item:nth-child(3) { right: 300px; bottom: 26px; width: 64px; height: 64px; rotate: -6deg; }
.lp-decor--hero .lp-decor__item:nth-child(4) { left: 470px; bottom: -6px; width: 70px; height: 54px; rotate: -4deg; }
.lp-decor--hero .lp-decor__item:nth-child(5) { right: 8px; top: -8px; width: 26px; height: 26px; rotate: -14deg; }
.lp-decor--about .lp-decor__item:nth-child(1) { left: 400px; top: 4px; width: 52px; height: 52px; rotate: -8deg; }
.lp-decor--about .lp-decor__item:nth-child(2) { right: 40px; bottom: 120px; width: 34px; height: 34px; rotate: 18deg; }
.lp-decor--work .lp-decor__item:nth-child(1) { left: 470px; top: 10px; width: 60px; height: 60px; rotate: 4deg; }
.lp-decor--work .lp-decor__item:nth-child(2) { right: 30px; top: 22px; width: 66px; height: 50px; rotate: -8deg; }
.lp-decor--process .lp-decor__item:nth-child(1) { left: 330px; top: 4px; width: 36px; height: 36px; rotate: -12deg; }
.lp-decor--process .lp-decor__item:nth-child(2) { right: 40px; top: 18px; width: 70px; height: 54px; rotate: 6deg; }
.lp-decor--writing .lp-decor__item:nth-child(1) { right: 210px; top: 2px; width: 34px; height: 34px; rotate: 10deg; }
.lp-decor--writing .lp-decor__item:nth-child(2) { right: 24px; top: 34px; width: 70px; height: 54px; rotate: -10deg; }
.lp-decor--writing .lp-decor__item:nth-child(3) { right: 120px; top: 96px; width: 50px; height: 50px; rotate: 6deg; }
.lp-decor--contact .lp-decor__item:nth-child(1) { right: 60px; top: 0; width: 96px; height: 96px; rotate: -6deg; }
.lp-decor--contact .lp-decor__item:nth-child(2) { right: 200px; top: 70px; width: 62px; height: 48px; rotate: 8deg; }
.lp-decor--contact .lp-decor__item:nth-child(3) { right: 20px; top: 118px; width: 30px; height: 30px; rotate: -12deg; }`);

// About: state machine figure replaces the cup
rep(`.lp-about__cup { justify-self: center; margin-top: 18px; text-align: center; color: var(--lp-amber); rotate: 5deg; }
.lp-about__cup .doodle { width: 86px; height: 86px; margin: 0 auto 4px; }
.lp-about__cup span { font-size: 25px; color: var(--lp-ink-2); }`, `.lp-states { justify-self: center; margin: -6px 0 0; text-align: center; rotate: 2deg; }
.lp-states__svg { display: block; width: 240px; height: auto; overflow: visible; fill: none; stroke-linecap: round; stroke-linejoin: round; }
.lp-states__node { stroke: currentColor; stroke-width: 2.4; }
.lp-states__node--a { color: var(--lp-blue); }
.lp-states__node--b { color: var(--lp-coral); }
.lp-states__node--c { color: var(--lp-mint); }
.lp-states text { fill: var(--lp-ink); stroke: none; font-family: var(--lp-note); font-size: 21px; font-weight: 600; text-anchor: middle; }
.lp-states__edges { stroke: var(--lp-ink-3); stroke-width: 2; }
.lp-states figcaption { margin-top: 8px; font-size: 23px; line-height: 1.15; color: var(--lp-ink-2); }`);
rep(`.lp-prose p { margin-bottom: 20px; font-size: 22px; line-height: 1.6; color: var(--lp-ink); }`, `.lp-prose p { margin-bottom: 20px; font-size: 21px; line-height: 1.65; color: var(--lp-ink); }`);
rep(`  padding: 4px 16px 5px;
  font-size: 20px;`, `  padding: 3px 16px 4px;
  font-size: 19px;`);

// Work timeline
rep(`.lp-job { position: relative; display: grid; grid-template-columns: 250px minmax(0, 1fr); gap: 24px 56px; padding: 44px 0 40px; }`, `.lp-job { position: relative; display: grid; grid-template-columns: 236px minmax(0, 1fr); gap: 24px 52px; padding: 46px 0 44px; }`);
rep(`.lp-job__dates { display: inline-block; margin-top: 10px; font-size: 25px; color: var(--lp-coral); rotate: -3deg; }`, `.lp-job__dates { display: inline-block; margin-top: 10px; font-size: 25px; color: var(--lp-coral); rotate: -3deg; }
.lp-job__note { display: flex; align-items: center; gap: 8px; max-width: 220px; margin-top: 22px; font-size: 22px; line-height: 1.1; color: var(--lp-ink-3); rotate: -2deg; }
.lp-job__note .doodle { flex: none; width: 40px; height: 40px; color: var(--lp-amber); }
.lp-jobs__end { width: 100%; height: 12px; color: var(--lp-line-strong); stroke-width: 1.6; opacity: 0.7; }`);
rep(`.lp-job__intro { margin-bottom: 28px; font-size: 21px; line-height: 1.6; color: var(--lp-ink); }`, `.lp-job__intro { margin-bottom: 40px; font-size: 20px; line-height: 1.65; color: var(--lp-ink); }`);
rep(`.lp-job__items { list-style: none; margin: 0; padding: 0; display: grid; gap: 24px; }`, `.lp-job__items { list-style: none; margin: 0; padding: 0; display: grid; gap: 30px; }
.lp-job__items li { --c: var(--lp-coral); }
.lp-job__items li:has(.lp-job__icon--cloud) { --c: var(--lp-blue); }
.lp-job__items li:has(.lp-job__icon--layers) { --c: var(--lp-amber); }
.lp-job__items li:has(.lp-job__icon--database) { --c: var(--lp-mint); }`);
rep(`.lp-job__items h4 { margin-bottom: 2px; font-family: var(--lp-display); font-weight: 400; font-size: 25px; line-height: 1.2; color: var(--lp-ink); }
.lp-job__items p { font-size: 20px; line-height: 1.55; color: var(--lp-ink-2); }`, `.lp-job__items h4 { display: inline; padding: 0 0.1em; font-family: var(--lp-display); font-weight: 400; font-size: 25px; line-height: 1.3; color: var(--lp-ink); background: linear-gradient(176deg, transparent 0 58%, color-mix(in srgb, var(--c) 30%, transparent) 58% 92%, transparent 92%); }
.lp-job__items p { margin-top: 4px; font-size: 18px; line-height: 1.6; color: var(--lp-ink-2); }`);

// Notes: deeper paper, washi tape, no ruled lines
rep(`  --paper: #edf1f8;
  --tape: var(--lp-blue);`, `  --paper: #b9d1f3;
  --tape: rgba(242, 196, 90, 0.82);`);
rep(`.lp-card--mint { --paper: #eaf5ef; --tape: var(--lp-mint); --r: 1.4deg; margin-top: 18px; }
.lp-card--coral { --paper: #f8ece9; --tape: var(--lp-coral); --r: -1deg; }`, `.lp-card--mint { --paper: #a9dcc5; --tape: rgba(255, 127, 99, 0.72); --r: 1.8deg; margin-top: 18px; }
.lp-card--coral { --paper: #f4c48f; --tape: rgba(141, 180, 255, 0.78); --r: -1.2deg; }`);
rep(`  background: color-mix(in srgb, var(--tape) 62%, transparent);`, `  background: var(--tape);`);
rep(`.lp-card__doodle { display: block; color: #2b2e35; }`, `.lp-card__doodle { display: block; color: #1f2a44; }`);
rep(`  color: #1f2227;
  border-bottom: 1.5px solid rgba(214, 69, 43, 0.5);
}`, `  color: #1b2233;
  border-bottom: 1.5px dashed rgba(27, 34, 51, 0.35);
}`);
rep(`  padding: 4px 26px 0;
  font-size: 20px;
  line-height: 30px;
  color: #34373e;
  background: linear-gradient(to bottom, transparent 0 29px, rgba(47, 95, 208, 0.17) 29px 30px, transparent 30px) 0 4px / 100% 30px;
}`, `  padding: 14px 26px 0;
  font-size: 18px;
  line-height: 1.6;
  color: #243049;
}`);

// Writing: dated rows and index-card places
rep(`.lp-tag {
  display: inline-block;
  margin-bottom: 22px;
  padding: 0 12px;
  font-size: 25px;
  color: var(--lp-ink);
  background: color-mix(in srgb, var(--lp-amber) 30%, transparent);
  border-radius: 3px 9px 4px 8px;
  rotate: -2deg;
}
.lp-tag--blue { background: color-mix(in srgb, var(--lp-blue) 28%, transparent); rotate: 1.5deg; }`, `.lp-tag {
  display: inline-block;
  margin-bottom: 14px;
  font-size: 28px;
  color: var(--lp-amber);
  rotate: -2deg;
}
.lp-tag--blue { color: var(--lp-blue); rotate: 1.5deg; margin-bottom: 22px; }
.lp-posts { list-style: none; margin: 0 0 26px; padding: 0; }
.lp-posts li + li { border-top: 1.5px dashed var(--lp-line); }
.lp-post { display: grid; grid-template-columns: 92px minmax(0, 1fr); column-gap: 18px; padding: 14px 0 12px; text-decoration: none; color: var(--lp-ink); }
.lp-post__date { grid-row: 1 / span 2; padding-top: 3px; font-size: 22px; line-height: 1.1; color: var(--lp-coral); rotate: -3deg; }
.lp-post__title { font-size: 20px; line-height: 1.4; }
.lp-post__sub { font-family: var(--lp-note); font-size: 19px; color: var(--lp-ink-3); }
.lp-post:hover .lp-post__title { text-decoration: underline wavy var(--lp-coral) 1.5px; text-underline-offset: 5px; }
.lp-places { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 18px; }
.lp-place {
  --c: var(--lp-blue);
  --r: -1.4deg;
  display: flex;
  flex-direction: column;
  gap: 4px;
  height: 100%;
  padding: 14px 16px;
  text-decoration: none;
  color: var(--lp-ink);
  border: 2px solid color-mix(in srgb, var(--c) 75%, transparent);
  border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;
  background: color-mix(in srgb, var(--c) 9%, transparent);
  box-shadow: 2px 3px 0 -1px color-mix(in srgb, var(--c) 40%, transparent);
  rotate: var(--r);
  transition: rotate 0.2s ease, translate 0.2s ease;
}
.lp-places li:nth-child(2) .lp-place { --c: var(--lp-mint); --r: 1.3deg; border-radius: 15px 225px 15px 255px / 255px 15px 225px 15px; }
.lp-places li:nth-child(3) .lp-place { --c: var(--lp-coral); --r: 0.8deg; }
.lp-places li:nth-child(4) .lp-place { --c: var(--lp-amber); --r: -1deg; border-radius: 15px 225px 15px 255px / 255px 15px 225px 15px; }
.lp-place:hover { rotate: 0deg; translate: 0 -3px; }
.lp-place__icon { color: var(--c); }
.lp-place__icon .doodle { width: 34px; height: 34px; }
.lp-place__title { font-family: var(--lp-display); font-size: 23px; line-height: 1.15; }
.lp-place__sub { font-family: var(--lp-note); font-size: 19px; line-height: 1.2; color: var(--lp-ink-3); }`);
// drop the old link-row rules
const before = s.length;
s = s.replace(/\.lp-links \{[^\n]*\n\.lp-link \{[\s\S]*?\.lp-link:hover \.lp-link__title \{[^\n]*\n/, '');
if (s.length === before) throw new Error('old link rules not removed');

// Contact
rep(`.lp-contact__plane { position: absolute; top: -10px; right: 40px; width: 300px; height: 120px; color: var(--lp-blue); }
.lp-contact__plane .doodle { position: absolute; top: 0; right: 0; width: 58px; height: 58px; }
.lp-trail { position: absolute; left: 0; bottom: 0; width: 250px; height: 92px; color: var(--lp-ink-3); stroke-width: 2; stroke-dasharray: 0.025 0.03; }
`, ``);
rep(`gap: 22px; max-width: 900px; }`, `gap: 26px; }`);
rep(`  border: 2px solid var(--lp-line-strong);
  border-radius: 15px 225px 15px 255px / 255px 15px 225px 15px;
  rotate: var(--r);`, `  border: 2px solid var(--lp-line-strong);
  border-radius: 15px 225px 15px 255px / 255px 15px 225px 15px;
  background: color-mix(in srgb, var(--lp-ink) 5%, transparent);
  box-shadow: 2px 3px 0 -1px var(--lp-line);
  rotate: var(--r);`);
rep(`.lp-ccard__text span { display: block; font-size: 17px;`, `.lp-ccard__text span { display: block; font-size: 18px;`);
rep(`.lp-sign__name { display: inline-block; margin-top: 2px; font-family: var(--lp-sign); font-size: 82px; line-height: 1; color: var(--lp-blue); rotate: -6deg; }`, `.lp-sign__name { display: inline-block; margin-top: 0; font-family: var(--lp-note); font-weight: 600; font-size: 66px; line-height: 1; color: var(--lp-blue); rotate: -5deg; }`);

fs.writeFileSync(f, s);
console.log('ok', s.split('\n').length, 'lines; leftover .lp-link refs:', (s.match(/\.lp-link\b/g) || []).length);
