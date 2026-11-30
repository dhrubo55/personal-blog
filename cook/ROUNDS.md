# Cook ledger: mohibul.me landing page (run 2)

Started: 2026-11-30 13:02 +0600
Time: floor none | cap 3h (stop by 16:02)
Bar: layout 99 | hierarchy 99 | color 99 | typography 99 | detail 99 | motion 9/10
Calibration offset: none yet
Usage: not readable
Gate: stills approved [no, sent after round 10] | final render [n/a, the deliverable is the built page]
Best so far: round 8 by median sum (2927.5 of 4500); rounds 9 and 10 within the critics' spread. Working tree is the round 10 state.

## Decisions

- 13:00 Archived the earlier session's run and its site files to `cook-archive/2026-11-30-prior-session/`, because the user said to disregard that page. Nothing deleted.
- 13:10 Fonts load from Google Fonts at runtime, because the user asked to "refer from online" instead of downloading.
- 13:10 Font families must differ from msar's set so the type is not copied 1:1.
- 13:10 Light theme paper is a cool off-white, because beige is on the ban list and the user did not ask for cream.
- 13:10 `/page/N/` keeps the old post list; page 1 becomes the landing page, because the Markdown-twin build and verify treat the home page as a paginated list.
- 13:45 Body face Shantell Sans 400/500 (upright, informal) replaces Kalam, because critics read Kalam as a slanted scrawl at body size and it is not in msar's set.
- 13:45 Light theme is graph paper (#fbfbf8 with a 28px blue-grey grid), not cream, because beige is banned.
- 13:50 Renamed and redrew every element critics flagged as a one-to-one copy of msar: no annotation arrow beside the name, a drawn box instead of a highlighter, no meta line, "the short version", tool groups as coloured column labels, a three-panel strip instead of sticky notes and a loop, "let's talk", "one page, as a PDF", "beyond the blog".
- 14:12 The role line keeps "forward deployed engineer" because it is Mohibul's real title and the user asked for it; the emphasis is set in the display face instead of a highlight or box, so the device differs from the reference.
- 14:12 Process section rewritten as one ticket's route (read the report, follow the logs, reproduce it, fix the cause, write it up), because the three-step copy paraphrased the reference.
- 14:25 Hero reduced to name, one plain role sentence, lead and the "lately" flow figure. Removed the greeting line, the note beside the name, the emphasised role phrase and the arrow note, because round 4 critics read that sequence as the reference's hero step by step. "Forward deployed engineer" stays in the sentence as plain text.
- 14:36 Tool chips under coloured labels replaced by a three-layer stack (front end, back end, cloud and AI), because critic A matched the chip device to the reference; the stack also matches how the work is split.
- 14:45 "beyond the blog" becomes a ruled index card without icons, and the process link moves from the centre to the left, because critic A matched both to reference devices.
- 14:45 Phone menu wraps to two rows instead of scrolling with a fade, because both critics in rounds 5 and 6 read the clipped "Search" as a bug. Round 1 critics disliked a wrapped menu, but that wrap included the logo row; this one is the menu alone.
- 14:50 Round 7 copy flags fixed: the about link moves into the prose as "the long version", light highlighter coral, toggle without a circle, one-stroke heading underline. The "tickets on a string" flag is not acted on; see the round 7 entry.
- 14:50 Doodles get a second offset sketch pass through an SVG filter, not new hand-drawn paths, because the 16:02 cap leaves no time to redraw 20 icons.
- 15:00 Section headings keep an underline, now with a hand loop, because an underline under a heading is a common hand-drawn mark and the 16:02 cap leaves no time to design and test a new heading device across six sections. Logged as contested.
- 15:00 The light theme stays cool, not cream: a dot grid with grain answers "spreadsheet" without moving toward beige.
- 14:25 Chips, writing rows, contact cards and route cards draw their border, fill and shadow on a pseudo-element through the rough SVG filter, because critics read crisp CSS borders as UI, not drawing.
- 17:20 The user asked after the run: "push the changes in a seprate branch so that i can continue working from another device". This replaces intake answer 10 (no push) for this push only. Pushed to `landing-page-revamp`. The repository is public, so `cook/refs/`, `cook/stills/`, `cook/compare/`, `cook/scratch/`, `cook/refs-check.jpg`, `cook-archive/` and `.hallmark/` stay on the first machine. On another device, re-capture the references with `cook/harness/shoot.mjs` and re-render stills with `cook/harness/stills.mjs` before the next round.

## User feedback inbox

- 13:02 "Disregard already generated landing page in another session" | intake | done, archived
- 13:02 "1.b" (msar hand-drawn look on kiriti's timeline) | all rounds | open

---

## Round 1 (13:02 to 13:31)

Focus: first full build of the page on kiriti's timeline structure with msar's hand-drawn look.
Changed: new `layouts/index.html` (page 1 is the landing page, `/page/N/` keeps the post list), `layouts/_partials/landing/{page,doodle,mark}.html`, `data/landing.yml`, `assets/css/pages/landing.css`, landing-only font and CSS links in `extend_head.html`. Fixed: Hugo range context in jobs, PaperMod `.list` background winning over the page background, tilts lost to `transform` animations (moved to `rotate`), loop arrow draw range, footer mask.

Measured (commands produced these):
- Console errors 0 on all 9 shots. scrollWidth equals clientWidth at 1280 and 390 (no horizontal overflow). All 4 font families report loaded.
- Colour, 4x4 grid HSV vs reference (`cook/compare/r01/measure.txt`): S01 sat mean +0.03, bri mean +0.00. S04 worst sat -0.27, worst bri -0.40 (cards paler than msar's notes). S09 sat mean -0.06, bri mean -0.02. S03 and S08 differ by design (kiriti is the structure reference only).
- `npm run build` exit 0 (161 Markdown routes). `npm test` first run exit 1: two fixture tests failed because `resources.Get "css/pages/landing.css" | minify` gets nil in the fixture site. Guarded with `with resources.Get` first; rerun exit 0, 34 pass, 0 fail.

Critics (A opus, B sonnet; median of two = mean). layout / hierarchy / color / type / detail:
- S01 80 / 80 / 78 / 74 / 60.5
- S02 73 / 74 / 77 / 69 / 55
- S03 71 / 72 / 77 / 71 / 62
- S04 80 / 76 / 68 / 71 / 69
- S05 72 / 73 / 74 / 67 / 61
- S06 73 / 76 / 75 / 71 / 62
- S07 69 / 74 / 78 / 74 / 58
- S08 69 / 72 / 76 / 70 / 62.5
- S09 80 / 78 / 60 / 74 / 59.5
Own score: not logged as decisive (about 70s).

Gaps both critics named:
1. Detail density: 0 to 1 doodles per section; msar frames carry 4 to 8 plus scratch texture. Some doodles copy msar's subjects in the same slots (coffee cup with steam, paper plane with dashed trail, magnifier and rocket on the notes, the "repeat" loop caption, the link row with icon, leader and arrow).
2. Body type: Patrick Hand reads as a thin condensed sans at review size. Titles in the two writing columns use different faces. Five typefaces in total (signature script is the fifth).
3. Light theme: cool grey reads as a default UI theme, not paper. Mint highlighter too pale.
4. Timeline: no rule closing the last row, intro to first item gap about 20px, sub-item text small and low contrast.
5. Notes: pastels near white, card 3 title orphans "it", loop arrowhead detached.
6. Mobile: nav wraps to two rows, aside note collides with the name swoosh, scroll-to-top button covers text, sub-item text indented behind the icon gutter.
7. Underline under section titles: descenders cross it; stray dash fragments under "writing & other things".

Next focus (Round 2): detail density with original doodles tied to the work (Erlang state machine, call waveform, headset, braces, log page, pulse monitor), body face swap, light theme paper, timeline spacing, mobile header.

Weakest dimension: detail density, S02 (55).

---

## Round 2 (13:31 to 13:50)

Focus: detail density (weakest in round 1), body face, light theme paper, timeline spacing, mobile header.
Changed: 25 original doodles tied to the work (call phone, cloud, transcript, layers, database, magnifier, headset, logs, pulse, waveform, Erlang state sketch). Per-section margin doodles (`landing/decor.html`) that draw on scroll and bob slowly. Dot-grid and scratch texture on the dark page, graph-paper grid on the light page. Body face Kalam (round 2 first pass). Timeline closing rule, larger sub-item text, intro gap. Mobile menu scrolls sideways instead of wrapping; scroll-to-top hidden on phones. `<wbr>` after semicolons in "Chaos;Code;Clarity". Fixed stray dash fragments: `vector-effect: non-scaling-stroke` breaks `pathLength` dashes on stretched SVGs, so stretched marks are excluded.

Measured:
- Console errors 0 on all 9 shots. scrollWidth equals clientWidth at 1280 and 390.
- Colour (`cook/compare/r02/measure.txt`): S04 sat mean +0.021 (round 1 -0.047). S09 sat worst -0.090 (round 1 -0.135).

Critics (A opus, B sonnet; median of two). The round 2 prompt was harsher and asked critics to flag one-to-one copies, so these numbers are not comparable with round 1. layout / hierarchy / color / type / detail:
- S01 71 / 72 / 66 / 64 / 51
- S02 66 / 68 / 66 / 58.5 / 47
- S03 71 / 67 / 63 / 57 / 46
- S04 70 / 70 / 72 / 63 / 56
- S05 69 / 63 / 66 / 60 / 49
- S06 68 / 68 / 63 / 65 / 46
- S07 61 / 70 / 66 / 64 / 44.5
- S08 65 / 65 / 63 / 59 / 40
- S09 72 / 73 / 60 / 65 / 50

Gaps both critics named:
1. Kalam slants and reads as a fast scrawl at body size.
2. One-to-one copies of the style reference: annotation arrow beside the name, highlighter on the role, the meta line, "a bit about me", the dash labels in front of tool groups, the braces doodle, sticky notes with a repeat loop, "say hi!", "the printable version", "around here".
3. Detail density still the weakest dimension.
4. Mobile nav clipped with no hint that it scrolls; mobile "lately" row cramped.
5. Contact cards read as generic grey boxes.
6. Light theme reads as a screen, not paper: needs grain, darker secondary ink, doodle strokes of at least 2px.
7. Link subtitles in the writing tiles too small.

Found while fixing: class margins never applied, because `.landing p` (0,1,1) beat every single-class margin rule. Reset moved to `.landing :where(p, h1, h2, h3, h4, figure)`.

Next focus (Round 3): remove the copies, upright body face, process section without sticky notes, contact tints, mobile nav fade, light theme ink.

Weakest dimension: detail density, S08 (40).

---

## Round 3 (13:50 to 14:06)

Focus: remove what round 2 critics named as copies of the style reference; upright body face; process section without sticky notes.
Changed: body face Shantell Sans with sizes retuned. Hero: meta line removed, arrow removed from the aside, drawn box around the role phrase. Margin doodles on new subjects (plug, gear, key, Erlang processes, check list, at sign, pencil). Tools as three coloured columns without dash labels. Process as a three-panel strip with caption boxes, rough SVG frame filter and halftone corners. Contact cards tinted per card with 40px icons. Phone menu fades at the right edge; phone "lately" flow in rows. Light theme: darker secondary ink, more grain. Link subtitles in the body face at 15px. Dead CSS for cards, tape, loop and meta removed. The Hugo dev server had stuck on a stale error from a sed temp file; a standalone `hugo` build passed, so the server was restarted.

Measured:
- Console errors 0 on all 9 shots. scrollWidth equals clientWidth at 1280 and 390.
- Colour (`cook/compare/r03/measure.txt`): S04 bri mean -0.167, worst -0.574 (dark panels against the reference's bright notes). S09 sat worst -0.124 (round 2 -0.090).

Critics (A opus, B sonnet; same prompt as round 2; median of two). layout / hierarchy / color / type / detail:
- S01 66 / 70 / 65 / 66 / 46
- S02 69 / 67 / 66 / 64 / 46
- S03 77 / 70 / 67 / 66 / 49
- S04 65 / 64 / 59 / 63 / 48
- S05 71 / 69 / 66 / 63 / 47
- S06 69 / 68 / 67 / 66 / 48
- S07 64 / 69 / 64 / 64 / 40
- S08 74 / 69 / 63 / 62 / 41
- S09 67 / 71 / 57 / 66 / 43
Against round 2: layout up on S03 (+6) and S08 (+9); detail down on most shots; S04 colour down 13 (panels darker than the old notes).

Gaps critics named:
1. Critic A, checked against R04 and confirmed: the three process steps and their wording paraphrase the reference's three sticky notes ("No hand-offs, no ... ticket", "Frontend, backend, ... it goes to production"). The highlighted phrase "forward deployed engineer" and the blue wavy link underline repeat the reference's hero devices.
2. Detail density still weakest: doodles small, uniform and clustered top right; phones show almost none.
3. Doodles read as an icon set (even stroke).
4. "what I work in" smaller than its group labels; writing tile titles wrap; contact heading larger than the other section heads; empty band under the contact cards.
5. Light theme: doodles pale, box border muddy.
Rejected: critic B said there are no rules between jobs (S03 shows one job in frame; the rules exist) and that the nav is a system sans (it is Shantell Sans).

Next focus (Round 4): replace the process device and copy, change link and emphasis devices, larger faint margin doodles, hand wobble on doodles, more doodles on phones.

Weakest dimension: detail density, S07 (40).

---

## Round 4 (14:06 to 14:20)

Focus: replace the process device and copy that critic A matched to the reference; change link and emphasis devices; larger faint margin doodles; hand wobble on doodles; more doodles on phones.
Changed: process is a five-stop ticket route with a drawn line, tinted round nodes and captions. Links use a marker band under the text instead of a wavy underline. The role phrase is set in the display face in amber (no box). One large faint doodle in the hero, about and contact sections. Wobble filter on every doodle. Writing links as full-width rows. One heading scale for every section. Light theme strokes 25% heavier and full-strength decor. Phones keep two or three doodles per section. Removed the rocket, cup, plane, pulse, braces and quote doodles and the curl, loop, trail and box marks.

Measured:
- Console errors 0 on all 9 shots. scrollWidth equals clientWidth at 1280 and 390.
- Colour (`cook/compare/r04/measure.txt`): S04 bri mean -0.186 (dark route against the reference's bright notes). S09 sat worst -0.108.
- `npm run build` exit 0 (161 Markdown routes). `npm test` 34 pass, 0 fail.

Critics (A opus, B sonnet; same prompt as rounds 2 and 3; median of two). layout / hierarchy / color / type / detail:
- S01 67 / 67 / 67 / 65 / 50.5
- S02 70 / 72 / 67 / 68 / 53
- S03 78 / 73 / 66 / 69 / 52
- S04 59 / 66 / 60 / 64 / 40
- S05 71 / 69 / 69 / 67 / 50
- S06 70 / 69 / 70 / 68 / 51
- S07 66 / 69 / 67 / 68 / 47
- S08 71 / 69 / 66 / 68 / 48
- S09 67 / 67.5 / 59 / 65 / 46
Against round 3: detail up on 8 of 9 shots (S08 +7, S07 +7); S04 layout -6 and detail -8 (the route reads sparse).

Gaps critics named:
1. Hero still follows the reference's hero in order: greeting line, note beside the name, emphasised role phrase, arrow note.
2. Route reads as a product stepper; captions small; empty band under the stops.
3. Doodles still read as an icon set.
4. Chips, writing rows and contact cards have crisp CSS borders.
5. Light theme lacks grain and depth; large doodles pale.
6. The same red underline under every section heading.
7. Phone: the work checklist doodle touches the heading; phone doodles sit along the right edge.

Next focus (Round 5): hero rework, route as ticket cards, rough borders, light theme grain and vignette, heading underline colours, phone doodle positions.

Weakest dimension: detail density, S04 (40).

---

## Round 5 (14:20 to 14:33)

Focus: round 4 gaps 1 to 7, with the hero first.
Changed: gutter doodles beside the 1072px column on screens 1240px and wider. Hero: greeting line, side note, emphasis and arrow note removed; one role sentence capped at 640px so it clears the headset doodle. Route stops are tinted ticket cards with the node on the top edge and a dashed tear line under each title; on tablets and phones the node overlaps the card's left edge. Rough drawn borders on chips, writing rows, contact cards and route cards. Vignette layer on both themes; light theme grain opacity .2 to .3. Heading underlines blue (about), coral (work, contact), mint (process), amber (writing). Phone: work checklist moved above the heading, hero plug moved off the role line.

Measured:
- Console errors 0 on all 9 shots. scrollWidth equals clientWidth at 1280 and 390.
- Colour (`cook/compare/r05/measure.txt`): S04 bri mean -0.165 (round 4 -0.186). S09 sat worst -0.155 (round 4 -0.108).

Critics (A opus, B sonnet; same prompt as rounds 2 to 4; median of two). layout / hierarchy / color / type / detail:
- S01 66 / 72 / 62 / 64 / 49
- S02 67 / 70 / 66 / 62 / 50
- S03 71 / 68 / 60 / 62 / 44
- S04 65 / 68 / 59 / 62 / 47
- S05 69 / 71 / 65 / 62 / 49
- S06 63 / 68 / 63 / 63 / 48
- S07 61.5 / 66 / 63 / 63.5 / 42.5
- S08 67 / 66 / 60 / 63 / 37.5
- S09 66 / 72 / 62.5 / 64 / 48.5
Against round 4: S04 layout +6 and detail +7 (ticket cards). Most other cells down 1 to 8; critic A scored S03 layout 62 against 78 in round 4 with the same timeline on screen, so part of the drop is critic spread, not a change in the page.

Gaps critics named:
1. Critic A: the tool chips grouped under coloured labels repeat the reference's device. The blue band under "Cefalo" matches the reference's blue underline under its own Cefalo link.
2. Both: phone nav shows Work to About with no visible cue that Search, Resume and Support exist. Verified in the browser: `#menu` was 331px wide on a 375px screen, so Search sat outside the box and the fade fell on About.
3. Both: phone doodles sit along the right edge; the phone work section has almost none (S08 detail 37.5).
4. Both: route cards are uniform in size; captions small and centred.
5. Critic A: doodles still read as a stock icon set; the same doodle subjects recur in every section.
Rejected: critic B said the body face is monospace (it is Shantell Sans) and that there are no rules between jobs (one job is in frame; the rules exist).

Next focus (Round 6): replace the chips, hero link colour, phone nav width, phone work doodles, aligned tear lines.

Weakest dimension: detail density, S08 (37.5).

---

## Round 6 (14:33 to 14:41)

Focus: round 5 gaps 1 to 4.
Changed: the tools block is a three-layer stack (front end over back end over cloud and AI), each layer a rough-bordered tinted slab offset to the right, with items separated by coloured dots; data regrouped by layer and the heading is "the stack, top to bottom". Hero link band mint instead of blue. Ticket cards get punch notches at both ends of the tear line; titles at 23px so the tear lines align. Phone menu spans the full width (`width: 100vw`) so Search shows at the fade. Phone work section gets a squiggle and a spark beside the company column; phone about, writing and contact doodles move to the left or middle.

Measured:
- Console errors 0 on all 9 shots. scrollWidth equals clientWidth at 1280 (7 shots) and 390 (2 shots).
- Phone menu in the browser at 375px: `#menu` 0 to 375px (was 0 to 331px), document scrollWidth 375.
- `npm run build` exit 0 (161 Markdown routes). `npm test` 34 pass, 0 fail.

Critics (A opus, B sonnet; same prompt; median of two). layout / hierarchy / color / type / detail:
- S01 66 / 70 / 67 / 67 / 51
- S02 63 / 66 / 66 / 65 / 50
- S03 76 / 73 / 67 / 67 / 50
- S04 63 / 65 / 61 / 63 / 47
- S05 69 / 68 / 64 / 66 / 51
- S06 67 / 68 / 64 / 67 / 52
- S07 60 / 62 / 66 / 67 / 46
- S08 71 / 71 / 66 / 69 / 47
- S09 66 / 70 / 58 / 67 / 48
Against round 5: S08 detail +9.5, S03 detail +6 and layout +5, S07 detail +3.5; S02 layout -4 (critic B read the stack as UI bars).

Gaps critics named:
1. Critic A: "beyond the blog" (icon, title, subtitle rows ending in Resume) and the two-column posts and links split mirror the reference's link list; the centred arrow link under the tickets mirrors the reference's centred call to action.
2. Both: the phone menu fade clips "Search", which reads as a bug.
3. Both: tickets still uniform and centred; the hero has no colour accent beyond the swoosh; phone doodles still along the right edge.
4. Critic A: phone checklist doodle touches the screen edge; the squiggle touches "FDE with".
5. Both: doodles read as a stock icon set; the same subjects repeat across sections.
Not changed: the two-column split of posts and links stays, because it is the structure the user's blog needs (latest posts beside the site's other destinations).

Next focus (Round 7): detail density and the copies in gap 1.

Weakest dimension: detail density, S07 (46).

---

## Round 7 (14:41 to 14:48)

Focus: detail density (weakest in every round) and the copies critic A named in round 6.
Changed: hero lead marks "Gemini on Google Cloud" with a marker band (mint on dark, yellow on light). Tickets: whole cards tilt, heights staggered by up to 10px, fills 15%, captions left-aligned; on tablets and phones they stay straight. Doodle wobble filter scale 2.2 to 2.8. "beyond the blog" is one ruled index card with a red margin line and coloured titles, no icons. Process link left-aligned. Phone menu wraps to two rows. Phone: one more hero doodle between the lead and the flow; work checklist 20px from the edge; squiggle beside the company name.

Measured:
- Console errors 0 on all 9 shots. scrollWidth equals clientWidth at 1280 (7 shots) and 390 (2 shots).
- Colour (`cook/compare/r07/measure.txt`): S04 bri mean -0.156 (round 6 not recorded here; round 5 -0.165). S09 sat worst -0.155.

Critics (A opus, B sonnet; same prompt; median of two). layout / hierarchy / color / type / detail:
- S01 67 / 67 / 65 / 67 / 53
- S02 64 / 67 / 61.5 / 66 / 47
- S03 76 / 68 / 65 / 67 / 51
- S04 70 / 71 / 62 / 68 / 57
- S05 69 / 64 / 62 / 64 / 50
- S06 68 / 69 / 63 / 65 / 53
- S07 60 / 64 / 64 / 66 / 46
- S08 73 / 67 / 63 / 65 / 46
- S09 67 / 69 / 61 / 68 / 51
Against round 6: S04 detail +10 and layout +7; S02 detail -3 and color -4.5; S05 hierarchy -4.

Gaps critics named:
1. Critic A, copies: the centred "more about me" link under the about text; the yellow highlighter on light; the circled sun toggle; the double underline under headings. Also the tilted tickets on a string, read as the reference's sticky notes.
2. Both: doodles read as a stock icon set (clean, even strokes); the same subjects repeat across sections.
3. Both: the light theme grid reads as a spreadsheet; phone detail is low; on phone the logo repeats the hero name.
Not changed: the tickets on a route stay. They are one ticket's path through five steps, drawn as torn tickets with punch notches; the reference's notes are three loose squares with no path. The phone logo stays, because it is the site's home link on every page.

Next focus (Round 8): the copies in gap 1 and the stock-icon read in gap 2.

Weakest dimension: detail density, S07 and S08 (46).

---

## Round 8 (14:48 to 14:56)

Focus: round 7 gaps 1 and 2.
Changed: doodles get a second, offset sketch pass under the ink line (a lighter, displaced copy at seed 17), so each reads as drawn twice by hand instead of one clean icon stroke. About section gets two new subjects (a database and a log sheet) in place of repeats. The about link becomes "the long version" at the end of the prose, left-aligned. Light highlighter coral instead of yellow. Theme toggle loses its circle. Heading underline is one stroke instead of two. Leftover empty template block removed from the process section.

Measured:
- Console errors 0 on all 9 shots. scrollWidth equals clientWidth at 1280 (7 shots) and 390 (2 shots).
- Colour (`cook/compare/r08/measure.txt`): S04 bri mean -0.157 (round 7 -0.156). S09 sat worst -0.155, sat mean -0.052. S03 and S08 sat mean about -0.19 against the structure reference, which is not a colour target.
- `npm run build` exit 0 (161 Markdown routes). `npm test` 34 pass, 0 fail (`cook/scratch/build-r08.log`, `cook/scratch/test-r08.log`).

Critics (A opus, B sonnet; same prompt; median of two). layout / hierarchy / color / type / detail:
- S01 68 / 71 / 62.5 / 66 / 51.5
- S02 68 / 70 / 66 / 65 / 57
- S03 71 / 69 / 67 / 67 / 52
- S04 69 / 68 / 67 / 65 / 58
- S05 69 / 69 / 67 / 66 / 56
- S06 68 / 72 / 69 / 67 / 56
- S07 67 / 72 / 67 / 69 / 55
- S08 70 / 70 / 67 / 68 / 51.5
- S09 68 / 71 / 59.5 / 66 / 49.5
Against round 7: S02 detail +10; S07 detail +9, hierarchy +8, layout +7; S05 detail +6; S06 color +6; S08 detail +5.5; S03 layout -5; S09 color -1.5, detail -1.5. The critics split by about 12 points per score (A higher).

Gaps critics named:
1. Both: the light theme reads as a spreadsheet (fine grid, no grain); amber is low contrast on it; the highlighter is faint.
2. Critic A: header, job and footer rules look ruler-straight.
3. Critic A, copy: the coloured underline under each section heading repeats the reference's heading device. The pencil and the envelope on the email card echo the reference's pencil and envelope.
4. Both: phone doodles sit in one column on the right edge.
5. Critic B: doodles still small and thin; no large drawings.
Rejected: critic B says the body is a clean sans (it is Shantell Sans, a handwriting face) and that rows lack rules between jobs (the rule is drawn above every job; S03 frames only the first job). Critic A's coral stroke at the top of S06 and the clipped checklist in S08 are the crop of the shot, not the page.

Next focus (Round 9): the light theme (weakest shot) and gaps 1 to 4.

Weakest dimension: detail density, S09 (49.5).

---

## Round 9 (14:58 to 15:05)

Focus: round 8 gaps 1 to 4; the light theme is the weakest shot.
Changed: light paper is a 24px dot grid with stronger grain (noise .3 to .42) and denser scratches, not a line grid. Light amber #c27400 to #a35f00. Highlighter band taller (44% to 94% of the line) and light coral .2 to .26. Header and footer rules wobble about 2px instead of under 1px. Job rule drawn as two overlapping strokes. Heading underline gets a small hand loop near its end. Phone: the work sparkle moves from the right edge to beside the dates.

Measured:
- Console errors 0 on all 9 shots. scrollWidth equals clientWidth at 1280 (7 shots) and 390 (2 shots).
- Colour (`cook/compare/r09/measure.txt`): S09 sat mean -0.051 (round 8 -0.052), bri mean -0.022 (round 8 -0.017). Other shots within 0.005 of round 8.

Critics (A opus, B sonnet; same prompt; median of two). layout / hierarchy / color / type / detail:
- S01 66 / 69 / 69 / 62 / 51.5
- S02 65 / 69 / 67 / 63 / 55
- S03 74 / 71 / 67 / 65 / 54
- S04 67 / 69 / 66 / 65 / 57
- S05 68 / 69 / 67 / 62 / 57
- S06 69 / 71 / 69 / 65 / 56
- S07 63 / 68 / 69 / 64 / 52
- S08 70 / 68 / 68 / 66 / 53
- S09 67 / 69 / 61 / 62 / 50
Against round 8: S01 color +6.5; S03 layout +3; most other moves are 1 to 4 points either way. Typography fell 2 to 5 points on most shots with no type change, so the round-to-round noise of this critic pair is about ±4.

Gaps critics named:
1. Critic A, copy: the process tickets (tilted, colour-coded cards with a title and a short body) are the reference's sticky-note device restyled; suggests one ticket stub annotated along a pencil line. Second time this is flagged (rounds 7 and 9).
2. Both: doodles still read as stock icons, small and even; the hero has no annotation of its own.
3. Critic A: the four highlighted sub-heads in the Cefalo job outshout the company name; the "beyond the blog" titles read as a rainbow.
4. Both: the phone menu on two rows costs about 100px; "lately" labels small and faint.
5. Critic B: wants a circled theme toggle (critic A flagged the circle as a copy in round 7; not acted on).
Rejected: critic B again calls the body a plain sans (it is Shantell Sans). Critic A says S08 has no rule between rows; only one job is in frame.
Open for the user: gap 1 needs a redesign of the process section, which does not fit before the 16:02 cap.

Next focus (Round 10): gap 2, doodle size, weight and contrast.

Weakest dimension: detail density, S09 (50).

---

## Round 10 (15:06 to 15:10)

Focus: round 9 gap 2, raised by both critics since round 7.
Changed: dark theme doodles 0.6 to 0.8 opacity. Default doodle 48px to 56px, stroke 2.6 to 2.9. Hero plug 58 to 68px, headset 64 to 76px, waveform 46 to 58px.

Measured:
- Console errors 0 on all 9 shots. scrollWidth equals clientWidth at 1280 (7 shots) and 390 (2 shots).
- Colour (`cook/compare/r10/measure.txt`): every shot within 0.002 of round 9.
- `npm run build` exit 0 (161 Markdown routes). `npm test` 34 pass, 0 fail (`cook/scratch/build-r10.log`, `cook/scratch/test-r10.log`).
- `npm run verify:ai` exit 1: "HTML changed outside allowed metadata: /" against the `.tools/ai-baseline` snapshot taken before the new home page (`cook/scratch/verify-r10.log`). Snapshot not touched.
- Browser preview (port 1515, 1009px wide): 0 console errors, scrollWidth equals clientWidth, landing stylesheet loaded, `/page/2/` 200, `/blog/` 200.

Critics (A opus, B sonnet; same prompt; median of two). layout / hierarchy / color / type / detail:
- S01 69 / 69 / 65 / 67 / 54.5
- S02 68 / 63 / 65 / 63 / 54
- S03 75 / 68 / 66 / 66 / 53.5
- S04 63 / 65 / 63 / 61 / 54
- S05 64 / 65 / 62 / 63 / 54
- S06 67 / 70 / 66 / 64 / 53.5
- S07 59 / 66 / 65 / 67 / 49
- S08 70 / 64 / 64 / 65 / 50
- S09 68 / 68 / 58 / 66 / 50

Sum of all 45 median scores (of 4500): round 7 2836.5, round 8 2927.5, round 9 2894.5, round 10 2829.5.
Per critic: A 3081, 2970, 2846 (rounds 8, 9, 10); B 2774, 2819, 2813. The two critics move in opposite directions. Most of A's fall is on S04 (340, 318, 300) and S05 (346, 326, 310), whose cards and lists did not change in rounds 9 and 10, and A started flagging the S04 tickets as a copy in round 9. I read that as critic variance, not a regression, so the round 10 state is kept. Going back to round 8 means reversing `cook/harness/r10.cjs` and `r09.cjs` (string replacements only).

Gaps critics named:
1. Critic A, copy (third time): the process tickets restyle the reference's sticky notes; suggests a hand-drawn flow with loop-back arrows or one annotated ticket stub.
2. Both: doodles still read as an icon set; the hero has no hand-made gesture of its own; background texture faint.
3. Both: phone menu on two rows; phone doodles against the right edge; the Cefalo sub-heads compete with the company name; "beyond the blog" titles in four colours.
4. Both: footer is PaperMod's plain line.

Weakest dimension: detail density, S07 (49).

## Stop check (15:15)

- Bar (99 per dimension): not met. Best median per dimension across all shots is 75 (S03 layout); detail density is 49 to 54.5.
- Time: the 16:02 cap is close. A round with two critics takes about 10 minutes, and the remaining gaps (a new process device, hand-drawn doodle paths, a hero gesture) are each larger than that.
- Gate: stills not approved yet. Sent to the owner after this round.
- Stopped for the cap. Nothing committed, pushed or deployed.
