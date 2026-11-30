// Round 6, part b. Answers the round 5 critics:
// - tool chips under coloured column labels repeat the style reference's device; they become a
//   three-layer stack (front end over back end over cloud and AI), which is also how the work is split;
// - the blue band under the hero links matched the reference's blue underline; it becomes mint;
// - route card titles at 23px so every tear line sits at the same height;
// - phone work section gets two more doodles beside the company column.
const fs = require('fs');
const edit = (f, pairs) => {
  let s = fs.readFileSync(f, 'utf8');
  for (const [a, b] of pairs) { if (!s.includes(a)) throw new Error(f + ' missing: ' + a.slice(0, 90)); s = s.replace(a, b); }
  fs.writeFileSync(f, s);
  return s;
};

edit('layouts/_partials/landing/page.html', [
  [`      <div class="lp-tools__cols">
        {{- range .tools }}
        <div class="lp-tools__col">
          <p class="lp-tools__group hand">{{ .group }}</p>
          <ul class="lp-chips">
            {{- range .items }}<li class="lp-chip">{{ . }}</li>{{ end }}
          </ul>
        </div>
        {{- end }}
      </div>`, `      <ol class="lp-stack">
        {{- range .tools }}
        <li class="lp-layer">
          <span class="lp-layer__label hand">{{ .group }}</span>
          <ul class="lp-layer__items">{{ range .items }}<li>{{ . }}</li>{{ end }}</ul>
        </li>
        {{- end }}
      </ol>`],
]);

edit('data/landing.yml', [
  [`  tools_title: "what I work in"
  tools:
    - group: "languages"
      items: ["Java", "JavaScript", "TypeScript", "Erlang"]
    - group: "frameworks"
      items: ["Jersey", "Spring Security", "Vue 3", "AngularJS"]
    - group: "cloud & AI"`, `  tools_title: "the stack, top to bottom"
  tools:
    - group: "front end"
      items: ["Vue 3", "AngularJS", "TypeScript", "JavaScript"]
    - group: "back end"
      items: ["Java", "Jersey", "Spring Security", "Erlang"]
    - group: "cloud & AI"`],
]);

const f = 'assets/css/pages/landing.css';
let s = fs.readFileSync(f, 'utf8');
// Remove the chip and column rules (from the columns rule to the chip hover rule).
{
  const a = s.indexOf(`.lp-tools__cols { display: grid;`);
  const endMark = `.lp-chip:hover { rotate: 0deg; translate: 0 -2px; }
`;
  const b = s.indexOf(endMark);
  if (a < 0 || b < a) throw new Error('missing: chip block');
  s = s.slice(0, a) + `.lp-stack { list-style: none; margin: 0; padding: 0; max-width: 800px; }
.lp-layer {
  --c: var(--lp-blue);
  --edge: color-mix(in srgb, var(--c) 70%, transparent);
  --fill: color-mix(in srgb, var(--c) 12%, var(--lp-bg));
  --drop: 3px 4px 0 -1px color-mix(in srgb, var(--c) 35%, transparent);
  z-index: 3;
  display: grid;
  grid-template-columns: 136px minmax(0, 1fr);
  align-items: center;
  column-gap: 18px;
  padding: 15px 22px;
  border: 2px solid transparent;
  border-radius: 14px 18px 12px 16px / 16px 12px 18px 14px;
  rotate: -0.7deg;
}
.lp-layer + .lp-layer { margin-top: -3px; }
.lp-layer:nth-child(2) { --c: var(--lp-coral); z-index: 2; margin-left: 30px; rotate: 0.5deg; }
.lp-layer:nth-child(3) { --c: var(--lp-mint); z-index: 1; margin-left: 60px; rotate: -0.3deg; }
.lp-layer__label { font-size: 26px; line-height: 1; color: var(--c); }
.lp-layer__items { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; row-gap: 2px; font-size: 18px; line-height: 1.5; color: var(--lp-ink); }
.lp-layer__items li + li::before { content: ""; display: inline-block; width: 6px; height: 6px; margin: 0 12px 3px; border-radius: 50%; background: var(--c); vertical-align: middle; }
` + s.slice(b + endMark.length);
}
const rep = (a, b) => { if (!s.includes(a)) throw new Error('missing: ' + a.slice(0, 90)); s = s.replace(a, b); };
rep(`:is(.lp-chip, .lp-place, .lp-ccard, .lp-stop) { position: relative; isolation: isolate; }
:is(.lp-chip, .lp-place, .lp-ccard)::before {`, `:is(.lp-layer, .lp-place, .lp-ccard, .lp-stop) { position: relative; isolation: isolate; }
:is(.lp-layer, .lp-place, .lp-ccard)::before {`);
rep(`  .lp-tools__cols { grid-template-columns: repeat(2, minmax(0, 1fr)); }
`, ``);
rep(`  .lp-tools__cols { grid-template-columns: minmax(0, 1fr); gap: 22px; }
`, `  .lp-layer { grid-template-columns: minmax(0, 1fr); row-gap: 6px; padding: 14px 18px; }
  .lp-layer:nth-child(2) { margin-left: 12px; }
  .lp-layer:nth-child(3) { margin-left: 24px; }
`);
rep(`.lp-role a { text-decoration: underline 0.3em color-mix(in srgb, var(--lp-blue) 40%, transparent);`,
    `.lp-role a { text-decoration: underline 0.3em color-mix(in srgb, var(--lp-mint) 40%, transparent);`);
rep(`.lp-role a:hover { color: var(--lp-blue); }`, `.lp-role a:hover { color: var(--lp-mint); }`);
rep(`font-family: var(--lp-display); font-weight: 400; font-size: 25px; line-height: 1.1; color: var(--lp-ink); }
.lp-stop p`, `font-family: var(--lp-display); font-weight: 400; font-size: 23px; line-height: 1.1; color: var(--lp-ink); }
.lp-stop p`);
rep(`  .lp-decor--hero .lp-decor__item:nth-child(2) { top: 72px; }
`, `  .lp-decor--hero .lp-decor__item:nth-child(2) { top: 72px; }
  .lp-decor--work .lp-decor__item:nth-child(2) { display: block; left: auto; right: 14px; top: 200px; width: 52px; height: 40px; rotate: -8deg; }
  .lp-decor--work .lp-decor__item:nth-child(3) { display: block; left: auto; right: 34px; top: 300px; width: 30px; height: 30px; }
`);
if (/lp-chip|lp-tools__col|lp-tools__group/.test(s)) throw new Error('chip rules left over');
fs.writeFileSync(f, s);
console.log('ok');
