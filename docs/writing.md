# Writing and updating articles

## Reader corrections

Keep reports private. Check the cited source, reproduce the smallest public example when possible and distinguish a verified error from a disputed claim. Leave disputed points unresolved until there is evidence. Describe a verified change in your own words near the claim. Use the agreed public name only with explicit permission. Omit credit by default. Keep addresses, message text, private evidence and permission records outside the repository.

Before adding an AI statement or links to one, obtain Mohibul’s own account of which writing tasks use assistance, which examples were run or checked against documentation, and how errors are investigated and corrected. Day 88 describes a production system. It provides no evidence about the writing process.

## Articles and guides

Use dated posts for stories and notes. Keep guides undated. Each guide step needs the exact source path under content and a reader goal. The public route may differ from the filename. Verify it in the generated HTML.

Keep the original publication date. Add a short Markdown `versionNote` with a source when a reader needs a runtime, provider or benchmark limitation before trying the example. State which version the evidence covers. Identify unknown builds or comparison conditions explicitly.

Only Mohibul can set `reviewedOn` after checking the relevant code, source or result. Quote the calendar date in YYYY-MM-DD format. A rebuild, copy edit or Git timestamp does not count. Keep a dated correction beside the affected claim. Explain what changed, why, and what is still uncertain. Preserve the precision of old dates. For multiple material changes, add a short history linking to each correction.

Use `draft: true` for unapproved public-source drafts. Never commit private evidence. Run `./tests/verify-landing.ps1 -Hugo hugo` and `node --test tests/writing-fixtures.mjs` with Hugo Extended 0.166.0 on PATH. The fixture suite copies the content tree to temporary directories.
