# Cook ledger: mohibul.me landing page

Started: 2026-11-30 09:51 +0600
Time: floor none | cap 3h (stop by 12:51)
Bar: layout 99.9 | hierarchy and contrast 99.9 | color 99.9 | typography and components 99.9 | detail 99.9 | interaction 9/10
Calibration offset: none (the user gave no estimate to calibrate against)
Usage: not readable
Gate: stills approved no | build, tests and verify run once in round 1, to be re-run after the last change
Best so far: round 6 on the five page shots (sum of critic medians 2110 of 2500; rounds 3, 4, 5 and 7: 2098, 2103, 2092.5 and 2093, so the differences are small). Round 5 is highest on the phone shot (417 of 500; round 7: 414; round 6: 410). Round 6 is highest on the hand-drawn close-up (403 of 500; round 5: 400; round 7: 386). Interaction: 7.5 in rounds 3, 4 and 6; 7 in round 7; 6 in round 5. The working tree is the round 7 state. The round 6 versions of the three files that round 7 changed are in cook/backup/r06/.

## Decisions

Made without asking, one line each. Entries without a time were made before 10:05 and are in order.
- The landing keeps the home page paginated (`a.entry-link` anchors on page 1, `/page/N/` still generated), because `scripts/ai/registry.mjs` and `scripts/ai/verify.mjs` require it.
- New home is `layouts/index.html` with its own `main` block; page 2+ repeats the theme's post-entry markup, because the theme's `list.html` cannot put a section after the post list.
- Landing copy lives in `data/home.yml`; hero title and intro stay in `params.homeInfoParams` (`config.yml`) so the Markdown twin of the home page shows the same text.
- Slate palette is scoped to the home page (`:root:has(.landing)`), because the request covers the landing page only. Other pages keep the warm palette.
- No webfont download, because downloads were not permitted at intake.
- Accent is a warm sand tone, not the reference lavender, because of the no-purple rule and the "never copy 1:1" rule. It also matches the rest of the site's warm accent.
- No portrait in the hero (none in the repo). `data/home.yml` has an optional `portrait` field that replaces the sketch when set.
- Years are shown in the timeline subtitle, because the user called it a job timeline and the dates are already public on `/about/`.
- 10:06 After the look changed to "Blend of both": hand-drawn parts are inline SVG and CSS only. Marker underlines are an SVG mask filled with an amber variable (msar's are red). No handwriting font, because that needs a download.
- 10:08 The empty portrait slot holds a small sketch of the hero sentence (Cefalo, an arrow labelled "forward deployed", Telemagic's team with one figure marked "me"), because the blend asked for sketched touches and there is no photo.
- 10:09 "How I work" is three outlined, tilted notes in a row with sketched icons and no numbers, because msar uses a numbered sticky-note stack and numbered counters are on the ban list.
- 10:10 Scroll-in motion is CSS only (`animation-timeline: view()` inside `@supports`), off under reduced motion; browsers without view timelines show the final state.
- 10:12 Note-card edge bow reduced from about 18px to about 6px after the first render looked distorted.
- 10:14 The double-stroke underline was replaced by a single stroke with a short return flick, because msar's headings use a double red underline and that would have been a 1:1 copy.
- 10:14 Footer text is left-aligned on the home page. The reference splits it left and right, but the theme's footer markup has bare separator text between items, which leaves a stray dot in a split layout. (Changed in round 2, see below.)
- 10:16 Standalone links got a 44px tall hit area after the measure script counted 10 link boxes under 24px.
- 10:17 `npm run verify:ai` compares built HTML with the snapshot in `.tools/ai-baseline` (gitignored, from Oct 29) and fails on any intended HTML change. Ran it once more with the snapshot set aside, then restored the snapshot. Did not refresh or delete the snapshot.
- 10:18 A shell command of mine had backticks inside a double-quoted string, so bash ran the backticked names as commands. All of them failed (no such file, syntax error, and `npm run` rejected a script name with a trailing quote). Nothing else ran. The only effect was that this Decisions list lost its code names; it was rewritten by hand at 10:27.
- 10:27 Two critics differed by at most 8 points on any dimension in round 1, so no third critic was added.
- 10:27 The site menu keeps its seven items. Both critics asked for fewer, but the menu is site-wide (`config.yml`) and each item is the only link to its section from other pages. Round 2 fixes the uneven gaps and the phone wrap instead.
- 10:27 The writing list stays at five posts. A critic asked for three, but page 1 of the paginated home must list the same posts as its Markdown twin (`scripts/ai/verify.mjs:67-70`).
- 10:27 Post titles are not edited for case or length. A critic asked for it, but they are the titles of published posts.
- 10:27 The two earlier jobs get a second sentence each, taken from `static/resume.tex` lines 92-96 and 103-106, because both critics found the timeline unbalanced. No client name is added.

- 10:28 Headings use the Sitka system fonts (`"Sitka Display"`, then `"Sitka Heading"`) instead of Georgia. Among the fonts on this machine it is the closest to the reference serif and has lining figures. An exact match (Newsreader and Inter) needs a font download, which the brief does not allow. Other systems fall back to Iowan Old Style or Georgia, so the look differs by OS.
- 10:28 Note and chip outlines are inline SVG (`layouts/_partials/landing-frame.html`) instead of CSS borders, because both round 1 critics found the CSS versions too regular to read as drawn.
- 10:29 The dot grid behind the page is removed; a critic counted it as decoration.
- 10:29 From 901px up, the theme switch sits at the end of the menu (CSS `display: contents` on `.logo`, home page only), so the name stands alone on the left as in the reference.
- 10:30 The footer on the home page has the copyright on the left and the links on the right. The "Powered by Hugo & PaperMod" credit is hidden on the home page only (one CSS rule). The owner may want it back.
- 10:30 The side column is 184px, as in the reference grid, and the Cefalo role line is shortened to "Forward deployed engineer" so it fits on one line.
- 10:31 The marker underline sits under one or two key words of a heading (emphasis in `data/home.yml`) instead of the whole heading.
- 10:31 The hero sketch is hidden at 760px and below.
- 10:36 "Resume" is spelled as in the site menu, in the hero and the contact links.
- 10:44 Two critics differed by at most 10 points on any dimension in round 2 (hand-drawn detail, 72 and 62), so no third critic was added.
- 10:44 Round 2 scored a few points below round 1 on most dimensions. The critics are new each round and I cannot tell a real loss from the spread between critics, so I keep the round 2 build (it fixes the gaps both round 1 critics named) and go on from it. Scores of both rounds are reported as they are.
- 10:45 The menu still keeps seven items on wide screens (see 10:27). On phones it becomes one row that scrolls sideways, because both round 2 critics read the two-row grid as overflow.
- 10:45 Hover effects on chips and notes are removed: they are not links, and a critic pointed out that the hover suggests they can be clicked.
- 10:45 Tilt moves from the whole chip or note to its outline only, so the text stays level. Both critics read the tilted text as misalignment.
- 10:46 Link rows (hero, contact) go back to the link color, the same style as inline links. Round 2 had them in the text color; a critic found two link styles on one screen worse.
- 10:46 Stack groups go from four rows to three (Languages, Frameworks, AI and cloud) so the rows are closer in length. The items are unchanged.
- 10:46 The scroll-to-top button is hidden on the home page from 761px up; it stays on phones, where the page is six screens long.
- 10:46 The copyright text ("All rights reserved") is not changed: it is site-wide config.
- 10:47 Section intros (Writing, Say hello) move to the right-hand column and all prose shares one 680px measure. The reference keeps its intro at the left edge; both round 2 critics flagged two right edges for prose. (Reversed in round 4, see 11:03.)
- 10:47 Hero text is 19px and timeline text 18px, 1px above the reference, because Segoe UI is about 10% narrower than the reference sans and looked smaller at the same size.
- 10:48 Role lines are in sentence case ("Software engineer", "Junior software engineer").
- 10:48 The contact heading is "Say hello" (was "Say hi"), so the marker underline has a full word to sit under. Draft wording, for the owner to confirm.
- 10:49 A hand-written remark, "much of my recent work", sits beside the AI and cloud chips with an amber arrow. Source: the request says "recently done good amount work on integrating gemini ai with GCP". First wording was "most of", changed because it overstated "good amount". Draft wording, for the owner to confirm.
- 10:49 The hero sketch is 248px wide with a faint fill in the team box; its arrow stops 8px above the box.
- 10:50 Each "How I work" icon gets one amber stroke, to tie the grey drawings to the marker color.
- 10:52 On phones the hero shows a compact sideways version of the sketch under the links. This reverses the 10:31 decision to hide it; both round 3 critics later named the missing image.
- 10:53 A sketched arrow appears after a post title on hover and keyboard focus, and the focused row takes the same color as the hovered row.
- 10:55 At 1000px and below the note outlines lean 0.6 degrees instead of 1.1; at 820px the taller cards made the lean look like an error.
- 11:02 Two critics differed by at most 10 points on any dimension in round 3 (phone layout, 72 and 82), so no third critic was added.
- 11:03 The marker underline stays on every section heading. Both round 3 critics asked for it on the h1 and one or two headings only, but the user chose "marker underlines on headings", and the user's words come before critic items.
- 11:03 The phone menu stays one sideways-scrolling row with all seven items. Both critics want three or four items; hiding items would remove Search and Support from the phone home page, which is the owner's call. Round 4 adds a scroll cue.
- 11:03 "How I work" changes from three outlined cards to three rows in the timeline grid (icon and title left, text right). Both round 3 critics found the cards the only boxed element on the page and the heaviest one.
- 11:03 Section intros go back to the left edge. Both round 3 critics found the empty left column worse than the two right edges that round 2 critics named. The intro keeps the 680px measure.
- 11:03 Notes beside drawings use a hand-written system font where one exists (Ink Free on Windows, Bradley Hand or Noteworthy on Apple devices), through `local()` only, so nothing is downloaded. Other systems show italic serif as before.
- 11:05 Chip outlines come in three pen-stroke shapes with different angles and stroke widths. Both round 3 critics saw two repeated shapes.
- 11:06 The chips of the group that has a remark get an amber outline and a light amber fill, so the remark points at all three. (Fill removed in round 5, see 11:25.)
- 11:07 The outlined cards around "How I work" are removed; the icons keep one amber part each (second person, handle, middle layer).
- 11:08 The phone menu cue (fade and chevron) is hidden at the end of the row by a plain block that scrolls over it, not by a scroll animation. The animation did not run under reduced motion, so the chevron stayed when there was nothing more to scroll to. (The scrolling row is removed in round 5, see 11:24.)
- 11:09 Link color moves nearer the marker amber (#eac684, contrast 10.12 on the page color) with a stronger resting underline. Round 3 critic A found the resting underline dim.
- 11:09 Post titles get an underline on hover and focus as well as the color and the arrow. The Writing link row has no arrows.
- 11:10 Hero padding 62px above and 46px below; the sketch starts level with the heading.
- 11:13 The hero heading uses the lightest display cut of the system serif ("Sitka Banner") where it exists. Made after the round 4 stills, so it belongs to round 5.
- 11:17 The preview server now renders to memory (`--renderToMemory` in `.claude/launch.json`). Cause found while checking a failed `npm run verify:ai` ("Summary count on /: 0 !== 1"): the Hugo server was writing its own output into `public/` on every file change, which replaced the output of `npm run build` with pages that have no AI summary tags, localhost addresses and the live-reload script. `verify:ai` reads `public/`, so it failed after any edit made while the server ran.
- 11:21 Round 4 critics differed by 12 points on one dimension of the hand-drawn close-up (type, 70 and 82), so a third critic scored that image. Its medians use three scores.
- 11:24 The phone header shows four menu items (Work, Writing, Java Atlas, About) at 600px and below. Search and Support move to a row above the footer on phones; Resume is already in the hero links. This reverses the 11:06 decision. Reason: both critics in rounds 3 and 4 named the clipped menu word as the most visible defect, and no destination is removed from the page. The desktop menu is unchanged. To undo: delete the last block of `assets/css/extended/landing.css` and the `phone_more` key in `data/home.yml`.
- 11:24 The "How I work" icons are removed. All three round 4 critics called them stock icons that do not match the other drawn parts, and two of three titles wrapped because of them. The rows are text only. An item can still take an `icon` key in `data/home.yml` (team, lens or layers); the icon then shows above the title.
- 11:25 Chip labels use the pen font where the device has one (upright body font elsewhere). Chip outlines are redrawn with a slight wobble on the long sides and with ends that stay on the outline. The amber fill is removed; the amber outline stays. Reasons: critics A and C wanted the chips either plain or fully drawn, B and C read the loose ends as rendering faults, and C read the fill as brown.
- 11:25 The remark, its arrow and the outlines it points at share one pen color (marker amber on dark, the link brown on light). Critics B and C: arrow and text were two colors and the text was faint.
- 11:25 Rows of standalone links (hero, Writing) are in the text color with a grey underline. The link color stays with links inside sentences and each section's main link. Critics A and B: too much amber, and the underline under the name read as a link.
- 11:25 "Say hello" has one main link, the email address, and one sentence with GitHub, LinkedIn and the resume. Critics A and B: the four-link row repeated the hero row.
- 11:25 The "Older posts" link is removed from the Writing row. Critic A: it looks like the same destination as "All writing". `/page/2/` is still generated; no test or script refers to the link (grep of `tests/` and `scripts/`).
- 11:26 Paragraphs use normal wrapping (no `text-wrap: pretty`), the hero text column is 664px, and text line height is 1.62. Critics A and B: uneven right edge in the hero and timeline paragraphs; A: the timeline text was narrower and looser than the reference.
- 11:26 On phones the sketch sits under the heading, before the text. Critics A and B: the first phone screen had no image near the heading. "me" and "Telemagic's team" are on two lines.
- 11:26 Links show a marker highlight behind the text on hover. Critics A and B: hover on "Read the case studies" changed little.
- 11:27 The "worked" and "hello" underlines are two pen strokes, one under the other, so the three underline shapes differ more. The underline stays on every heading (user's choice, see 11:06).
- 11:27 Row title "Inside the client's team" becomes "In the client's team" so it fits on one line. Draft wording.
- 11:28 The hand-drawn side-by-side gets a third row (hero sketch) from round 5, because "How I work" no longer has drawn parts. Its round 5 score is therefore not directly comparable with rounds 3 and 4.
- 11:29 The hover highlight sits behind the link text only (the label is wrapped in a span), so it does not cover the arrow.
- 11:30 The arrow on a post title stays on the title's last line (negative right margin) and is hidden at 760px and below. Before this it could wrap onto a line of its own and make the row taller on hover and focus.
- 11:30 The focus ring on a post row is inset 3px above and below and extends 8px left and right, so it does not touch the date or the next row.
- 11:30 The email link uses lining digits. The serif's default old-style digits made "100" look like "1oo".
- 11:31 The overshoot at the top-left corner of the sketch box is shortened.
- 11:31 The state clips (hover and focus) were rendered again after these fixes, while the round 5 critics were running. Their interaction scores may describe either version.
- 11:36 Round 5 critics differed by 5 points at most on any dimension, so no third critic was used.
- 11:38 The hero sketch is redrawn with one pen style. The box has no fill and is a closed line with a slight wobble; the heads are loops that run a little over their own start; labels are in the heading color and slightly heavier. Both round 5 critics: the filled box read as a UI card, the people as clean icons, and a mark stuck out at the box corner.
- 11:38 The box is 23 units taller, so its bottom edge is level with the hero link row, and the sketch starts 3px lower, level with the capital letters of the heading. Round 5 critic B: the sketch lined up with nothing.
- 11:39 The marker underline is on three headings (the name, "Where I've worked", "Say hello") and has one stroke shape. This narrows the 11:06 decision to keep it on every heading. Reason: critics named the six underlines in every round, and round 5 critic B named them the weakest part; the option the user chose says "a few hand-drawn touches" and "marker underlines on headings", not every heading. To put one back, wrap a word of that heading in asterisks in `data/home.yml`.
- 11:39 On hover a marker line grows under the link text and replaces the underline. The highlight block of round 5 is removed (both critics: it covered the lower half of the letters).
- 11:40 "All writing" is the Writing section's main link (link color, arrow) and the link row sits directly under the post list. This reverses the 11:09 decision to have no arrow there. Both round 5 critics: the row looked detached.
- 11:40 Text measure 650px, about 76 characters at 18px. Round 5 had widened it to 716px; both round 5 critics counted 88 to 95 characters a line against about 76 in the reference.
- 11:40 The second sentence of "Say hello" is at body size and body color. Both round 5 critics: it was the smallest text on the page.
- 11:41 Phone: the four menu items are spread across the row; less space under the heading, under the sketch and above the link row; the "Where I've worked" heading is now on the first 844px screen.
- 11:41 Chip outlines are closed lines with no overlap. Round 5 critic B, like round 4 critics B and C, read the overlaps as faults.
- 11:41 Post dates are 14px (were 13px).
- 11:51 Round 6 critics differed by 6 points at most on any dimension, so no third critic was used.
- 11:55 The three people in the hero sketch are stick figures drawn with the same pen line as the box (head loop, body, arms, legs). The amber one, "me", has one arm raised. Both round 6 critics: the people read as clean icons inside a drawn box.
- 11:55 The arrow in the sketch starts under the middle of the Cefalo oval. Round 6 critic B: it left the oval like the tail of a speech bubble.
- 11:55 Hero: the sketch is 232px wide (was 248px) and the gap to the text is 64px (was 48px). The text column keeps its width. Both round 6 critics: about 50px against about 95px in the reference.
- 11:55 One link style. Links are in the color of the text around them, with an amber underline. Only a section's main link, the one with the arrow ("Read the case studies", "All writing", the email address), is in the link color. The grey underline of the link rows (round 5) is removed. Both round 6 critics: two link styles side by side.
- 11:55 The marker underline is back on every section heading. This reverses the 11:39 decision to keep it on three. Reasons: the option the user chose says "marker underlines on headings"; both round 6 critics said that three of six has no visible rule; neither round 6 critic named the smaller count as an improvement. To drop it from a heading, remove the asterisks in `data/home.yml`.
- 11:55 The hover line is 2px (was 3px), and a post title's underline is 2px on hover too. Round 6 critic A: the 3px line is heavier than every other line; critic B: it differs from the line on post titles.
- 11:55 Phone: the four menu items are in a left-aligned row with 26px gaps again, as in round 5. With the items spread across the row (round 6) the phone layout score went from 83 to 79.5 and both critics named the last item at the screen edge.
- 11:57 In the tall sketch the stick figures are 1.35 times the size used in the phone sketch, because at the first size the box was mostly empty (checked by eye). The phone sketch is 17 units shorter (viewBox 346x94), since a stick figure is shorter than the earlier head-and-shoulders figure.
- 12:42 Round 7 critics A and B differed by more than 10 points on 11 of 30 dimensions (18 at most), so a third critic with a fresh context scored the round and the median of the three is used. In rounds 5 and 6 the two critics were within 6 points, so those medians are the mean of two.
- 12:38 The session stopped at about 12:03 while the third critic was running, and resumed at 12:38 when the user wrote "continue". The third critic had not finished, so a new one was started with the same prompt and images.
- 12:42 No round 8. At 12:38 the mark for starting new work (about 12:35) had passed and the hard cap is 12:51. The remaining time goes to the round 7 log, the ledger entry and the report. Another round needs the user to extend the time.

## User feedback inbox

Exact words. Close an item only when a still proves it.
- 10:05 "can you re ask this question again" (the look question). Re-asked; new answer: "Blend of both" = kiriti's layout and type as the base, plus a few hand-drawn touches from msar: marker underlines on headings, sketched arrows, tilted tool chips, light scroll-in motion. | round 1 | built, see `cook/stills/r01/S05.png` and `cook/stills/r01/motion/work-enter.png`; waiting for the user's view
- 12:38 "continue" (after the session had stopped during round 7 scoring). | round 7 | scoring finished and logged; no further round because of the 12:51 cap.

---

## Round 1

Time: 10:05 to 10:27 (+0600), 0h36 into the run
Usage: not readable
Focus: user feedback (the look changed to "Blend of both")
Changes:
- Rebuilt `layouts/_partials/landing.html` and `assets/css/extended/landing.css` on the kiriti layout: 960px column, 208px + 704px timeline rows, serif headings, small grey meta lines.
- Added the hand-drawn parts: marker underlines on headings (SVG mask, three stroke variants), a sketched arrow on "more" links, tilted outlined tool chips, three tilted notes with sketched icons, a hero sketch in the portrait slot, CSS-only scroll-in.
- Added harness scripts: `cook/harness/zoom.mjs`, `ref-msar.mjs`, `measure.mjs`, `states.mjs`.

Stills: `cook/stills/r01/` (S01 to S06 dark, L variants light, `zoom/`, `motion/`, `states/`)
Side by side: `cook/compare/r01/s01.jpg` to `s05.jpg`, `hand.jpg`

Scores, critic median of two (critic A / critic B). Eyeballed by critics, not measured.

| Shot | layout | hierarchy and contrast | color | type and components | detail |
|---|---|---|---|---|---|
| s01 hero, desktop | 85 (84/86) | 82.5 (82/83) | 85.5 (87/84) | 78 (74/82) | 77 (78/76) |
| s02 timeline | 86.5 (89/84) | 84 (85/83) | 86.5 (88/85) | 78.5 (76/81) | 78 (80/76) |
| s03 lower page | 79.5 (79/80) | 78 (77/79) | 84.5 (85/84) | 73.5 (72/75) | 67.5 (69/66) |
| s04 phone | 71.5 (71/72) | 77 (77/77) | 85 (86/84) | 77.5 (75/80) | 71.5 (73/70) |
| s05 full page | 81.5 (84/79) | 79.5 (82/77) | 83 (86/80) | 77.5 (75/80) | 74 (77/71) |
| hand-drawn parts (vs msar) | 80 (80/80) | 79 (78/80) | 78.5 (75/82) | 73 (70/76) | 64 (64/64) |

Interaction: 7/10 (7 / 7)
Own score (logged, not decisive): layout 84, hierarchy 82, color 86, type 76, detail 72, interaction 7.

Measured (`cook/compare/r01/measure.txt`, from `node cook/harness/measure.mjs`):
- Dark: background rgb(27,31,42), rule rgb(53,58,75), marker rgb(223,162,70). Contrast: h1 13.79, body 12.81, link 10.88, meta 8.24, note body 7.55, chip 12.64.
- Light contrast: h1 14.66, body 11.43, link 6.9, meta 5.67, note body 5.92, chip 15.3.
- Sizes: h1 44px, h2 29px, h3 26px, hero body 18px/30.6px, entry body 17px/28.9px, meta 13px. Column 960px at x=240, timeline columns 208px and 704px.
- Phone (390px): horizontal overflow 0. Page height 5203px.
- Exact-class `entry-link` anchors: 5. Em dashes in landing text: 0. Link boxes under 24px tall: 2 on desktop, 4 on phone (inline paragraph links).
- `npm run build`: exit 0. `npm test`: 34 of 34 pass. `npm run verify:ai`: exit 1 against the stale snapshot ("HTML changed outside allowed metadata: /"); exit 0 with the snapshot set aside ("Verified 161 Markdown documents").

Not checked: Safari and Firefox rendering; real phone; screen reader; the stills were rendered before the tap-target change and before post titles were passed through `markdownify`.

Top gaps (both critics):
1. Chip and note outlines read as skewed boxes with level text, thin and low in contrast. Icons look like clean stock icons inside sketchy frames. (hand detail 64)
2. Footer is one line of theme text with a floating scroll-top button outside the column. (s03 detail 67.5)
3. Phone: nav wraps to two uneven rows; the sketch sits alone below the links and pushes the timeline off the first screen. (s04 layout 71.5)
4. Type: serif reads as Georgia with old-style figures ("Brain Station 23"); heavier than the reference.
5. Hero sketch too light and not flush with the column edge; too many amber underlines on the first screen; dot grid not in the reference.
6. Timeline: the two earlier jobs are one line each; three arrow links in a row under Writing.

Progress note sent: yes, with round 2 (stills of round 1 were superseded before sending; the note says so)
Stop check: fails. No dimension meets the bar; stills not approved.
Next focus: hand-drawn parts (frames, icons, chips), then footer, phone header and hero, type.

---

## Round 2

Time: 10:27 to 10:44 (+0600), 0h53 into the run
Usage: not measured (no usage reading available in this session)
Focus: hand-drawn parts (round 1 detail 64), footer and page end (detail 67.5), phone layout (71.5), type (73 to 78)
Changes: outlines of notes and chips redrawn as inline SVG; icons redrawn in the same pen; headings in Sitka Display with lining figures; header 153px tall with the theme switch at the end of the menu; side column 184px; hero sketch 208px wide and flush right, hidden on phones; marker underline under key words only; link rows in text color; two-sided footer without the theme credit; quieter scroll-to-top button; phone menu as a 4-column grid; two earlier jobs get a second sentence; one arrow link in the Writing row; dot grid removed.
Stills: cook/stills/r02/ (S01 to S06, L variants, zoom/, states/, motion/)
Side by side: cook/compare/r02/ (s01 to s05, hand)

Critic scores (A, B, median):

| Shot | Layout | Hierarchy | Color | Type | Detail |
|---|---|---|---|---|---|
| s01 hero | 80, 81, 80.5 | 77, 77, 77 | 84, 80, 82 | 77, 75, 76 | 74, 73, 73.5 |
| s02 timeline | 80, 79, 79.5 | 80, 80, 80 | 83, 82, 82.5 | 76, 74, 75 | 78, 70, 74 |
| s03 page end | 76, 77, 76.5 | 77, 77, 77 | 82, 80, 81 | 72, 73, 72.5 | 68, 66, 67 |
| s04 phone | 68, 68, 68 | 74, 74, 74 | 82, 80, 81 | 72, 72, 72 | 65, 65, 65 |
| s05 full page | 78, 79, 78.5 | 77, 76, 76.5 | 82, 80, 81 | 77, 73, 75 | 75, 68, 71.5 |
| hand-drawn parts | 76, 77, 76.5 | 78, 75, 76.5 | 78, 73, 75.5 | 70, 74, 72 | 72, 62, 67 |

Interaction: 7/10 from both critics.
Against round 1: lower by 2 to 7 points on most dimensions; hand-drawn detail is up from 64 to 67. Every dimension is below the 99.9 bar.
Own score (logged, not decisive): layout 86, hierarchy 83, color 86, type 80, detail 76, interaction 7.

Measured (node cook/harness/measure.mjs, 10:35): phone horizontal overflow 0px; a.entry-link anchors 5; em dashes in landing text 0; h1 46px, h2 30px, h3 27px, hero body 18px/30.6px, entry body 17px/28.9px, meta 13px; header 153px; entry head x=240 w=184, entry body x=472 w=728; sketch x=992 w=208 h=240; page height 3169px desktop, 5037px phone. Contrast dark: h1 13.79, body 12.81, link 10.88, meta, dates, footer and note body 8.24, chip 13.79. Contrast light: h1 14.66, body 11.43, link 6.9, meta, dates, footer and note body 5.67, chip 14.66. Link boxes under 24px tall: 2 on desktop, 4 on phone (links inside paragraphs).
Build and tests (10:37): npm run build exit 0, npm test 34 of 34 pass. verify:ai not re-run this round.
Not checked: Safari, Firefox, a real phone, a screen reader, fonts on macOS or Linux.

Top gaps (named by both critics):
1. Phone header: the seven menu items wrap into a 4 + 3 grid; hero lines break early; the name sits close to the top edge.
2. Hand-drawn parts: text tilts with the outline and reads as misaligned; strokes are thin and the corner overshoots too small; the grey outlines have no tie to the amber marker; hover on chips and notes suggests links.
3. Type: body lines of 95 to 100 characters in the timeline, and text that looks smaller than the reference at the same pixel size (Segoe UI is about 10% narrower than Inter).
4. Page end: stub underline under "hi", footer links without underline, scroll-to-top button outside the column, two right edges for prose.
5. Hero sketch too faint and its labels too small; the arrowhead touches the box edge.
6. Timeline: uneven space below the entries; role lines in mixed case.
Not acted on: fewer menu items on wide screens, edited post titles, a webfont (see Decisions).

Progress note sent: yes, at 10:47, with stills S01, S02, S05, S04, S01L and the two zooms.
Stop check: fails (every dimension below the bar; stills not approved). Time left at 10:44: 2h07.
Next focus: the six gaps above, phone first.

---

## Round 3

Time: 10:44 to 11:03 (+0600), 1h12 into the run
Usage: not measured (no usage reading available in this session)
Focus: the six gaps both round 2 critics named, phone first
Changes: phone menu as one sideways-scrolling row with a fade at the right edge, 12px more space above the name; phone text set with normal wrapping; tilt on outlines only, text level; outline strokes 1.9px with crossing corners; one amber stroke per icon; amber arrow and remark beside the AI and cloud chips; no hover on chips and notes; hero text 19px, timeline text 18px, one 680px measure; section intros in the right column; "Say hello" heading; footer text 14px with underlined links; scroll-to-top hidden from 761px; hero sketch 248px with a filled team box; even spacing below timeline entries; role lines in sentence case; link rows in the link color; stack in three rows.
Stills: cook/stills/r03/ (S01 to S06, L variants, zoom/, states/)
Side by side: cook/compare/r03/ (s01 to s05, hand)

Critic scores (A, B, median). Critic B ran on a different model (opus). Eyeballed by critics, not measured.

| Shot | Layout | Hierarchy | Color | Type | Detail |
|---|---|---|---|---|---|
| s01 hero | 85, 89, 87 | 84, 87, 85.5 | 83, 90, 86.5 | 78, 83, 80.5 | 82, 85, 83.5 |
| s02 timeline | 91, 93, 92 | 87, 89, 88 | 84, 90, 87 | 79, 84, 81.5 | 85, 88, 86.5 |
| s03 page end | 79, 84, 81.5 | 82, 87, 84.5 | 85, 91, 88 | 78, 82, 80 | 78, 84, 81 |
| s04 phone | 72, 82, 77 | 80, 86, 83 | 85, 91, 88 | 79, 85, 82 | 73, 81, 77 |
| s05 full page | 83, 86, 84.5 | 81, 84, 82.5 | 84, 89, 86.5 | 79, 84, 81.5 | 81, 85, 83 |
| hand-drawn parts | 80, 86, 83 | 77, 84, 80.5 | 76, 82, 79 | 75, 76, 75.5 | 75, 77, 76 |

Interaction: 7/10 and 8/10, median 7.5.
Against round 2: higher on every dimension, by 3.5 to 12.5 points. Against round 1: higher on every dimension. Every dimension is below the 99.9 bar; interaction is below 9.
Own score (logged, not decisive): layout 88, hierarchy 86, color 87, type 81, detail 82, interaction 8.

Measured (node cook/harness/measure.mjs, 10:50, cook/compare/r03/measure.txt): phone horizontal overflow 0px; a.entry-link anchors 5; em dashes in landing text 0; link boxes under 24px tall: 0 on desktop, 1 on phone; page height 3302px desktop, 5139px phone; h1 46px, h2 30px, hero body 19px/31.92px, entry body 18px/30.24px, role line 14.5px. Contrast dark: h1 13.79, body 12.81, link 10.88, note body 8.24, chip 13.79. Contrast light: h1 14.66, body 11.43, link 6.9, note body 5.67, chip 14.66.
Build and tests (10:54, on the state after the round 3 stills, logs in cook/compare/r04/): npm run build exit 0, npm test 34 of 34 pass. verify:ai not re-run this round.
Not checked: Safari, Firefox, a real phone, a screen reader, fonts on macOS or Linux.

Top gaps (named by both critics unless marked):
1. Phone: the menu row cuts "Search" at the fade and hides two items with no clear scroll cue; no image on the first screen; the name sits 12px closer to the top than in the reference.
2. Timeline: the role line is almost as bright as the body text, so the left column has three levels where the reference has two.
3. "Say hello": the link row sits at the left edge while the paragraph sits in the right column; the Writing intro and the paragraph leave the left column empty.
4. "How I work": three framed cards are the only boxed element and the heaviest one; icon colors are uneven (B); clean icons inside sketched frames (A).
5. Hand-drawn parts: chips repeat two outline shapes; the remark is set in italic serif and its arrow points at one chip, not the group; the marker underline is a smooth arc that looks like a logo stroke (B); no fill on the recent-work chips.
6. Type: the sans and serif are system fonts and differ from the reference pair.
7. Links: resting underline is dim (A); hover on "Read the case studies" and on post titles is a small color change.
Not acted on: fewer menu items, a webfont (needs a download approval), edited post titles, "All rights reserved" (site config), the marker on fewer headings (user's choice), a shorter Cefalo entry (the three paragraphs are the three items the user ticked).

Progress note sent: yes, at 11:04, with stills S01, S02, S05, S04, S01L and the two zooms.
Stop check: fails (every dimension below the bar; stills not approved). Time left at 11:03: 1h48.
Next focus: the gaps above. Already fixed after the round 3 stills: phone sketch, contact link row, focus color on post rows.

---

## Round 4

Time: 11:03 to 11:23 (+0600), 1h32 into the run
Usage: not measured (no usage reading available in this session)
Focus: the gaps both round 3 critics named
Changes: phone menu cue (fade and chevron) and 12px more space above the name; role line muted; section intros and the contact links at the left edge; "How I work" as timeline rows without outlines, one amber part per icon; three chip outline shapes with varied angles and stroke widths, amber outline and light fill on the AI and cloud chips; remarks in a pen font (system font through local()); longer annotation arrow; flatter, thicker marker underline closer to the word; link color nearer the marker amber with a stronger resting underline; underline on post titles on hover and focus; thicker underline and a longer arrow move on "more" links; no arrows in the Writing link row; 10px more space above the footer rule; hero padding reduced.
Stills: cook/stills/r04/ (S01 to S06, L variants, zoom/, states/)
Side by side: cook/compare/r04/ (s01 to s05, hand)

Critic scores (A, B, median). Critic B ran on a different model (opus). The hand-drawn close-up has a third critic (A, B, C, median). Eyeballed by critics, not measured.

| Shot | Layout | Hierarchy | Color | Type | Detail |
|---|---|---|---|---|---|
| s01 hero | 86, 88, 87 | 84, 85, 84.5 | 88, 87, 87.5 | 80, 85, 82.5 | 82, 82, 82 |
| s02 timeline | 91, 91, 91 | 90, 88, 89 | 90, 90, 90 | 84, 87, 85.5 | 87, 84, 85.5 |
| s03 page end | 85, 89, 87 | 80, 86, 83 | 86, 90, 88 | 82, 83, 82.5 | 78, 81, 79.5 |
| s04 phone | 76, 79, 77.5 | 80, 83, 81.5 | 86, 88, 87 | 82, 85, 83.5 | 72, 76, 74 |
| s05 full page | 83, 87, 85 | 79, 83, 81 | 85, 89, 87 | 81, 83, 82 | 80, 80, 80 |
| hand-drawn parts | 76, 84, 74, 76 | 78, 84, 67, 78 | 80, 85, 72, 80 | 70, 82, 66, 70 | 66, 75, 58, 66 |

Interaction: 8/10 and 7/10, median 7.5.
Against round 3: level on the five page shots (type up 1.5 to 4 points, color up 0.5 to 3 on four shots, page-end layout up 5.5; detail down 1 to 3 on every shot; hierarchy down 1 to 1.5 on four shots). The hand-drawn close-up is lower on four of five dimensions (layout 83 to 76, hierarchy 80.5 to 78, type 75.5 to 70, detail 76 to 66; color 79 to 80). Interaction unchanged. Every dimension is below the 99.9 bar; interaction is below 9. The round did not move the score: its changes to the drawn parts (three outline shapes with loose ends, fill, icons with an amber part) were read as less finished than round 3's.
Own score (written after reading the critics' reports, so not independent; logged, not decisive): layout 87, hierarchy 85, color 88, type 83, detail 80, interaction 7.5.

Measured (node cook/harness/measure.mjs, 11:11, cook/compare/r04/measure.txt): phone horizontal overflow 0px; a.entry-link anchors 5; em dashes in landing text 0; link boxes under 24px tall: 0 on desktop, 1 on phone; page height 3248px desktop, 4792px phone; h1 46px, h2 30px, h3 27px, hero body 19px/31.92px, entry body 18px/30.24px, meta 14px; sketch 248x286 at x=952. Contrast dark: h1 13.79, body 12.81, link 10.12, meta, dates and footer 8.24, chip 13.79. Contrast light: h1 14.66, body 11.43, link 6.9, meta 5.67, chip 14.66. Phone menu: scroll width 603px in a 390px row, page overflow 0.
Build and tests (11:12): npm run build exit 0, npm test 34 of 34 pass. npm run verify:ai exit 1 at 11:13 and again at 11:14 with the old snapshot set aside, both on "Summary count on /". Cause: the preview server had overwritten public/ after the build (see Decisions, 11:17). Not re-run in this round after the fix.
Not checked: Safari, Firefox, a real phone, a screen reader, fonts on macOS or Linux.

Top gaps (named by at least two critics unless marked):
1. Phone: the menu row cuts a word ("Sear") beside the chevron; named the most visible defect by A and B.
2. Phone sketch: "me" and "Telemagic's team" read as one line and the caption touches the box edge; the sketch sits below the links, far from the heading.
3. "How I work": the icons look like stock line icons and do not match the other drawn parts (A, B, C); two of three titles wrap.
4. Chips: loose ends on some outlines read as rendering faults (B, C); plain sans labels inside drawn outlines (A); the amber fill reads as brown (C).
5. The remark is faint and its arrow is a different color (B, C).
6. Amber is on too many things: link rows, six underlines, chips, icons (A, B); the underline under the name reads as a link (B).
7. "Say hello" repeats the hero's four links; the raw email address is much longer than the other items (A, B).
8. Hero and timeline paragraphs have an uneven right edge (A, B); the sketch has less weight than the reference photo (A, B).
9. Hover on "Read the case studies" changes little (A, B); the post focus ring sits close to the next row (B) and a few pixels outside the column (A).
10. Type: system sans and serif differ from the reference pair (A, C).
Not acted on: fewer items in the desktop menu and a current-page marker (site-wide menu), a webfont (needs a download approval), edited post titles, the footer name and "All rights reserved" (site config), the marker on fewer headings (user's choice), a shorter Cefalo entry (the three paragraphs are the three items the user ticked), larger section headings (C; the main reference uses this size), removing the section rules (C; the main reference has them).

Progress note sent: yes, at 11:31, together with the round 5 stills (round 5 was already rendered when the third critic reported).
Stop check: fails (every dimension below the bar; stills not approved). Time left at 11:23: 1h28.
Next focus: gaps 1 to 9 above.

---

## Round 5

Time: 11:23 to 11:36 (+0600), 1h45 into the run
Usage: not measured (no usage reading available in this session)
Focus: gaps 1 to 9 of round 4
Changes: phone header with four menu items and no clipped word (Search and Support in a row above the footer on phones); phone sketch under the heading with labels on two lines; "How I work" icons removed; chip labels in the pen font, chip outlines redrawn without loose ends, amber fill removed; remark, arrow and noted outlines in one pen color; standalone link rows in the text color; "Say hello" with one email link and one sentence; "Older posts" link removed from the home page; normal paragraph wrapping, text measure 716px, line height 1.62; role line one step brighter than the dates; two-stroke underline for "worked" and "hello"; marker highlight behind link text on hover; heavier and brighter sketch lines; hero heading in the lightest display cut of the system serif.
Stills: cook/stills/r05/ (S01 to S06, L variants, zoom/, states/)
Side by side: cook/compare/r05/ (s01 to s05, hand). The hand-drawn side-by-side has three rows from this round (chips, "How I work", hero sketch); rounds 3 and 4 had two.

Critic scores (A, B, median). Critic B ran on a different model (opus). Eyeballed by critics, not measured.

| Shot | Layout | Hierarchy | Color | Type | Detail |
|---|---|---|---|---|---|
| s01 hero | 85, 86, 85.5 | 83, 83, 83 | 88, 86, 87 | 82, 83, 82.5 | 79, 78, 78.5 |
| s02 timeline | 90, 89, 89.5 | 87, 87, 87 | 89, 87, 88 | 83, 82, 82.5 | 85, 84, 84.5 |
| s03 page end | 84, 83, 83.5 | 83, 82, 82.5 | 87, 86, 86.5 | 81, 79, 80 | 78, 79, 78.5 |
| s04 phone | 83, 83, 83 | 84, 83, 83.5 | 88, 86, 87 | 82, 85, 83.5 | 80, 80, 80 |
| s05 full page | 86, 85, 85.5 | 84, 81, 82.5 | 88, 83, 85.5 | 83, 81, 82 | 82, 80, 81 |
| hand-drawn parts | 82, 84, 83 | 82, 82, 82 | 80, 85, 82.5 | 77, 80, 78.5 | 72, 76, 74 |

Interaction: 6/10 and 6/10, median 6. Both critics described the post-row focus defects that the 11:30 fixes removed (arrow on its own line, ring touching the date), so at least part of their reading is of the earlier clips. Both also disliked the new hover highlight ("cuts through the lower half of the letters", "muddy brown block").
Against round 4: level on the five page shots (2092.5 against 2103). The phone shot is up (layout 77.5 to 83, hierarchy 81.5 to 83.5, detail 74 to 80). The hero is down on detail (82 to 78.5) and the page end is down on layout (87 to 83.5), hierarchy, color and type. The hand-drawn close-up is up on every dimension (370 to 400). Interaction is down (7.5 to 6). Every dimension is below the 99.9 bar; interaction is below 9.
Own score (written after reading the critics' reports, so not independent; logged, not decisive): layout 86, hierarchy 83, color 87, type 82, detail 80, interaction 7.

Measured (node cook/harness/measure.mjs, 11:31, cook/compare/r05/measure.txt): phone horizontal overflow 0px; a.entry-link anchors 5; em dashes in landing text 0; page height 3146px desktop, 4842px phone; h1 46px, h2 30px, h3 27px, hero body 19px/30.78px, entry body 18px/29.16px, meta 14px. Contrast dark: h1 13.79, body 12.81, link 10.12, chip 13.79, post date and footer 8.24. The script cannot parse the role line's color-mix value (it prints 1.27); by hand it is about 10.5, not script-measured. "Link boxes under 24px tall" prints 2 on desktop, which are the two phone-only links that are hidden there, and 1 on phone, not identified.
Build and tests (11:33): npm run build exit 0; npm test 34 of 34 pass; npm run verify:ai exit 1 against the old snapshot in .tools/ai-baseline ("HTML changed outside allowed metadata: /", expected because the snapshot predates the new home page) and exit 0 with the snapshot set aside ("Verified 161 Markdown documents"). The snapshot was put back unchanged.
Checked by eye: desktop hero, stack (dark and light), "How I work", page end, phone first screen, phone stack, contact and the phone-only link row, tablet hero at 820px, hover and focus states, "How I work" with motion on.
Not checked: Safari, Firefox, a real phone, a screen reader, fonts on macOS or Linux.

Top gaps (named by both critics unless marked):
1. Hero sketch: the filled box reads as a UI card; the three people are clean icons next to wobbly lines; a stray mark at the box's top-left corner; "me" looks off centre; labels are small and faint (A). A names it the weakest part.
2. Marker underline on all six headings reads as a rule, not a few touches; B names it the weakest part. Two stroke styles in one view (B); the double stroke is heavy (A).
3. Hover highlight on "Read the case studies" covers the lower half of the letters.
4. Writing: the "All writing" row sits about 60px below the list with no arrow and looks detached; post titles mix sentence case and title case (published titles, not edited).
5. Text lines run 88 to 95 characters against about 76 in the reference.
6. "Say hello": the second sentence is the smallest text on the page; the footer name differs from the header name (site config).
7. Phone: the sketch pushes the first paragraph down; the four menu items stop short of the right edge (A); Search, Resume and Support have no cue in the header (B).
8. Desktop menu: seven items, no current-page marker (site-wide menu, not acted on).
9. Chips: small overshoots at two corners read as faults (B); only the outline color marks the noted group (A).
10. Type: the system sans differs from the reference face (needs a download approval).

Progress note sent: stills at 11:31; scores with the round 6 note.
Stop check: fails (every dimension below the bar; stills not approved). Time left at 11:36: 1h15.
Next focus: gaps 1 to 7 and 9.

---

## Round 6

Time: 11:36 to 11:51 (+0600)
Usage: not measured (no usage reading available in this session)
Focus: gaps 1 to 7 and 9 of round 5
Changes: hero sketch redrawn with one pen style, no fill, a taller box that lines up with the link row; marker underline on three headings instead of six, one stroke shape; hover shows a marker line under the link text; "All writing" with an arrow, directly under the post list; text measure 650px; "Say hello" second sentence at body size; phone menu spread across the row and tighter hero spacing on phones; closed chip outlines; post dates 14px.
Stills: cook/stills/r06/ (S01 to S06, L variants, zoom/, states/)
Side by side: cook/compare/r06/ (s01 to s05, hand with three rows as in round 5)

Critic scores (A, B, median). Critic B ran on a different model (opus). Eyeballed by critics, not measured.

| Shot | Layout | Hierarchy | Color | Type | Detail |
|---|---|---|---|---|---|
| s01 hero | 88, 86, 87 | 85, 84, 84.5 | 86, 88, 87 | 87, 86, 86.5 | 83, 83, 83 |
| s02 timeline | 92, 90, 91 | 89, 87, 88 | 87, 89, 88 | 89, 88, 88.5 | 87, 86, 86.5 |
| s03 page end | 86, 85, 85.5 | 84, 83, 83.5 | 81, 87, 84 | 83, 82, 82.5 | 79, 79, 79 |
| s04 phone | 80, 79, 79.5 | 82, 81, 81.5 | 86, 85, 85.5 | 85, 85, 85 | 79, 78, 78.5 |
| s05 full page | 85, 84, 84.5 | 84, 81, 82.5 | 85, 87, 86 | 81, 81, 81 | 81, 82, 81.5 |
| hand-drawn parts | 82, 84, 83 | 80, 85, 82.5 | 84, 86, 85 | 76, 80, 78 | 72, 77, 74.5 |

Interaction: 7/10 and 8/10, median 7.5.
Sum of medians: five page shots 2110 of 2500 (round 5: 2092.5, round 4: 2103, round 3: 2098); phone shot 410 of 500 (round 5: 417); hand-drawn close-up 403 of 500 (round 5: 400). Every dimension is below the 99.9 bar; interaction is below 9.
Own score: not written for this round.

Measured (node cook/harness/measure.mjs, 11:44, cook/compare/r06/measure.txt): phone horizontal overflow 0px; a.entry-link anchors 5; em dashes in landing text 0; page height 3187px desktop, 4808px phone; h1 46px, h2 30px, h3 27px, hero body 19px/30.78px, entry body 18px/29.16px, meta 14px. Contrast dark: h1 13.79, body 12.81, link 10.12, chip 13.79, post date and footer 8.24. Contrast light: h1 14.66, body 11.43, link 6.9, chip 14.66, post date and footer 5.67. The role line's contrast is not script-measured (the script cannot parse its color-mix value). "Link boxes under 24px tall": 2 on desktop (the two phone-only links, hidden there), 0 on phone.
Build and tests (11:45): npm run build exit 0; npm test 34 of 34 pass; npm run verify:ai exit 1 against the old snapshot in .tools/ai-baseline ("HTML changed outside allowed metadata: /", expected) and exit 0 with the snapshot set aside ("Verified 161 Markdown documents"). The snapshot was put back unchanged. public/index.html has 1 ai-summary tag and no live-reload script.
Checked by eye: desktop hero (dark and light), timeline, chips (dark and light), Writing and "Say hello" blocks, hover and focus states, phone first screen, phone Writing and "Say hello", tablet hero at 820px, light full page, phone full page.
Checked with motion on: first screen (hero and start of the timeline) fully visible.
Not checked: Safari, Firefox, a real phone, a screen reader, fonts on macOS or Linux.

Against round 5: the hero and the timeline are up (hero 416.5 to 428 of 500, timeline 431.5 to 442), the page end and the full page are level, the phone shot is down (417 to 410; layout 83 to 79.5). Interaction is back at 7.5 (round 5: 6).

Top gaps (named by both critics unless marked):
1. Desktop menu: seven items, no current-page marker (site-wide menu, not acted on).
2. Hero: about 50px between the text and the sketch against about 95px in the reference; the three people still read as clean icons inside a drawn box; the arrow leaves the oval like the tail of a speech bubble (B).
3. Link styles: amber links inside sentences next to text-colored link rows; "All writing" and "Java Learning Atlas" side by side in two styles.
4. The underline on three of six headings has no visible rule. Both: hero only, or every heading.
5. Phone: four menu items with no cue for the other three, the last one at the edge; the sketch pushes the text down; "me" and "Telemagic's team" are cramped.
6. The chips in a handwriting face plus the remark are the densest drawn area; both want the sans for chip text, and A names the block the weakest area. Not acted on: round 4 critics asked for drawn labels.
7. Post titles mix cases (published titles, not edited); footer name and legal links (site config).
8. The 3px hover line is heavier than other lines (A) and differs from the 1px line on post titles (B).
9. B only: body text is warmer than the reference's; the Cefalo entry is twice as tall as the others (the three items the user ticked).
10. A only: the text column stops about 60px short of the rules (the opposite of round 5's finding).

Progress note sent: stills at 11:46; scores with the round 7 note.
Stop check: fails (every dimension below the bar; stills not approved). Time left at 11:51: about 1h.
Next focus: gaps 2, 3, 4, 5 and 8.

---

## Round 7

Time: 11:51 to 12:03 and 12:38 to 12:42 (+0600). The session was down from about 12:03 to 12:38.
Usage: not measured (no usage reading available in this session)
Focus: gaps 2, 3, 4, 5 and 8 of round 6
Changes: stick figures in the hero sketch, larger in the tall layout; arrow from the middle of the oval; sketch 232px wide with a 64px gap to the text; one link style (text color with an amber underline, the link with the arrow in the link color); marker underline on every section heading again; 2px hover line; phone menu left-aligned again; phone sketch 17 units shorter.
Stills: cook/stills/r07/ (S01 to S06, L variants, zoom/, states/)
Side by side: cook/compare/r07/ (s01 to s05, hand with three rows as in rounds 5 and 6)

Critic scores (A, B, C, median of three). Critic B ran on a different model (opus). Critic C was added because A and B differed by up to 18 points. Eyeballed by critics, not measured.

| Shot | Layout | Hierarchy | Color | Type | Detail |
|---|---|---|---|---|---|
| s01 hero | 78, 88, 86, 86 | 76, 86, 84, 84 | 80, 88, 88, 88 | 78, 82, 82, 82 | 72, 84, 80, 80 |
| s02 timeline | 88, 92, 90, 90 | 84, 88, 87, 87 | 82, 89, 86, 86 | 82, 83, 85, 83 | 82, 86, 86, 86 |
| s03 page end | 80, 86, 85, 85 | 74, 84, 84, 84 | 76, 87, 86, 86 | 74, 80, 80, 80 | 72, 80, 80, 80 |
| s04 phone | 66, 84, 82, 82 | 72, 85, 83, 83 | 80, 88, 88, 88 | 76, 82, 83, 82 | 68, 80, 79, 79 |
| s05 full page | 80, 87, 84, 84 | 76, 83, 82, 82 | 74, 88, 86, 86 | 76, 82, 80, 80 | 74, 83, 80, 80 |
| hand-drawn parts | 70, 85, 82, 82 | 70, 84, 80, 80 | 72, 86, 78, 78 | 66, 80, 76, 76 | 60, 78, 70, 70 |

Interaction: 7/10, 7/10 and 8/10, median 7.
Sum of medians: five page shots 2093 of 2500 (round 6: 2110, round 5: 2092.5, round 4: 2103, round 3: 2098); phone shot 414 of 500 (round 6: 410, round 5: 417); hand-drawn close-up 386 of 500 (round 6: 403, round 5: 400). Every dimension is below the 99.9 bar; interaction is below 9.
Own score: not written for this round.

Measured (node cook/harness/measure.mjs, 11:58, cook/compare/r07/measure.txt): phone horizontal overflow 0px; a.entry-link anchors 5; em dashes in landing text 0; page height 3187px desktop, 4791px phone; h1 46px, h2 30px, h3 27px, hero body 19px/30.78px, entry body 18px/29.16px, meta 14px. Contrast dark: h1 13.79, body 12.81, link in a sentence 12.81 (now the text color), chip 13.79, post date and footer 8.24. Contrast light: link in a sentence 11.43. The contrast of the amber main links was not measured in this round (the script reads a link inside a sentence); the amber values are unchanged from round 6, where they measured 10.12 dark and 6.9 light. The role line's contrast is not script-measured. "Link boxes under 24px tall": 2 on desktop (the two phone-only links, hidden there), 0 on phone.
Build and tests (11:59, on the round 7 state): npm run build exit 0; npm test 34 of 34 pass; npm run verify:ai exit 1 against the old snapshot in .tools/ai-baseline ("HTML changed outside allowed metadata: /", expected) and exit 0 with the snapshot set aside ("Verified 161 Markdown documents"). The snapshot was put back unchanged. public/index.html has 5 entry-link anchors, 6 marker underlines and no live-reload script. Logs: cook/compare/r07/build.log, test.log, verify-with-snapshot.log, verify-snapshot-aside.log.
Checked by eye: desktop hero close-up (dark and light), tablet hero at 820px, Writing block, "Say hello" block, chips and "How I work" (in the hand-drawn side-by-side), hover on the hero link and on a post row, focus on a post row, phone first screen.
Not checked by eye in this round: the light full page, focus on the hero link, the motion-on still (all rendered, in cook/stills/r07/).
Not checked: Safari, Firefox, a real phone, a screen reader, fonts on macOS or Linux.

Against round 6 (sum of the five medians per shot, of 500): s01 hero 428 to 420; s02 timeline 442 to 432; s03 page end 414.5 to 415; s04 phone 410 to 414; s05 full page 415.5 to 412; hand-drawn parts 403 to 386. By these medians round 7 is lower than round 6 on the hero, the timeline, the full page and the hand-drawn close-up, level on the page end and higher on the phone shot. The five-shot difference (17 of 2500) is smaller than the spread between this round's critics (up to 18 points on one dimension), and the panels differ (two critics in round 6, three in round 7), so the order of the two rounds is not certain. Per critic, five page shots: critic B, the same model in both rounds, gave round 6 2106 and round 7 2125; the default-model critics gave round 6 2114 (A) and round 7 1920 (A) and 2096 (C).

Top gaps (named by critics A and B unless marked; C agrees on 1 to 7 and 10):
1. Desktop menu: seven items, no current-page marker (site-wide menu, not acted on).
2. Six marker underlines on one page read as a pattern, not a few touches. A: they share color and form with the link underlines. B: the rule changes between a last word, two words and a whole heading. Both: keep it on the hero, or on one or two headings. This is the opposite of the round 6 critics, who said three of six had no visible rule.
3. Link styles are still more than one: text-colored links in sentences, amber links with an arrow, the larger amber email address. B: the 1px underline on the text-colored links is faint, so they barely read as links.
4. Phone: the sketch pushes the first paragraph about 45px lower than in the reference; "me" is close to "Telemagic's team"; "forward deployed" is tight against the arrow; the four menu items are packed to the left with no cue for the other three. Both now ask for the items to be spread across the row, the opposite of the round 6 critics.
5. The body sans is the Windows system font where the reference loads a webfont. B names this the weakest area. Not acted on: a webfont needs a download approval.
6. Writing: post titles mix cases, one has a spaced hyphen and one wraps to two lines (published titles, not edited). Footer: the name differs from the header, "All rights reserved", legal links (site config).
7. Hero sketch (A and C name it the weakest area): outline only with small labels; the figures sit in the upper half of the box and the lower half is empty; the box is close to a straight rectangle (A), with square corners that do not match the chips (B).
8. Chips: technology names in the pen font are slower to read. A asks for a fill on the three noted chips and more wobble; B asks for one chip height and sans text.
9. The Cefalo entry is about three times as tall as the other two entries (A; these are the three items the user ticked). Role and dates in the left column are small and dim (both).
10. Hover on "Read the case studies" only thickens an underline that is already amber; the focus ring on the hero link is taller than the text (both).
11. C adds: the chip outlines differ in stroke weight; the heading underline is the same path each time, so it reads as a repeated asset; the hero links look only text-height on the phone (measured: every link box on the phone is at least 24px tall, and the link rows have a 44px minimum height).
12. A only: amber marks both decoration and links; four different row layouts across the sections. B only: the marker underline and the pen lines have different stroke widths; the "How I work" rows are looser than the rows of the other sections.

Progress note sent: stills at 12:00, before the scores; the scores are in the final report.
Stop check: fails (every dimension below the bar; stills not approved by the user). The hard cap applies: no further round. What is below the bar is listed above and in the final report.
