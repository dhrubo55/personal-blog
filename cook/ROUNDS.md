# Cook ledger: mohibul.me

Started: 2026-11-29 17:00 Asia/Dhaka
Time: cap 90 minutes, no floor
Bar: composition 9 | contrast 9 | color 9 | typography/components 9 | detail/content density 9 | interaction 9
Calibration offset: none yet
Usage: not readable
Gate: stills ready for user review, approval pending | local production artifact built and checked | publication not authorized
Best so far: round 05, `cook/stills/r05/`, local preview http://localhost:1313/

## Decisions

- Keep the existing checkout and preserve all pre-existing modifications. Scope source changes to a dedicated homepage and its assets, canonical domain/description, and repeatable verification.
- The user accepted the one-time intake defaults. Cook is the requested workflow and replaces repeated design/plan approval questions with a concrete local preview.
- This is a small capped UI job, not an eight-hour rendering demo. No costly export or publication will occur.
- Licensed self-hosted typography is appropriate for this website; no reference assets or copy will be copied.
- Production checks build into `.tools/landing-production`, because the live Hugo server writes development canonicals and livereload assets into `public/`. Tests against server output are not production evidence.
- Reference tabs retain their native viewport sizes despite browser-wide overrides. Use reference-matched candidate captures at 1127 × 893 and 1280 × 720, plus a 1440 × 1000 desktop check. Initial unequal-aspect color measurements are discarded.

## Round 01

Time: 17:00 to 17:20 Asia/Dhaka | elapsed about 20 minutes
Usage: not readable
Focus: first complete homepage, broad full-stack identity, no production case studies.

Changes: original SVG interface/services/data illustration; source-grounded introduction; full-stack tools; selected writing; Java atlas; newsletter and contact; light/dark toggle; scoped mobile layout; canonical domain update and valid default social image.

Stills: `cook/stills/r01/` | initial side-by-side: `cook/compare/r01/`

Scores (eyeballed medians of 2 independent fresh-context critics, /10; interactions inferred from appearance, not tested by critics):

| Shot | Composition | Contrast | Color | Typography | Density | Affordances |
| --- | --- | --- | --- | --- | --- | --- |
| Desktop | 8.1 | 8.2 | 8.25 | 8.05 | 7.75 | 7.85 |
| Mobile | 6.65 | 8.15 | 8.25 | 6.9 | 7 | 7.6 |
| Light hero | 8.1 | 8.1 | 7.95 | 8.05 | 8 | 7.8 |

Measured: 1440 × 1000 desktop DOM viewport, 390 × 844 mobile DOM viewport; zero horizontal overflow at 390; 5/5 initial production-output tests and existing SEO/support checks passed. Browser inspection found a silently omitted draft; a subsequent selected-writing count test now enforces a three-article contract. Color deltas from unequal-aspect comparisons are discarded, not similarity scores.

Top gaps: mobile atlas text compressed by flex layout; a draft article silently omitted from the three-column row; mobile illustration/spacing too tall; metadata small. A draft source was replaced with a published Spliterator investigation, and missing/draft selections now fail at build time.

Progress still sent to user. Stop check: bar no | floor not applicable | stills approved no | publication not authorized. Next: mobile atlas grid, typography, phone rhythm, and consistent screenshot presets.

## Round 02

Time: 17:20 to 17:30 Asia/Dhaka (round wall-clock timestamps approximate; tool clock read at 17:17:35 before second-round captures)
Usage: not readable
Focus: repair mobile atlas, complete writing row, improve readability and verify navigation.

Changes: mobile atlas uses a two-column grid with a full-width text column and CTA below it; illustration reduced on phones; all three published articles render; navigation/metadata type enlarged; footer/contact copy simplified with Clarity.

Stills: `cook/stills/r02/` | matched comparison/color JSON: `cook/compare/r02/`

Scores (eyeballed medians, 2 fresh-context critics, /10; no calibration):

