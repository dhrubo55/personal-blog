# Master Resume System v2 — Mining, Ledger, and Tailoring Plan

Created: 2026-07-11
Supersedes: `docs/plans/2026-07-11-master-resume-and-tailoring-plan.md` (v1 draft)

## Locked decisions

- **Cadence:** No active job hunt. Optimize for a low-maintenance system refreshed quarterly, not a big-bang push.
- **First variant:** Full-Stack + Applied AI. Backend/Platform and Applied AI variants stay as two-sentence narrative stubs until a matching job description appears.
- **Toolchain:** LaTeX. `static/resume.tex` remains canonical; `public/` is Hugo build output (`publish = "public"` in netlify.toml) and is never hand-edited.
- **Master headline:** Senior Software Engineer | Java Platforms, Performance & Applied AI. No Principal title claim; principal-level scope is shown through evidence.

## Decision 0 (OPEN): where the resume system lives

The blog repo is **public on GitHub** and `docs/plans/` is tracked. The evidence ledger, master resume, and tailoring logs contain internal ticket refs, employer detail, and "internal-only" material — they must not land here.

- **Recommended:** new private GitHub repo `resume` (versioned, backed up; blog receives only the final public PDF into `static/`).
- **Alternative:** local git-ignored folder `~/Documents/resume-system` (no backup/history).
- **Interim rule until decided:** every Phase 0–3 artifact goes to `~/Documents/resume-system/`, never into this repo. This plan doc stays untracked.

---

## Phase 0 — Mine AI chat histories (agent-heavy; ~20 min of your time)

Reconstruct what you actually shipped from local AI-tool histories, then verify against git/tickets. Chat histories prove you *worked on* something; git and tickets prove it *shipped*.

### Sources (confirmed present)

| Source | Location | Size |
|---|---|---|
| claude-mem index | `mem-search` MCP — query first, cheapest pass | — |
| Claude Code transcripts | `~/.claude/projects/<slug>/*.jsonl` (19 projects) | ~185 MB |
| Claude Code prompts | `~/.claude/history.jsonl` | 152 KB |
| Codex sessions | `~/.codex/sessions/2026/**/*.jsonl` | ~257 MB |
| Cursor transcripts | `~/.cursor/cursor_chat_transcripts/` | in 2.4 GB tree |

Priority projects: `agent-boss`, `epicure`, `Siftly`, `learnings`, `personal-blog`, `claude-workshop`, plus Cefalo work repos reached via Cursor/Codex.

### Procedure

1. Query claude-mem for accomplishment-shaped observations before any raw-transcript mining.
2. One Sonnet-tier subagent per project directory extracts only: problems solved, features shipped, bugs root-caused, metrics mentioned, technologies used in anger, design decisions owned. Raw transcripts never enter the main context.
3. Each item becomes a candidate entry: one-line accomplishment, date, source pointer (file + session), 1–2 provenance quotes.
4. Merge into `evidence-candidates.md` (in the Decision 0 location), deduplicated, grouped by employer/project.
5. Cross-check each candidate against git log / PRs / tickets before promotion to the ledger.

### Guardrails

- Extract the accomplishment, never customer names, internal identifiers, or code.
- AI-assisted sessions still count — describe what you owned (problem framing, decisions, verification), not lines typed.
- Discard abandoned explorations unless honestly tagged as prototypes.

**Done when:** all three tool histories swept; candidates cover at least the last 12 months, including work you'd forgotten; every item has a source pointer.

---

## Phase 1 — Evidence ledger (~2–3 h)

Promote candidates plus every current resume claim into `evidence-ledger.md`. Per entry: stable ID (`CEF-AI-01`), employer, dates, problem, personal action, scope, technologies, outcome, metric class (measured/estimated/attributed/unavailable), proof, confidence, confidentiality, role tags.

Rules: estimates marked as estimates; platform-wide metrics (uptime, user counts) attributed, not claimed; prototype experience never labeled production.

**Done when:** 25+ entries; every existing resume claim mapped to evidence or marked for removal; 10+ Cefalo entries have proof refs; every number has a source.

---

## Phase 2 — Positioning (~1 h)

- Full-Stack + AI narrative (full): a senior full-stack engineer who owns AI-enabled SaaS features from cloud integration and backend contracts through user workflows and production validation. Weighting: 35% backend, 30% applied AI, 20% reliability/performance, 15% frontend/end-to-end.
- Backend/Platform and Applied AI: two-sentence stubs only, expanded on demand.

