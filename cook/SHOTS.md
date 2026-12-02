# Shots

Viewport is fixed per shot. All compared stills are dark theme. Renderer: `cook/harness/shots.mjs`.

| Shot | Ref | Shows | Camera | Take from it | Watch for |
|---|---|---|---|---|---|
| S01 | R01 (kiriti.dev top) | Header and hero | 1440x900, scrollY 0 | 960px column, wordmark left and nav right on one rule, serif h1 44px/400 with tight tracking, 18px/1.7 body, 677px text measure, generous top space | No portrait available, so the right side must not look empty or broken |
| S02 | R02 (kiriti.dev work section) | Job timeline | 1440x900, section heading 40px below viewport top | Section rule and 38px top padding, h2 29px serif, grid 184px + 48px gap + rest, company in serif 26px, 13px muted subtitle, 17px/1.7 paragraphs, underlined links with 5px offset, 32px between entries | Left column must stay narrow; entries separated by space, not boxes |
| S03 | R03 (kiriti.dev bottom) | Last section and footer | 1440x900, scrolled to page end | Quiet ending: short section, small footer with name and links | Page must not end on a dense block |
| S04 | R04 (kiriti.dev mobile) | Hero and first entry | 390x844, scrollY 0 | Single column, header wraps cleanly, readable 17 to 18px body | Timeline grid collapses to one column |
| S05 | R05 (kiriti.dev full page) | Whole page rhythm | 1440 wide, full page | Section spacing rhythm, proportion of text to space | Own page is longer (more sections); compare rhythm, not length |

msar.dev is a content reference only (hand-drawn look was not chosen). Taken from it: forward-deployed-engineer framing in the hero, a short "about" voice, stack grouped by front / back / data and cloud, a three-step "how I work", a closing "say hi". Not taken: handwriting fonts, doodles, sticky notes, scroll-drawn animation, numbered counters.

Reference tokens measured on kiriti.dev (2026-11-30, 1440x900): background #1c202b, foreground #e8e7ed, muted #b4b6c4, accent #c3b9e6, rule #363a4b; headings Newsreader Variable 400; body Inter Variable 18px/30.6px; container 960px; header 65.5px tall with 24px bottom padding and a 1px rule; page height 2001px.
