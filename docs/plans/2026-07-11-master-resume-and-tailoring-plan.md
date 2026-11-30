# Master Resume and Tailoring Plan

Created: 2026-07-11

## Objective

Turn the existing LaTeX resume into a maintainable resume system with:

- A verified evidence ledger containing every defensible accomplishment.
- A comprehensive internal master resume that is never submitted directly.
- Three reusable role variants.
- A repeatable workflow for producing a two-page resume for a specific job description.
- Visual, factual, and ATS validation before any resume is submitted.

The existing `static/resume.tex` remains the canonical current resume during the transition. Treat the duplicate under `public/` as generated output unless the repository build proves otherwise; do not maintain both manually.

## Current-State Assessment

### Strong material already present

- Production Gemini speech-to-text and conversation-summary delivery.
- Java backend, data-access, distributed-system, and platform ownership.
- Database optimization with measurable storage and cost effects.
- Performance, migration, security, and operational work.
- Cross-stack experience spanning Java, Vue, AngularJS, Erlang, and SQL.
- Technical writing, Java Learning Atlas, and sustained systems learning.

### Problems to solve

- The summary tries to position Mohibul simultaneously as a full-stack, backend/platform, JVM-performance, and AI engineer without establishing a dominant identity.
- Several important AI contributions are compressed into one broad bullet.
- Earlier employment bullets are generic and mostly unquantified.
- Production experience and prototype exposure are mixed in the skills section.
- Independent projects lack dates, links, scale, and observable outcomes.
- Page one is extremely dense while page two contains substantial unused space.
- Claims such as AWS Bedrock, RAG, vector databases, 99.99% uptime, and cost savings require evidence or careful attribution.
- The submitted resume has no reusable evidence inventory behind it.

## Target Resume System

Maintain four layers:

1. **Evidence ledger:** The factual source of truth for accomplishments, metrics, technologies, proof, and confidentiality.
2. **Master resume:** A comprehensive three-to-five-page internal document containing all validated material. Never submit it directly.
3. **Role variants:** Curated two-page starting points for recurring role families.
4. **Job-specific resume:** A tailored output derived from the nearest role variant and a specific job description.

Recommended role variants:

| Variant | Primary emphasis |
|---|---|
| Backend and Platform | Java, distributed systems, data, performance, reliability, migrations, technical ownership |
| Applied AI | AI product integration, speech intelligence, summarization, evaluation, HITL, backend reliability, cloud integration |
| Full-Stack and Applied AI | End-to-end SaaS delivery, Java backend, Vue/AngularJS interfaces, AI features, cross-system ownership |

Recommended truthful master headline:

> Senior Software Engineer | Java Platforms, Performance & Applied AI

Do not present Principal Engineer as a current title. Demonstrate principal-level scope through cross-system ownership, architectural judgment, risk management, mentoring, and organizational influence.

---

## Phase 0: Mine AI Chat Histories for Evidence

The evidence ledger in Phase 1 should not be written from memory. Reconstruct accomplishments from the actual work recorded in local AI-tool histories, then verify against git history and tickets.

### Data sources (confirmed present)

| Source | Location | Contents |
|---|---|---|
| Claude Code | `~/.claude/projects/<project-slug>/*.jsonl` | Full session transcripts per project (~185 MB, 19 projects) |
| Claude Code prompts | `~/.claude/history.jsonl` | Prompt history across projects |
| Codex | `~/.codex/sessions/2026/**/*.jsonl` | Session transcripts (~257 MB) |
| Cursor | `~/.cursor/cursor_chat_transcripts/` | Chat transcripts |
| claude-mem | `mem-search` MCP | Indexed observations from past sessions — query before raw mining |

Priority project directories (most likely to contain resume-grade work): `agent-boss`, `epicure`, `Siftly`, `learnings`, `personal-blog`, `claude-workshop`, plus any Cefalo work repos mined via Cursor/Codex.

### Extraction procedure

Run one extraction pass per source, using subagents (Sonnet-tier) so raw transcripts never enter the main context:

