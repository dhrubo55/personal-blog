# Homepage Redesign Implementation Plan

> Execution: inline implementation with fresh visual critics under the user-requested Cook workflow.

**Goal:** Make mohibul.me introduce Mohibul as a full-stack software engineer and give visitors clear routes to writing, the Java atlas, his résumé, and contact. Do not feature production case studies.

**Architecture:** Dedicated `layouts/home.html` with scoped `assets/css/landing.css`, a small theme script, and a data file for homepage copy. Keep PaperMod and existing content routes intact. Use Hugo's existing head/SEO integration.

**Tech stack:** Hugo 0.166.0, semantic HTML, CSS, original inline SVG, minimal JavaScript, Node built-in tests.

**Spec:** `cook/BRIEF.md`, accepted intake defaults.

## Global constraints

- Local preview only; no push or publish.
- Preserve pre-existing résumé edits and untracked files.
- Existing article routes, archive, atlas, feeds, and support remain accessible.
- Ground personal facts in existing content. Use licensed self-hosted fonts.
- Desktop 1440 × 1000 and mobile 390 × 844; respect reduced motion and browser theme preference.

## Review focus

- A root homepage template must not remove old paginated article URLs.
- Main navigation must remain usable on a narrow phone.
- Theme preference must persist between the new homepage and existing articles.
- Selected article links must resolve from generated Hugo pages rather than reconstructed slugs.
- Homepage canonicals and social image must use the new public domain and a real asset.

## Tasks

- [x] Add `tests/landing-page-smoke.mjs` against actual built HTML: check the personal intro, canonical domain, all local homepage destinations/assets, blog/atlas/resume/feed availability, and home pagination compatibility. Build baseline and observe failure for the missing landing experience.
- [x] Add `data/home.yml`, `layouts/home.html`, `layouts/_partials/landing-content.html`, `assets/css/landing.css`, and `assets/js/landing.js`. Use minimal semantic sections and an original diagram; leave non-home theme layout unchanged. Reflect the user's broad frontend/backend stack and exclude production case studies.
- [x] Update `config.yml` to the requested mohibul.me domain and grounded description; replace the broken default profile image with an existing asset. Keep all feeds and metadata outputs.
- [x] Build with `.tools/hugo-0.166.0/hugo.exe --gc --minify --enableGitInfo`, run integration and existing smoke checks, and serve locally.
- [x] Capture fixed desktop/mobile/light screenshots, compare to references, get two fresh critics per round, and make focused refinements. Re-run affected checks and inspect the final diff.

The build-output smoke check is the repeatable proof. CSS decisions are assessed in real browser captures rather than implementation-mirroring tests.
