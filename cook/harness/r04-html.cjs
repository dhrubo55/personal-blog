// Round 4 template and copy edits.
// The process section was a three-step paraphrase of the style reference's sticky notes; it becomes
// one ticket's route with five stops in Mohibul's own words. The drawn box around the role phrase goes.
const fs = require('fs');
const edit = (f, pairs) => {
  let s = fs.readFileSync(f, 'utf8');
  for (const [a, b] of pairs) { if (!s.includes(a)) throw new Error(f + ' missing: ' + a.slice(0, 90)); s = s.replace(a, b); }
  fs.writeFileSync(f, s);
};

edit('layouts/_partials/landing/page.html', [
  [`<mark class="lp-hl">{{ $h.role_mark }}{{ partial "landing/mark.html" (dict "name" "box" "class" "lp-hl__box draw") }}</mark>`,
   `<strong class="lp-hl">{{ $h.role_mark }}</strong>`],
  [`    <div class="lp-strip reveal">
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
    </div>`, `    <p class="lp-intro reveal">{{ .intro }}</p>
    <div class="lp-route reveal">
      {{ partial "landing/mark.html" (dict "name" "route" "class" "lp-route__line draw") }}
      <ol class="lp-route__stops">
        {{- range .steps }}
        <li class="lp-stop lp-stop--{{ .tint }}">
          <span class="lp-stop__node">{{ partial "landing/doodle.html" .doodle }}</span>
          <h3>{{ .title }}</h3>
          <p>{{ .text }}</p>
        </li>
        {{- end }}
      </ol>
    </div>`],
  [`(dict "at" "hero" "items" (slice "spark" "plug" "wave" "gear" "spark"))`, `(dict "at" "hero" "items" (slice "spark" "plug" "wave" "gear" "spark" "headset"))`],
  [`(dict "at" "about" "items" (slice "key" "procs"))`, `(dict "at" "about" "items" (slice "key" "procs" "wave"))`],
  [`(dict "at" "writing" "items" (slice "pencil" "squiggle" "spark"))`, `(dict "at" "writing" "items" (slice "pencil" "squiggle" "spark" "check"))`],
  [`(dict "at" "contact" "items" (slice "bubbles" "at" "spark"))`, `(dict "at" "contact" "items" (slice "bubbles" "at" "spark" "mail"))`],
]);

edit('layouts/_partials/landing/mark.html', [
  [`  "box"      (dict`, `  "route"    (dict "box" "0 0 1000 40" "fit" "none" "d" \`<path d="M8 23.6c58-9.4 118-10.2 196-2.4 72 7.2 140 6.6 200-1.2 64-8.4 130-7.6 204 .4 70 7.4 136 6.2 196-1.8 58-7.4 116-6.6 180 1.6"/><path d="M970.6 11.2l16.2 9.6-16.8 8.6"/>\`)
  "box"      (dict`],
]);

edit('data/landing.yml', [
  [`process:
  title: "how I work"
  steps:
    - title: "join the team"
      text: "I work inside the client's team: their standups, their chat, their codebase. No hand-offs, no waiting on a ticket queue."
      doodle: "chat"
      tint: "blue"
    - title: "follow the evidence"
      text: "Logs, data and code before opinions. I write down what the evidence shows and what it can't prove."
      doodle: "logs"
      tint: "mint"
    - title: "ship it, watch it"
      text: "Frontend, backend, database: it goes to production, and I watch it there until it's boring."
      doodle: "pulse"
      tint: "coral"
  strip_note: "most tickets, start to finish"
`, `process:
  title: "from ticket to fix"
  intro: "Most of my week is tickets on a live contact centre platform. A typical one goes like this."
  steps:
    - title: "read the report"
      text: "Who is affected, since when, and what they expected to happen."
      doodle: "file"
      tint: "blue"
    - title: "follow the logs"
      text: "Java and Erlang logs first, then the SQL, until the timeline adds up."
      doodle: "logs"
      tint: "mint"
    - title: "reproduce it"
      text: "On a test server, with data shaped like production's."
      doodle: "magnifier"
      tint: "amber"
    - title: "fix the cause"
      text: "Vue, AngularJS, Java, Erlang or SQL: wherever it turns out to start."
      doodle: "layers"
      tint: "coral"
    - title: "write it up"
      text: "A note on the ticket with the evidence, so the next person starts from there."
      doodle: "pencil"
      tint: "blue"
`],
]);
console.log('ok');
