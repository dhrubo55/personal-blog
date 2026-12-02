# Brief: mohibul.me landing page

Target: a new home page for mohibul.me that replaces the old blog-list home. Stack: Hugo 0.146.7 (bundled in `.tools/`), PaperMod theme, plain CSS in `assets/css/extended/`, no new JS.
References: https://kiriti.dev/ (look and job-timeline structure, stills in `cook/refs/`), https://msar.dev/ (content only: FDE hero line and the section set stack / how I work / say hi). Same structure and quality as kiriti, own palette accent and own copy. Never copy an element 1:1.
Bar (UI mapping): layout and spacing 99.9, hierarchy and contrast 99.9, color 99.9, typography and components 99.9, detail density 99.9, interaction 9/10.
Calibration offset: none yet.
Rules: zero external assets and no downloads (no webfonts fetched, no photo). Default slop ban list. The user chose serif headings and a dark slate page, so those are allowed. No purple accent.
Must include:
- Hero that says full stack software engineer at Cefalo, forward deployed (FDE) with Telemagic. Telemagic is named (user decision).
- kiriti-style job timeline: company and subtitle in a narrow left column, description on the right.
- Office work goes in the Cefalo entry, and only these three items: Gemini AI on GCP (call transcription and conversation intelligence, Vertex AI), full-stack feature work (Java, Jersey, Spring Security, Erlang, Vue 3, AngularJS, JavaScript, TypeScript), 68M-record database cleanup (8 write triggers, 4 unused tables).
- Not ticked, so not in the Cefalo entry: production investigations.
- Earlier jobs from `content/about.md`: Brain Station 23 (2020 to 2022), Welldev (2019 to 2020).
- Sections from msar: stack, how I work, say hi. Writing section like kiriti.
Constraints found in the repo:
- `scripts/ai/registry.mjs` and `scripts/ai/verify.mjs` treat the home page as a paginated post list. Page 1 must keep `a.entry-link` links for the first `pagerSize` posts in order, and `/page/N/` must still be generated.
- Home Markdown twin is built from `params.homeInfoParams` in `config.yml`.
- Light and dark themes both exist (toggle in header). Reference is dark only; stills are compared in dark.
Time: hard cap 3h. Started: 2026-11-30 09:51 +0600. Stop by 12:51.
Usage: not readable from here.
Hardware: not relevant (static page).
Deliverable: working home page in the local Hugo build, approved stills, `npm run build` and `npm test` passing.
Permissions: download no, commit no, push no, publish/deploy no.
User's words: "revamp my landing page. currently i am using the old blogs page as landing page for mohibul.me. I want you to generate a new landing page based on https://msar.dev/ and https://kiriti.dev/. the landing page should have kiritis job timeline like structure. I am working as a full stack software engineer in cefalo and you can call it FDE as I am supporting telemagic through cefalo. I mostly work with java, javascript, typescript, erlang and jersey, spring security, vue3 and angularjs. recently done good amount work on integrating gemini ai with GCP. But add office work in cefalo section"
Look changed by the user at 10:05: "Blend of both" = kiriti's layout and type as the base, plus a few hand-drawn touches from msar (marker underlines on headings, sketched arrows, tilted tool chips, light scroll-in motion). Hand-drawn parts are inline SVG and CSS made in code. No handwriting webfont (would need a download). Scroll motion is CSS only (`animation-timeline: view()`), off under reduced motion.
Intake answers (2026-11-30): look = first "kiriti look, msar content", then changed to "Blend of both"; time = "Cap at about 3 hours"; Cefalo work = "Gemini AI on GCP, Full-stack feature work, 68M-record database cleanup"; client = "Name Telemagic".