| Shot | Composition | Contrast | Color | Typography | Density | Affordances |
| --- | --- | --- | --- | --- | --- | --- |
| Desktop | 8.85 | 8.5 | 8.75 | 8.9 | 8.8 | 8.35 |
| Mobile | 8.3 | 8.55 | 8.75 | 8.2 | 8.6 | 8.25 |
| Light | 8.85 | 9.05 | 8.7 | 8.9 | 8.8 | 8.45 |

Measured: no horizontal overflow at 320, 390, or 768 pixels. Atlas text width 225px at 390, 155px at 320. Six browser checks passed (theme toggle, article/theme continuity, persisted theme after reload, blog link, contact anchor, return to top); atlas opened the Java Learning Atlas with its search controls. 6/6 isolated production tests plus existing SEO/support checks passed. Reference-matched HSV deltas: R01 saturation +0.0688, brightness -0.0123; R02 saturation -0.1218, brightness -0.043. These measure different palettes, not aesthetic quality or a similarity percentage.

Gaps: a 320px hero still breaks the name and CTA labels; article links need an underline at rest; dark secondary text and illustration need stronger presence. Reviewer also found a real no-JavaScript/system-dark palette mismatch caused by PaperMod's noscript heading colors. Next round addresses those issues and checks the actual no-script render.

Stop check: bar no | floor not applicable | stills approved no | publication not authorized. Continue local refinement.

## Round 03

Clock read: 2026-11-29 17:24:45 Asia/Dhaka at end of capture/comparison step. Usage not readable.
Focus: narrow hero wrapping, article-link cues, dark secondary contrast, no-script theme compatibility.

Changes: name stays on its two intentional lines at 320px; narrow CTAs stack; article titles underlined at rest; dark muted text and sketch strokes lifted; sketch browser given subtle irregular geometry and an owner-specific Vue/TypeScript label; mobile biography annotation moved below heading; no-JavaScript auto/dark palette added.

Stills: `cook/stills/r03/`; comparisons and 4 × 4 HSV measurements: `cook/compare/r03/`.

Scores (eyeballed medians from 2 fresh-context critics, /10, no calibration; appearance-only affordances):

| Shot | Composition | Contrast | Color | Typography | Density | Affordances |
| --- | --- | --- | --- | --- | --- | --- |
| Desktop | 9 | 9 | 9 | 8.95 | 8.85 | 8.85 |
| Mobile | 8.5 | 9 | 9 | 8.6 | 8.7 | 8.9 |
| Light | 9 | 8.75 | 8.9 | 8.95 | 8.9 | 8.85 |

Measured: narrow name width 229px inside 261px, two-line name height 149px, no overflow; primary button 47px tall and nowrap. Every sampled text role clears WCAG 4.5: dark minimum 7.82, light minimum 5.35. No-script fixture reproduced the pre-fix defect with scripts=0, theme=auto, OS dark=true (background 250/251/252, heading 218/218/219). Post-fix fixture has background 25/29/32 and heading 237/240/237. Code reviewer rechecked and found no remaining material issues. Footer bottom equals document height (3900px), so trailing space in some full-page captures is a screenshot artifact, not additional page padding. Temporary no-script fixtures removed.

Color deltas: R01 saturation +0.0679, brightness -0.0073; R02 saturation -0.1229, brightness -0.0395. No similarity claim.

Remaining polish: mobile writing heading compressed by its adjacent link; small dates/footer type; faint light boundaries; mobile diagram can be shorter. Critics report no blocking visible defects. Next pass applies those focused changes. Beige/ivory background suggestion rejected in favor of a neutral white palette per Cook rules.

User shown updated phone still; still approval not received. Stop check: strict bar not fully met; local implementation and functional verification pass; no publication.

## User feedback inbox

- "Use these defaults" | intake accepted.
- "dont include production case studies and i am a full stack softrware engineer who works with javascript typescript vue3 and angularjs" | applied to brief and homepage direction; verify in first still.
- "no not only those, java, mysql, spring, erlang etc" | first still includes Java, Spring Boot, MySQL, Erlang, PostgreSQL, and the frontend stack.

## Plan

