// Round 3 template edits: process section becomes a three-panel strip; a shared rough-edge SVG filter.
const fs = require('fs');
const f = 'layouts/_partials/landing/page.html';
let s = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { if (!s.includes(a)) throw new Error('missing: ' + a.slice(0, 90)); s = s.replace(a, b); };

rep(`    <ol class="lp-cards">
      {{- $last := sub (len .steps) 1 }}
      {{- range $i, $s := .steps }}
      <li class="lp-card lp-card--{{ $s.tape }} reveal">
        <span class="lp-card__tape" aria-hidden="true"></span>
        <span class="lp-card__doodle">{{ partial "landing/doodle.html" $s.doodle }}</span>
        <h3>{{ $s.title }}</h3>
        <p>{{ $s.text }}</p>
        {{- if lt $i $last }}{{ partial "landing/mark.html" (dict "name" "right" "class" "lp-card__arrow draw") }}{{ end }}
      </li>
      {{- end }}
    </ol>
    <div class="lp-loop reveal" aria-hidden="true">
      {{ partial "landing/mark.html" (dict "name" "loop" "class" "draw") }}
      <span class="hand">{{ .loop_note }}</span>
    </div>`, `    <div class="lp-strip reveal">
      <p class="lp-strip__note hand">{{ .strip_note }}</p>
      <ol class="lp-strip__panels">
        {{- range .steps }}
        <li class="lp-panel lp-panel--{{ .tint }}">
          <h3 class="lp-panel__cap">{{ .title }}</h3>
          <span class="lp-panel__doodle">{{ partial "landing/doodle.html" .doodle }}</span>
          <p>{{ .text }}</p>
        </li>
        {{- end }}
      </ol>
    </div>`);

// One rough-edge filter for hand-drawn frames, defined once at the top of the page.
rep(`<div class="landing">
`, `<div class="landing">
<svg class="lp-defs" width="0" height="0" aria-hidden="true" focusable="false"><filter id="lp-rough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="3.5"/></filter></svg>
`);
fs.writeFileSync(f, s);

const d = 'data/landing.yml';
let y = fs.readFileSync(d, 'utf8');
const n = (y.match(/      tape: "/g) || []).length;
if (n !== 3) throw new Error('expected 3 tape keys, found ' + n);
y = y.replace(/      tape: "/g, '      tint: "');
fs.writeFileSync(d, y);
console.log('ok');
