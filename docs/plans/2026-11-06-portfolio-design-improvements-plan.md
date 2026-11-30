---
title: Portfolio and article design improvements - Plan
date: 2026-11-06
status: awaiting approval
target: https://mohibul.pages.dev/
source: ~/.codex/worktrees/search-lighthouse-quality/personal-blog (branch codex/fde-portfolio, portfolio work uncommitted)
---

# Portfolio and article design improvements

## Goal

Make three visitors leave with an accurate, favourable picture of Mohibul:

- **Hiring manager (Principal / FDE), 60 seconds:** who he is, level, proof of impact, how to get the résumé or make contact.
- **Potential client:** what he offers, evidence, and an easy first step.
- **Technical reader from search:** a comfortable long read that leads back to the person.

## How this was judged

| Pass | Skills | What it covered |
|---|---|---|
| A1 | impeccable critique (Assessment A) | Nielsen scores, cognitive load, persona walk-throughs. `design-taste-frontend` is disabled for model invocation in the user's skill settings, so A1 used general taste judgment instead. |
| A2 | ui-ux-pro-max, interface-design, apple-design | Computed type, contrast, spacing, states, motion at 1280/375, light/dark |
| B | impeccable detect, Lighthouse 13.5.0 | Deterministic findings, scores, meta/link checks |
| Verify | Main loop | Re-measured each finding on the live site; results below |

Lighthouse (live, 2026-11-06): Accessibility, Best Practices and SEO are 100 everywhere. Performance is 100 on the homepage, 97 on the day99 article (mobile) and 88 on the Atlas (mobile, 330 ms TBT). The technical floor is solid; the gaps are in content hierarchy and article craft.

Impeccable heuristic score (A1): 21/32 (66%, Acceptable). Heuristics 7 and 10 were scored n/a for a portfolio.

## Verified findings

Each finding was re-checked on the live site or in source during the verify step.

