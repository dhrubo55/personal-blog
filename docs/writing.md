# Writing and updating articles

Use dated posts for stories and notes. Keep guides undated. Each guide step needs the exact source path under content and a reader goal. The public route may differ from the filename. Verify it in the generated HTML.

Keep the original publication date. Add a short Markdown `versionNote` with a source when a reader needs a runtime, provider or benchmark limitation before trying the example. State which version the evidence covers. Identify unknown builds or comparison conditions explicitly.

Only Mohibul can set `reviewedOn` after checking the relevant code, source or result. Quote the calendar date in YYYY-MM-DD format. A rebuild, copy edit or Git timestamp does not count. Keep a dated correction beside the affected claim. Explain what changed, why, and what is still uncertain. Preserve the precision of old dates. For multiple material changes, add a short history linking to each correction.

Use `draft: true` for unapproved public-source drafts. Never commit private evidence. Run `./tests/verify-landing.ps1 -Hugo hugo` and `node --test tests/writing-fixtures.mjs` with Hugo Extended 0.166.0 on PATH. The fixture suite copies the content tree to temporary directories.