1. For each project directory, a subagent reads the JSONL transcripts and extracts only: problems solved, features shipped, bugs root-caused, performance/cost numbers mentioned, technologies used in anger, and design decisions owned.
2. Each extracted item becomes a **candidate ledger entry** with: one-line accomplishment, date (from session timestamp), source pointer (file path + session ID), and a raw quote or two as provenance.
3. Merge candidates into `resume/evidence-candidates.md`, deduplicated, grouped by employer/project.
4. Cross-check each candidate against git log / PRs / tickets before promoting it into the Phase 1 evidence ledger with a confidence tag. Chat histories prove you *worked on* something; git and tickets prove it *shipped*.

### Guardrails

- Chat transcripts contain confidential employer material. Extract the accomplishment, never the customer names, internal identifiers, or code.
- Sessions where AI did most of the work still count as evidence of delivery and technical judgment — describe what you owned (problem framing, decisions, verification), not lines typed.
- Discard candidates that were explorations or abandoned prototypes unless tagged honestly as such.

### Completion check

- All three tool histories swept; per-project candidate lists produced.
- `resume/evidence-candidates.md` exists with source pointers on every item.
- Candidates cover at least the last 12 months of work, including items you had forgotten.

---

## Phase 1: Build the Evidence Ledger

### Deliverable

Create `resume/evidence-ledger.md` or an equivalently structured data file.

Each accomplishment must contain:

| Field | Purpose |
|---|---|
| Accomplishment ID | Stable reference such as `CEF-AI-01` |
| Employer/project | Where the work happened |
| Dates | When it happened |
| Problem | Business or engineering problem |
| Personal action | What Mohibul personally owned or delivered |
| Scope | Systems, customers, users, data, or teams affected |
| Technologies | Technologies genuinely used in this work |
| Outcome | Observable result |
| Metric | Measured, estimated, attributed, or unavailable |
| Proof | PR, commit, ticket, log, document, benchmark, or stakeholder |
| Confidence | Verified, probable, or needs confirmation |
| Confidentiality | Public, anonymize, or internal-only |
| Role tags | Backend, AI, platform, leadership, performance, security, and similar |

### Initial evidence clusters

Populate the ledger from the current resume and verified work history:

- Gemini transcription and conversation summaries.
- Nordic-language behavior and configuration.
- Single and batch audio workflows.
- Human-in-the-loop and customer-intent work.
- Service-account-first Gemini configuration.
- Cloud resource, model, and location discovery and fallbacks.
- Anonymization correctness and project-job fan-out work.
- SQL CPU regression investigation and query optimization.
- Database cleanup, storage-risk reduction, and operational savings.
- Java immutable-domain-model and DAO contract hardening.
- Cross-system Java, UI, and Erlang changes.
- Authentication, authorization, and multi-tenant security.
- Stripe billing and provisioning.
- Java Learning Atlas, technical articles, and Baeldung contribution.
- Agentic-development workflows and AI coaching preparation.

### Evidence rules

- Do not convert an accomplishment into a resume bullet until its ownership and outcome are clear.
- Mark estimates explicitly. Do not present estimates as directly measured results.
- Attribute platform-wide metrics such as user count or uptime when Mohibul did not personally produce them.
- Exclude confidential customer names, internal identifiers, and operational details that cannot be disclosed.
- Do not claim a technology as production experience when it was only used in a prototype or course.

### Completion check

- At least 25 candidate accomplishments captured.
- Every existing resume claim mapped to evidence or marked for removal.
- At least 10 Cefalo accomplishments have proof references.
- Every numeric claim has a source and confidence classification.

---

## Phase 2: Establish Positioning Narratives

Create a short positioning contract for each role variant.

### Backend and Platform variant

Suggested weighting:

- 55% backend and platform engineering.
- 20% reliability, data, and performance.
- 15% technical ownership and collaboration.
- 10% applied AI as a differentiator.

Core narrative: a senior Java engineer who solves cross-system reliability, data, migration, and performance problems and can integrate AI features safely into production platforms.

### Applied AI variant

Suggested weighting:

- 45% AI product and integration delivery.
- 25% backend and distributed-system foundations.
- 15% evaluation, reliability, and operations.
- 15% UX, configuration, and human-in-the-loop behavior.

