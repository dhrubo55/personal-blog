// Round 5, part b. Answers the round 4 critics:
// - the hero followed the style reference's hero step by step (greeting line, note beside the name,
//   emphasised role phrase, arrow note); it becomes name, one plain role sentence, lead, flow figure;
// - route stops become tinted ticket cards with a dashed tear line under the title;
// - chips, writing rows and contact cards get a rough drawn border instead of a crisp CSS one;
// - light theme gets more grain and a vignette; every theme gets a faint vignette;
// - section headings get underlines in different colours;
// - phone: the work doodle moves off the heading.
const fs = require('fs');
const edit = (f, pairs) => {
  let s = fs.readFileSync(f, 'utf8');
  for (const [a, b] of pairs) { if (!s.includes(a)) throw new Error(f + ' missing: ' + a.slice(0, 90)); s = s.replace(a, b); }
  fs.writeFileSync(f, s);
};

edit('layouts/_partials/landing/page.html', [
  [`      <p class="lp-hello hand">{{ $h.hello }}</p>
`, ``],
  [`        <p class="lp-aside hand"><span>{{ $h.aside }}</span></p>
`, ``],
  [`      <p class="lp-role">{{ $h.role_before | markdownify }} <strong class="lp-hl">{{ $h.role_mark }}</strong> {{ $h.role_after | markdownify }}</p>
      <p class="lp-role-note hand">{{ partial "landing/mark.html" (dict "name" "up" "class" "draw") }}<span>{{ $h.role_note }}</span></p>
`, `      <p class="lp-role">{{ $h.role | markdownify }}</p>
`],
]);

edit('data/landing.yml', [
  [`  hello: "hi, I'm"
`, ``],
  [`  aside: "full name: Mohibul Hassan Chowdhury"
  role_before: "A full stack software engineer at [Cefalo](https://www.cefalo.com/), working as a"
  role_mark: "forward deployed engineer"
  role_after: "with [Telemagic](https://www.telemagic.no/)."
  role_note: "FDE: I work inside the client's team"
`, `  role: "Full stack software engineer at [Cefalo](https://www.cefalo.com/). I work as a forward deployed engineer inside [Telemagic](https://www.telemagic.no/)'s team, on their contact centre platform."
`],
]);

const roughBox = `/* Drawn edges: the border, fill and drop shadow sit on a pseudo-element run through the rough filter. */
:is(.lp-chip, .lp-place, .lp-ccard, .lp-stop) { position: relative; isolation: isolate; }
:is(.lp-chip, .lp-place, .lp-ccard)::before {
  content: "";
  position: absolute;
  inset: -2px;
  z-index: -1;
  border: 2px solid var(--edge);
  border-radius: inherit;
  background: var(--fill);
  box-shadow: var(--drop);
  filter: url(#lp-rough);
  pointer-events: none;
  transition: border-color 0.2s ease;
}
`;