- [x] Capture reference stills and build a repeatable comparison/color harness.
- [x] Build and inspect baseline production output; add a meaningful landing/navigation integration check and observe its baseline failure.
- [x] Implement original homepage, source-grounded copy, responsive styles, theme control, and metadata.
- [x] Run production build and existing checks; exercise browser desktop/mobile/theme/navigation.
- [x] Get fresh-context visual critics, refine weakest areas, show stills, and log honest results.
- [x] Leave a working local preview and concise handoff. Publication remains outside scope.

## Round 04

Clock read: 2026-11-29 17:27:57 Asia/Dhaka. Usage not readable.
Focus: mobile writing-heading width, metadata readability, light-mode boundaries, shorter phone illustration.

Changes: mobile section header and All writing link now occupy separate rows; dates/footer enlarged; light borders strengthened; neutral white background retained; phone diagram reduced from 285px to 245px.

Stills: `cook/stills/r04/`; comparisons: `cook/compare/r04/`.

Eyeballed critic medians (2 fresh critics, /10): desktop 9.15 composition, 9.05 contrast, 9.05 color, 9.05 typography, 8.95 density, 8.95 affordances; mobile 8.9 composition, 9.05 contrast, 9.05 color, 8.9 typography, 8.9 density, 8.9 affordances; light 9.1 composition, 9.05 contrast, 8.9 color, 9.05 typography, 8.95 density, 8.95 affordances. No blocking defects.

Measured: zero mobile overflow (375px content viewport), biography starts at 928px, writing-heading column spans full 331px content width. Production verification: six integration tests and existing SEO/support checks passed. Full-page mobile capture clipped explicitly to the measured document bounds, removing screenshot padding without changing the page.

Next: use the narrow header's two-row treatment up to 430px, and warm supporting light-theme text/borders while retaining a white background. Strict visual bar narrowly missed; continue.

## Round 05: review-ready local UI

Clock read: 2026-11-29 17:30:40 Asia/Dhaka at capture/comparison completion; approximately 31 minutes from start, inside the 90-minute cap. Usage not readable.
Focus: final phone-header breathing room and light palette cohesion.

Changes: phone header uses two rows up to 430px; light-theme ink, muted text, surfaces, and borders use warmer neutral tones, with a white main background. No additional sections or decorative features.

Stills: `cook/stills/r05/`; comparisons and color JSON: `cook/compare/r05/`. All screenshots are real browser captures. Own score is not used to decide readiness.

Scores, eyeballed medians of 2 fresh independent critics, /10, calibration none:

| Shot | Composition | Contrast | Color | Typography | Density | Affordances |
| --- | --- | --- | --- | --- | --- | --- |
| Desktop | 9.1 | 9.05 | 9.05 | 9.05 | 9 | 9 |
| Mobile/narrow | 9 | 9.05 | 9 | 9 | 9 | 9 |
| Light | 9.1 | 9.05 | 9.05 | 9.05 | 9 | 9 |

Both reviewers explicitly report the visual bar passed and no material refinements or blocking visible defects. Interaction scores are appearance-only; actual navigation/theme behavior was separately exercised in round 02 and theme operation repeated through the final capture.

Measured: phone viewport 390px, 375px content/scroll width (no overflow), two-row header 116px. Comparison deltas: R01 saturation +0.0679, brightness -0.0073; R02 saturation -0.1229, brightness -0.0395. These are palette measurements, not similarity or quality scores. Final production command `./tests/verify-landing.ps1`: exit 0; 6/6 integration checks plus existing SEO/support checks pass. No new build warnings; inherited theme deprecations and two existing raw-HTML warnings remain outside this change.

Copy provenance: full-stack identity and technology breadth came directly from user corrections; employment and writing facts came from existing site content. Model supplied organization, concise connecting copy, and UI labels. No experience, metrics, or personal claims were invented. No résumé or existing article files were edited.

Review handoff: user shown desktop still and given the live local preview. Visual bar yes; no time floor for this capped job; local artifact built and inspected; user still approval pending. The Cook run is not marked shipped. No costly export, push, or publication has started.

Repository decision: preserve all pre-existing user edits and untracked files. Save only redesign source, tests, documentation, and textual Cook state in a local commit. Generated reference images/stills/comparisons are ignored. Preview server retained for user review (exec session 51132); this is a review handoff, not publication teardown.