| # | Sev | Finding | Evidence | Verified |
|---|---|---|---|---|
| F1 | P1 | Homepage shows no proof of impact | `data/portfolio.json` context line has no numbers; 68M records, 1.8M writes/month, 7+ years, Baeldung exist only in `content/about.md:10-18`, `content/projects.md:30-36` | Yes |
| F2 | P1 | Article h2/h3 switch to Space Grotesk 700; homepage h2 is Fraunces | computed `.post-content h2` = Space Grotesk 32px | Yes |
| F3 | P1 | Code renders in generic `monospace` (Courier New on Windows) | computed `pre code` font-family = `monospace` | Yes |
| F4 | P1 | Article links use ink colour, not teal; 1.15-1.32:1 against body text | `.post-content p a` = rgb(37,42,48), body rgb(52,62,69) | Yes |
| F5 | P1 | Articles do not lead back to the author: no author block, 7 share buttons | `config.yml:80` ShowShareButtons; no author element | Yes |
| F6 | P1 | No `og:image` on any page; link previews show no image | curl of `/`, `/about/`, day99 | Yes |
| F7 | P2 | Job title differs between page descriptions: "forward deployed engineer" (home) vs "Senior Software Engineer II" (about) | `og:description` on `/` and `/about/` | Yes |
| F8 | P2 | `/work-with-me/` is prose only: no engagement shapes, timezone, response time | A1 walk-through | Not re-measured (content read) |
| F9 | P2 | Nav: "Work" means case studies; "Work with me" is not in the nav; `/blog/` h1 says "Blog Posts" while nav says "Writing"; no active-page state | `layouts/_partials/header.html`; A2 counted 0 `aria-current` | Yes |
| F10 | P2 | TOC is a collapsed `<details>` at the top of a 22,215px article | `.toc` static, top 353px; no `TocOpen` in `config.yml` | Yes |
| F11 | P2 | On mobile, 2 data tables overflow (471 and 439px in a 347px column) with no scroll cue | computed scrollWidth vs clientWidth | Yes (A1's "8 tables" was wrong: 6 are code line-number tables) |
| F12 | P2 | Java Atlas keeps dark navy panels in light theme | panels rgba(8,22,36,.72) on body #f7f9f9 | Yes |
| F13 | P2 | Homepage short titles differ from article h1s ("Inside virtual threads" opens "Day 98: I Thought Virtual Threads Were Just Green Threads...") | `data/portfolio.json` writingTitles | Yes |
| F14 | P2 | "Download résumé" twice within ~400px | `layouts/index.html:14,28` | Yes |
| F15 | P2 | No spacing scale: 28 distinct px values, 10 off any 4px grid | `assets/css/extended/portfolio.css` | Yes |
| F16 | P2 | No hover state on theme toggle and social icons | `portfolio.css:17,38` | Yes |
| F17 | P3 | Article title stays 40px at 375 (larger than homepage h1 at 34px); article gutter 14px vs header 20px | computed | Yes |
| F18 | P3 | Malformed URLs: doubled `/posts/posts/`, `day100-capstone.md/` | live URLs | Yes |
| F19 | P3 | Code blocks have 0px right padding | computed `.highlight pre` padding 0, spans `0 0 0 12px` | Yes (detector's cramped-padding is partly right) |
| F20 | P3 | Theme switch snaps with no colour transition | no transition in CSS | Source only |

Dropped after verification: the detector's `broken-image` on `render-image.html` (false positive; `src` comes from a template variable) and `overused-font` (Fraunces and Space Grotesk are pinned in DESIGN.md).

## Proposed work, in order

### Phase 0: secure the deployed source (prerequisite)

The live homepage exists only as uncommitted files in the fde-portfolio worktree. Commit them to `codex/fde-portfolio` and decide how they merge with `codex/cloudflare-workers-deployment` before any design change. Delete the stray `.impeccable/live/` folder the detector run created there.

### Phase 1: hiring-manager and client view (F1, F6, F7, F8, F9, F13, F14)

1. Add a three-item evidence row under the homepage introduction, using only figures already published in `about.md` and `projects.md`, linked to `/case-studies/`.
2. Add "7+ years" and Baeldung to the context line.
3. Use one job-title phrasing in all page descriptions (owner to choose).
4. Generate a 1200x630 `og:image` from the site's type and palette (name, line, URL). No photo unless supplied.
5. Nav: rename "Work" to "Case studies", add "Work with me", set `aria-current` on the active page with a teal underline. Retitle `/blog/` to "Writing".
6. Remove the hero "Download résumé" link and keep the sidebar button.
7. Use the article's real title on the homepage, or shorten the article h1s to match (owner to choose).
8. `/work-with-me/`: add 2-3 engagement types with scope, length, deliverable, timezone and response time. The owner supplies the facts; Claude drafts the structure.

### Phase 2: article reading experience (F2, F3, F4, F5, F10, F11, F17, F19)

1. `.post-content h2, h3`: Fraunces 600, h2 30px/1.25, h3 22px/1.3.
2. Self-host JetBrains Mono (already in `static/fonts/atlas/`) for `code, pre` at 0.875em, line-height 1.6; add 16px right padding to code blocks.
3. `.post-content a`: teal accent, 1px underline, 3px offset.
4. Author block after the content: one line about Mohibul, links to Work with me, résumé, newsletter. Cut share buttons to 2 (LinkedIn, X) or remove.
5. TOC open by default; sticky side rail at 1200px and wider.
6. Data tables: edge fade and sticky first column on small screens.
7. Mobile: `.post-title` `clamp(30px, 7vw, 40px)`; `.main` inline padding 20px.

### Phase 3: system consistency (F12, F15, F16, F18, F20)

1. Move `portfolio.css` spacing to a 4px scale (4/8/12/16/24/32/48/64/96).
2. Hover states for the theme toggle and social icons; 150ms colour transitions.
3. 200ms theme-switch colour transition, off under reduced motion.
4. Atlas: light-theme panels from site tokens.
5. Clean slugs for posts with `aliases` for the old URLs (separate change; touches every post URL).

## Verification for each phase

- `npm test`, `npm run build`, `npm run verify:ai`, `npm run audit:site`
- Lighthouse on home, day99 and the Atlas: no category below today's score
- `impeccable detect --json` on changed templates
- Browser check at 375 and 1280, light and dark, re-measuring each fixed finding

## Questions for the owner

- Which job title should all descriptions use?
- Which three figures should lead the homepage?
- Short titles: change the homepage or the article h1s?
- Engagement types, timezone and response time for `/work-with-me/`.
