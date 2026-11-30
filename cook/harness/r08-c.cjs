// Round 8, part c. Answers the round 7 critics' copy flags:
// - the centred "more about me" link under the tickets mirrored the reference's call to action; the link
//   moves to the end of "the short version" as "the long version";
// - yellow highlighter in the light theme mirrored the reference; it becomes coral;
// - the circled theme toggle mirrored the reference; the circle goes;
// - the two-stroke heading underline mirrored the reference; it becomes one stroke with a flick at the end.
const fs = require('fs');
const edit = (f, pairs) => {
  let s = fs.readFileSync(f, 'utf8');
  for (const [a, b] of pairs) { if (!s.includes(a)) throw new Error(f + ' missing: ' + a.slice(0, 90)); s = s.replace(a, b); }
  fs.writeFileSync(f, s);
};
edit('layouts/_partials/landing/page.html', [
  [`    <p class="lp-cta-row"><a class="lp-cta" href="{{ .url }}">{{ .text }}{{ partial "landing/mark.html" (dict "name" "ne") }}</a></p>
`, ``],
  [`        {{- range .body }}<p>{{ . | markdownify }}</p>{{ end }}
`, `        {{- range .body }}<p>{{ . | markdownify }}</p>{{ end }}
        {{- with .more }}<p class="lp-more"><a class="lp-cta" href="{{ .url }}">{{ .text }}</a></p>{{ end }}
`],
]);
edit('data/landing.yml', [
  [`  cta: { text: "more about me", url: "/about/" }
`, ``],
  [`  states: {`, `  more: { text: "the long version", url: "/about/" }
  states: {`],
]);
edit('layouts/_partials/landing/mark.html', [
  ['"d" `<path d="M4 9.6c38-4.7 92-6.2 140-4.5 24 .8 48 2.4 72 1.5"/><path d="M20 14.6c40-3 96-3.5 148-1.6"/>`',
   '"d" `<path d="M4 11.6c42-5.2 98-6.6 150-4.2 22 1 40 2.6 54 1.2 3.4-.4 6.6-2 8.4-4.6"/>`'],
]);
edit('assets/css/pages/landing.css', [
  [`  --lp-hl: rgba(255, 205, 0, 0.55);`, `  --lp-hl: rgba(217, 56, 44, 0.2);`],
  [`  border: 1.8px solid var(--lp-line-strong);
  border-radius: 52% 46% 55% 45% / 48% 55% 45% 52%;
  padding: 6px;`, `  border: 0;
  padding: 6px;`],
  [`.lp-cta-row { margin-top: 34px; }`, `.landing .lp-more { margin-top: 18px; }`],
  [`color: var(--lp-coral); stroke-width: 3.2; }`, `color: var(--lp-coral); stroke-width: 4; }`],
]);
console.log('ok');