edit('assets/css/pages/landing.css', [
  // Vignette layer for both themes; light theme gets a heavier one.
  [`  --lp-wrap: 1072px;
`, `  --lp-wrap: 1072px;
  --lp-vignette: radial-gradient(ellipse 120% 95% at 50% 35%, transparent 60%, rgba(0, 0, 0, 0.22));
`],
  [`  background:
    var(--lp-grid),`, `  background:
    var(--lp-vignette) fixed,
    var(--lp-grid),`],
  [`  --lp-decor-opacity: 1;
`, `  --lp-decor-opacity: 1;
  --lp-vignette: radial-gradient(ellipse 120% 95% at 50% 35%, transparent 55%, rgba(31, 42, 68, 0.09));
`],
  [`filter='url(%23n)' opacity='.2'/%3E`, `filter='url(%23n)' opacity='.3'/%3E`],
  // Hero: greeting, side note, emphasis and arrow note removed.
  [`.lp-hello {
  font-size: 32px;
  color: var(--lp-ink-2);
  margin-bottom: 6px;
  rotate: -2.5deg;
  transform-origin: left bottom;
}
`, ``],
  [`.lp-aside {
  display: flex;
  align-items: flex-end;
  gap: 4px;
  margin-bottom: 58px;
  font-size: 25px;
  line-height: 1.1;
  color: var(--lp-coral);
  rotate: -4deg;
}
.lp-aside span { max-width: 190px; }
`, ``],
  [`.lp-hl { font-family: var(--lp-display); font-weight: 400; font-size: 1.16em; line-height: 1; color: var(--lp-amber); white-space: nowrap; }
.lp-role-note {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  margin: 14px 0 0 250px;
  font-size: 24px;
  color: var(--lp-mint);
  rotate: -2deg;
}
.lp-role-note .mark { width: 34px; height: 34px; flex: none; margin-top: -10px; stroke-width: 2.2; }
.lp-lead { margin-top: 22px;`, `.lp-lead { margin-top: 26px;`],
  [`  .lp-hero .lp-role-note .draw path { animation-delay: 1.5s; }
`, ``],
  [`  .lp-role-note { margin-left: 120px; }
`, ``],
  [`  .lp-hello { font-size: 27px; }
`, ``],
  [`  .lp-aside { margin: 30px 0 0; font-size: 20px; }
  .lp-aside span { max-width: none; }
`, ``],
  [`  .lp-role-note { margin: 12px 0 0 28px; font-size: 20px; }
`, `  .lp-decor--work .lp-decor__item:nth-child(1) { top: -44px; right: 8px; width: 40px; height: 40px; }
`],
  // Heading underlines: one colour per section.
  [`.lp-head .mark--under { width: 82%; height: 16px; margin-top: 10px; color: var(--lp-coral); stroke-width: 3.2; }`,
   `.lp-head .mark--under { width: 82%; height: 16px; margin-top: 10px; color: var(--lp-coral); stroke-width: 3.2; }
.lp-about .lp-head .mark--under { color: var(--lp-blue); }
.lp-process .lp-head .mark--under { color: var(--lp-mint); }
.lp-writing .lp-head .mark--under { color: var(--lp-amber); }`],
  // Chips.
  [`  border: 2px solid var(--chip);
  border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;
  background: color-mix(in srgb, var(--chip) 9%, transparent);
  rotate: -1.2deg;
  box-shadow: 1.5px 2px 0 -0.5px color-mix(in srgb, var(--chip) 45%, transparent);`,
   `  --edge: var(--chip);
  --fill: color-mix(in srgb, var(--chip) 11%, var(--lp-bg));
  --drop: 1.5px 2px 0 -0.5px color-mix(in srgb, var(--chip) 45%, transparent);
  border: 2px solid transparent;
  border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;
  rotate: -1.2deg;`],
  // Writing rows.
  [`  border: 2px solid color-mix(in srgb, var(--c) 75%, transparent);
  border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;
  background: color-mix(in srgb, var(--c) 9%, transparent);
  box-shadow: 2px 3px 0 -1px color-mix(in srgb, var(--c) 40%, transparent);`,
   `  --edge: color-mix(in srgb, var(--c) 75%, transparent);
  --fill: color-mix(in srgb, var(--c) 10%, var(--lp-bg));
  --drop: 2px 3px 0 -1px color-mix(in srgb, var(--c) 40%, transparent);
  border: 2px solid transparent;
  border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;`],
  // Contact cards.
  [`  border: 2px solid color-mix(in srgb, var(--c) 70%, transparent);
  border-radius: 15px 225px 15px 255px / 255px 15px 225px 15px;
  background: color-mix(in srgb, var(--c) 10%, transparent);
  box-shadow: 2px 3px 0 -1px color-mix(in srgb, var(--c) 40%, transparent);
  rotate: var(--r);
  transition: rotate 0.2s ease, translate 0.2s ease, border-color 0.2s ease;`,
   `  --edge: color-mix(in srgb, var(--c) 70%, transparent);
  --fill: color-mix(in srgb, var(--c) 11%, var(--lp-bg));
  --drop: 2px 3px 0 -1px color-mix(in srgb, var(--c) 40%, transparent);
  border: 2px solid transparent;
  border-radius: 15px 225px 15px 255px / 255px 15px 225px 15px;
  rotate: var(--r);
  transition: rotate 0.2s ease, translate 0.2s ease;`],
  [`.lp-ccard:hover { border-color: var(--c); rotate: 0deg; translate: 0 -3px; }`,
   `.lp-ccard:hover { rotate: 0deg; translate: 0 -3px; }
.lp-ccard:hover::before { border-color: var(--c); }`],
  [`/* Work timeline */`, roughBox + `
/* Work timeline */`],
  // Route: each stop is a ticket card; the node sits on its top edge.
  [`.lp-route__stops { position: relative; list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 26px; text-align: center; }
.lp-stop { --c: var(--lp-blue); display: flex; flex-direction: column; align-items: center; }`,
   `.lp-route__stops { position: relative; list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 20px; text-align: center; }
.lp-stop { --c: var(--lp-blue); --r: -1deg; display: flex; flex-direction: column; align-items: center; padding: 0 16px 24px; }
.lp-stop:nth-child(2n) { --r: 1.2deg; }
.lp-stop:nth-child(3n) { --r: -0.4deg; }
.lp-stop::before {
  content: "";
  position: absolute;
  inset: 42px 0 0;
  z-index: -1;
  background: color-mix(in srgb, var(--c) 9%, var(--lp-bg));
  border: 2px solid color-mix(in srgb, var(--c) 62%, transparent);
  border-radius: 16px 9px 14px 11px / 11px 15px 9px 16px;
  box-shadow: 3px 4px 0 -1px color-mix(in srgb, var(--c) 32%, transparent);
  filter: url(#lp-rough);
  rotate: var(--r);
}`],
  [`.lp-stop h3 { margin-bottom: 8px;`, `.lp-stop h3 { align-self: stretch; margin-bottom: 12px; padding-bottom: 12px; border-bottom: 2px dashed color-mix(in srgb, var(--c) 50%, transparent);`],
  [`  .lp-stop { display: grid; grid-template-columns: 68px minmax(0, 1fr); column-gap: 18px; align-items: start; }`,
   `  .lp-stop { display: grid; grid-template-columns: 68px minmax(0, 1fr); column-gap: 18px; align-items: start; padding: 12px 18px 16px 0; }
  .lp-stop::before { inset: 0 0 0 33px; }`],
  [`  .lp-stop h3 { margin: 6px 0 4px; font-size: 24px; }`, `  .lp-stop h3 { margin: 6px 0 10px; padding-bottom: 8px; font-size: 24px; }`],
]);

const css = fs.readFileSync('assets/css/pages/landing.css', 'utf8');
for (const gone of ['lp-hello', 'lp-aside', 'lp-role-note', '.lp-hl ']) if (css.includes(gone)) throw new Error('left over: ' + gone);
console.log('ok');