Core narrative: an applied AI engineer who turns model capabilities into dependable product workflows, especially speech intelligence and LLM-powered summaries, with strong Java and platform-engineering foundations.

### Full-Stack and Applied AI variant

Suggested weighting:

- 35% backend systems.
- 30% applied AI.
- 20% reliability and performance.
- 15% frontend and end-to-end ownership.

Core narrative: a senior full-stack engineer who can own AI-enabled SaaS features from cloud integration and backend contracts through user workflows and production validation.

### Completion check

- Each narrative fits in two sentences.
- Each narrative is supported by at least eight evidence-ledger entries.
- No narrative depends on aspirational skills that lack project evidence.

---

## Phase 3: Rewrite the Master Resume

### Bullet model

Use this structure:

> Impact or outcome -> scope -> personal technical action -> proof or metric

Prefer direct ownership verbs such as designed, diagnosed, implemented, hardened, migrated, reduced, prevented, and validated. Avoid vague labels such as helped, worked on, quality hardening, or contributed unless ownership was genuinely limited.

### Cefalo content

Split the current AI Call Intelligence bullet into independently selectable accomplishments where evidence supports them:

- Speech-to-text pipeline and multilingual behavior.
- Conversation-summary workflow.
- Single and batch processing.
- API and domain-contract changes.
- User-triggered transcript and summary actions.
- HITL, intent, and evaluation behavior.
- Credential-driven setup and cloud-resource discovery.
- Model and location selection, fallback, and operational resilience.

Retain all verified accomplishments in the master resume. Each submitted variant should normally select five or six Cefalo bullets.

Replace or strengthen the current zero-downtime migration bullet unless a specific migration, scale, validation method, and outcome can be demonstrated.

### Earlier employment

For Brain Station 23, recover:

- Product or system context.
- Tenant and authorization model complexity.
- Stripe workflow scope and financial correctness concerns.
- Test coverage or defect outcomes.
- Architecture, delivery, or team ownership.

For Welldev, retain two or three foundational accomplishments with product context and observable impact instead of listing generic technology usage.

### Independent projects and writing

For each selected project, record:

- Date or active period.
- Public link.
- Problem and intended audience.
- Technical depth.
- Usage, content volume, or other observable outcome.
- Why it supports the target role.

### Skills

Maintain three evidence levels internally:

- **Production:** used in shipped professional systems.
- **Hands-on:** used in meaningful independent work or professional prototypes.
- **Familiarity:** studied or experimented with but not yet demonstrated deeply.

Submitted resumes should normally include production and relevant hands-on skills only.

### Completion check

- Every bullet maps to an evidence-ledger ID.
- Every bullet makes personal ownership clear.
- At least half of the current generic bullets are replaced with evidence-bearing achievements.
- AI work is represented as an engineering system, not merely a list of model names.

---

## Phase 4: Modularize the LaTeX Source

Recommended structure:

```text
static/resume/
  template.tex
  content-bank.tex
  master-resume.tex
  variants/
    backend-platform.tex
    applied-ai.tex
    fullstack-ai.tex
  generated/
```

### Design decisions

- `template.tex` owns layout commands, typography, margins, ATS helpers, and shared sections.
- `content-bank.tex` owns accomplishment macros or stable bullet identifiers.
- `master-resume.tex` includes every validated accomplishment.
- Each variant selects and orders content-bank entries without duplicating their text.
- Generated PDFs receive descriptive filenames such as `Mohibul_Chowdhury_Applied_AI_Engineer.pdf`.
- Keep the current `static/resume.tex` working until the new structure is validated.

Avoid introducing a database, application, or elaborate generator unless the LaTeX selection process becomes genuinely painful. Modular LaTeX includes and stable accomplishment IDs are sufficient initially.

### Layout goals

- Master resume length is unrestricted because it is an internal source document.
- Submitted resumes are two balanced pages.
- Produce A4 output for European applications and letter output for North American applications.
- Keep body text at a readable 10.5-11 pt.
- Reduce the current page-one density and page-two whitespace imbalance.
- Prefer ATS-readable single-column content order.
- Avoid layout tables when they damage extracted text order.
- Add reliable Unicode-to-text mapping for PDF extraction.
- Preserve working hyperlinks.

