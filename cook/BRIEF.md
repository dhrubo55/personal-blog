# Brief: mohibul.me landing page (run 2)

Target: a new home page for mohibul.me that replaces the old blog-list home. Stack: Hugo 0.146.7 (`.tools/hugo-0.146.7`), PaperMod theme, plain CSS in `assets/css/extended/`, inline SVG made in code. The earlier session's page is archived in `cook-archive/2026-11-30-prior-session/` and is not reused.

Look (user, intake answer 1.b): msar.dev's hand-drawn look (handwriting type, marker underlines, highlighter, sketched doodles, taped cards, dark chalk page with a light paper theme) laid out on kiriti.dev's structure (header, short intro, job timeline with company and subtitle in a narrow left column and the description on the right, writing section, footer).
References: `cook/refs/R01` to `R09` (see SHOTS.md). Take the style from msar and the timeline structure from kiriti. Never copy one element 1:1: own copy, own doodles tied to Mohibul's work, own font choices, own section treatments.

Bar (UI mapping, 0 to 100 = how well the shot holds up next to its reference in style and quality, not identical content):
- layout and spacing (composition) 99
- hierarchy and contrast (light) 99
- color 99
- typography and components (materials) 99
- detail density 99
- interaction and motion 9/10
Calibration offset: none yet.

Rules:
- Doodles, underlines, highlighter marks and cards are inline SVG or CSS made in code. No image files, no photo.
- Fonts: loaded from Google Fonts at runtime (user, intake answer 5: "can you refer from online?"). Not downloaded into the repo. Use handwriting families that differ from msar's (msar uses Covered By Your Grace, Gloria Hallelujah, Homemade Apple, Reenie Beanie, Nanum Pen Script).
- Slop ban list applies, with these user-driven exceptions: hand-drawn doodles are allowed when each one is tied to content (no free-floating particle fields). No 01/02/03 counters, no eyebrow labels, no monospace uppercase, no em dashes, no purple accent, no beige (the light theme paper stays cool, not cream).
- Motion: CSS only (scroll-driven reveals and stroke draw-on), off under `prefers-reduced-motion`.
- Readability beats style in long copy: timeline descriptions must stay readable at 18px+.

Content (user):
- Hero: Mohibul Hassan Chowdhury, full stack software engineer at Cefalo, forward deployed engineer (FDE) with Telemagic. 7+ years.
- Stack he names: Java, JavaScript, TypeScript, Erlang, Jersey, Spring Security, Vue 3, AngularJS. Recent: Gemini AI on Google Cloud (Vertex AI).
- Timeline, Cefalo entry (2022 to present), office work, all four items (intake 3 default):
  1. Gemini on GCP: call transcription and conversation intelligence with Vertex AI.
  2. Full-stack feature work in Java, Jersey, Spring Security, Erlang, Vue 3, AngularJS, JavaScript, TypeScript.
  3. Database cleanup: about 68M records analysed, 8 write triggers and 4 unused tables removed.
  4. Production investigations across Java services, Erlang state machines and SQL.
  Telemagic is named.
- Earlier jobs (from `content/about.md`): Brain Station 23 (2020 to 2022), Welldev (2019 to 2020).
- Sections: hero, about + tools, where I've worked (timeline), how I work, writing (latest posts plus links), say hi, footer.
- No photo.

Repo constraints:
- `scripts/ai/registry.mjs` treats `/` as a paginated list (renderer `home`), so `/page/N/` must still be generated and list posts. `scripts/ai/verify.mjs` compares `a.entry-link` links on each listing page with its Markdown twin, in order.
- Home Markdown twin is built from `params.homeInfoParams`.
- Light and dark themes both exist (header toggle, `pref-theme` in localStorage). Dark is primary and is the comparison target; light is designed too (intake 8).
- Blog list stays at `/blog/` (intake 7).

Time: hard cap 3h. Started 2026-11-30 13:02 +0600. Stop by 16:02.
Usage: not readable from here.
Deliverable: working home page in the local Hugo build, stills approved by the user, `npm run build` and `npm test` passing.
Permissions: commit no, push no, deploy no, downloads no (fonts come from Google Fonts at runtime).

User's words: "use the /cook skill to revamp my landing page. currently i am using the old blogs page as landing page for mohibul.me. I want you to generate a new landing page based on https://msar.dev/ and https://kiriti.dev/. the landing page should have kiritis job timeline like structure. I am working as a full stack software engineer in cefalo and you can call it FDE as I am supporting telemagic through cefalo. I mostly work with java, javascript, typescript, erlang and jersey, spring security, vue3 and angularjs. recently done good amount work on integrating gemini ai with GCP. But add office work in cefalo section. Disregard already generated landing page in another session"
Intake answers: "1.b 2. start clean 3.default 4.default 5.can you refer from online? 6. go with default 7.yes 8.yes 9.yes 10.yes"