**Done when:** the Full-Stack + AI narrative fits two sentences and is backed by 8+ ledger entries; no narrative depends on aspirational skills.

---

## Phase 3 — Master resume rewrite (~2 h)

- Bullet model: impact/outcome → scope → personal technical action → proof or metric. Ownership verbs (designed, diagnosed, migrated, hardened, prevented); no "helped/worked on".
- Split the single AI Call Intelligence bullet into independently selectable accomplishments (speech-to-text pipeline, summaries, batch workflows, HITL/intent, credential-driven setup, model/location fallback, API contract changes).
- Replace the zero-downtime migration bullet unless a specific migration, scale, validation method, and outcome can be shown.
- Brain Station 23: recover tenant/authz complexity, Stripe scope and financial-correctness concerns, product context. Welldev: 2–3 foundational accomplishments with product context.
- Skills in three internal tiers — production / hands-on / familiarity. Submitted resumes show production + relevant hands-on only.

**Done when:** every bullet maps to a ledger ID and makes ownership clear; AI work reads as an engineering system, not model names.

---

## Phase 4 — Modularize the LaTeX source (agent-heavy)

In the Decision 0 location:

```text
resume/
  template.tex        # layout, typography, ATS helpers
  content-bank.tex    # accomplishment macros with stable IDs
  master-resume.tex   # all validated material, internal only
  variants/
    fullstack-ai.tex  # only variant built now
  generated/          # descriptive PDF names, e.g. Mohibul_Chowdhury_FullStack_AI.pdf
```

- Variants select and order content-bank IDs; no duplicated bullet text.
- Blog repo receives only the final public PDF at `static/resume.pdf`; keep current `static/resume.tex` working until the new structure compiles and validates.
- No generators or databases — modular includes and stable IDs are enough.
- Layout: two balanced pages for submissions, A4 + letter builds, 10.5–11 pt, single-column ATS-safe order, working hyperlinks, clean `pdftotext` extraction.

**Done when:** master + fullstack-ai variant compile; extracted text order is correct; render shows no clipping/orphans/page imbalance.

---

## Phase 5 — Tailoring runbook (on-demand, ~30–45 min per JD)

1. Extract the 10–15 capabilities driving the hiring decision; split mandatory vs preferred.
2. Map each to ledger IDs; list unsupported requirements honestly instead of keyword-stuffing.
3. Start from the nearest variant; tailor headline/summary to the role's center of gravity.
4. Select and reorder bullets by evidence strength, relevance, recency; cut sections rather than shrinking all.
5. Log company, job link, version, date, decisions next to the ledger.

Quality bar: 70–80% of important requirements genuinely covered; top third communicates the target role in ten seconds; two pages without compression.

---

## Phase 6 — Quarterly refresh loop (~1 h/quarter)

1. Re-run Phase 0 mining scoped to the last quarter's sessions only.
2. Append candidates → promote to ledger → update master and content bank.
3. Regenerate the variant PDF; update `static/resume.pdf` in the blog.
4. Prune stale familiarity-tier skills.

---

## Validation gates (every submitted resume)

- **Factual:** every metric sourced or attributed; every technology interview-survivable; production vs prototype never conflated; confidential detail removed.
- **ATS:** compiles; `pdftotext` shows correct section/contact order; standard headings; meaningful link text.
- **Visual:** render every page; margins, hierarchy, no clipped glyphs or orphan headings; pages balanced.
- **Role:** ten-second recruiter scan; strongest evidence in the first half-page; every bullet earns its space.

---

## Sessions

| Session | Time | Output |
|---|---:|---|
| 0. Decision 0 + history mining | 20 min you + agent time | Location decided; `evidence-candidates.md` |
| 1. Evidence ledger | 2–3 h | Ledger with proof + confidence tags |
| 2. Positioning | 1 h | Full-Stack + AI narrative, two stubs |
| 3. Master rewrite | 2 h | Complete master content |
| 4. LaTeX modularization | 1–2 h (mostly agent) | Compiling master + fullstack-ai variant |
| Ongoing: tailoring | 30–45 min per JD | Tailored two-page PDF + log entry |
| Ongoing: quarterly refresh | ~1 h | Updated ledger, master, PDF |

Total upfront: ~7–9 focused hours, no deadline.

## Definition of done (initial build)

- Decision 0 resolved; nothing confidential in the public repo.
- Ledger covers every claim; master holds all validated material.
- Full-Stack + AI variant compiles and passes all four validation gates.
- Tailoring runbook and quarterly refresh loop documented and schedulable.