### Completion check

- All four LaTeX documents compile.
- No resume variant duplicates accomplishment wording outside the content bank.
- Extracted PDF text appears in the intended reading order.
- Visual rendering has no clipping, overlap, orphan headings, or awkward page imbalance.

---

## Phase 5: Define the Job-Tailoring Workflow

For every job description:

1. Extract the 10-15 capabilities that drive the hiring decision.
2. Separate mandatory requirements from preferred ones.
3. Map each requirement to evidence-ledger entries.
4. Identify unsupported requirements rather than hiding them with keyword stuffing.
5. Select the nearest role variant.
6. Tailor the headline and summary to the role's actual center of gravity.
7. Select and reorder employment bullets by evidence strength, relevance, and recency.
8. Reorder technical skills to match the role while preserving truthful proficiency.
9. Select only projects and writing that reinforce the target narrative.
10. Remove irrelevant material instead of shrinking every section.
11. Record the company, job link, resume version, date, and tailoring decisions.

Use a tailoring matrix with these dimensions:

| Dimension | Question |
|---|---|
| Requirement coverage | Does the resume address the important capabilities? |
| Evidence strength | Is each claim supported by real work? |
| Relevance | Does the evidence matter for this specific role? |
| Recency | Is stronger recent evidence available? |
| Terminology alignment | Does truthful experience use the employer's language? |
| Differentiation | Does the resume show why Mohibul is unusual? |
| Claim risk | Could the wording overstate ownership, scale, or proficiency? |

### Completion check

- At least 70-80% of important job requirements have genuine evidence.
- The top third communicates the target role within ten seconds.
- The resume remains two pages without unreadable compression.
- All tailoring decisions can be traced to the evidence ledger and job description.

---

## Phase 6: Validate Every Submitted Resume

### Factual validation

- Every metric has a proof source or careful attribution.
- Every technology can survive an interview question.
- Production and prototype experience are not conflated.
- Confidential customer and system details are removed or anonymized.
- Current title and dates remain accurate.

### ATS validation

- Compile the LaTeX source successfully.
- Extract PDF text and inspect section and contact-field order.
- Confirm standard headings are recognizable.
- Confirm links are represented meaningfully in extracted text.
- Avoid graphics or layout constructs that replace essential text.

### Visual validation

- Render every page to an image.
- Check margins, spacing, hierarchy, and alignment.
- Check that page one is not overloaded and page two is not mostly empty.
- Check for clipped text, broken glyphs, awkward wrapping, or isolated section headings.

### Role validation

- Compare the final document against the tailoring matrix.
- Perform a ten-second recruiter scan.
- Confirm the first half-page contains the strongest evidence for the target role.
- Remove any bullet that consumes space without strengthening the hiring argument.

---

## Suggested Working Sessions

| Session | Duration | Output |
|---|---:|---|
| 0. History mining | 1-2 hours (mostly agent time) | `resume/evidence-candidates.md` from Claude/Codex/Cursor histories |
| 1. Evidence transfer | 2-3 hours | Evidence ledger with proof and confidence tags |
| 2. Positioning | 1 hour | Three role narratives and selection criteria |
| 3. Master rewrite | 2-3 hours | Complete master-resume content |
| 4. LaTeX modularization | 2 hours | Master and three compiling role variants |
| 5. Tailoring exercise | 1 hour | First job-specific resume and tailoring matrix |
| 6. Validation | 1 hour | Fact, ATS, visual, and role checks completed |

Estimated total effort: 9-11 focused hours.

## Definition of Done

- A verified evidence ledger exists and covers every submitted claim.
- The internal master resume contains all validated achievements.
- Backend/platform, applied-AI, and full-stack/AI variants compile successfully.
- A repeatable job-description tailoring matrix exists.
- At least one real job description has been used to produce a two-page tailored resume.
- The tailored resume passes factual, confidentiality, ATS-text, visual, and role-alignment checks.
- The resume system has one canonical content source and no manually maintained generated duplicates.
