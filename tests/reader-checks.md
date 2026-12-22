# Private preview checks

Serve the minified production output on loopback. Before navigation, deny off-site requests (including analytics and ads), disable form submissions and suppress referrers. Repeat with scripts disabled. Never submit the contact or subscription forms.

## Starting point

Refreshed master 6ccae1b, PaperMod d3768854 and Hugo Extended 0.166.0. The landing, SEO and support checks passed. The Cloudflare response matched the homepage text, stylesheet after newline normalization and all 101 Atlas nodes. Cloudflare rewrites the email link. The response did not expose a deployment commit. The dev workflow can deploy and syndicate, and the main workflow can syndicate.

At 360 CSS pixels the case study listed totals and rollback safeguards without a specific dependency. Writing had 105 entries and no guided route. Day 88 had neither a version notice nor a correction prompt. These are automated observations, with no reader participants.

## Reading checks

### Layout checks

On Day 99, compare the first data table and code sample at 320, 360, 768 and 1440 CSS pixels in both themes. Recheck at 400% browser zoom from 1280 pixels. Tab to the table, scroll it with the arrow keys, select code, then check Copy against the code column without line numbers. Nested samples should stay inside their parent. At 1440 the paragraph measures 790 pixels and the wide examples measure 1100. At 320 the content stays within 276 pixels and the table scrolls locally. Chrome passed these viewport, selection and copy checks using an isolated clipboard stub.

Double the browser text size in both themes. Check 0/O and 1/l/I in code, long class names and visible keyboard focus. With images blocked, describe the orange and blue lines on Day 68 and the queue, audio handoff and status polling on Day 88. Compare with the images enabled. With the original fixed sizes, changing the root font size left Day 99 at 17/13 px on a phone. The revised prose and code scale from 17/14 to 34/28 px and from 18/15 to 36/30 on desktop. The guide paths had no page overflow at 320 or 1440 px.

### Production stories

Before a trigger story can go live, identify one real writer and downstream consumer, the observation that would have stopped removal, how it was ruled out, the team's sequence, Mohibul's role, rollback boundary and measurement window. Separate the full cleanup's 68 million records, eight triggers, four tables and roughly 1.8 million monthly writes from the estimated storage and annual savings. Ask a reviewer which decision they would challenge, one stop condition and one estimate.

For the next production brief, sketch revision A, summary A, revision B and a late retry of A. Ask which result should remain visible. Confirm actual behavior and disclosure limits before describing any implementation. Keep the synthetic exercise separate from the production account.

## Local results, December 22, 2026

The checks below used a local production build in headless Chrome with third parties blocked. Phone checks used touch emulation. No reader was contacted and no private reports were available. Automated navigation establishes reachability only.

| Task | Before | Local preview |
| --- | --- | --- |
| Trace one portfolio decision | The case study gives totals. The Atlas has a key and topic index. | Database story withheld. In an isolated build the Atlas draft linked both ways with scripts disabled. Days 6 and 7 share sequence and topic edges. The topic list accepts taps and keyboard activation. The canvas has no individual node tab stops. Use the fallback list without scripts. Author review is pending. |
| Investigate rising heap use | No search or guide in Writing. | Before adding guides, Day 66 ranked second for the heap-dump task. With guides, the pilot ranked third and Day 66 stayed second. Writing and the Atlas each reached Day 66 in two taps, Day 60 in one more and the checklist from Day 63. Each of the six entry and guide combinations returned to its checklist without scripts. |
| Check the Day 88 claim | No version warning or article correction link. | The Gemini 1.5 warning precedes the contents and first sample. The address and encoded article URL work without scripts. Synthetic corrections with and without a public credit rendered without correspondence. No mail client or form submission was used. |

Repeat the search before the index loads, with a missing or malformed index, after clearing a query and with no matches. Follow a result by keyboard. Follow a related article, try a nested missing page and use Topics with scripts disabled. The local checks passed. On `/blog/`, the inline search fetched the index once after two or more characters and reused it across queries. Browsing the archive and opening a normal article made no index request. The homepage, résumé checksum, newsletter anchor, work and contact destinations, Person schema, 105 existing post paths, 51 archive anchors, feed entries, crawler rules and 101 Atlas identities and labels survived. The new note rotates into the four most recent posts. The baseline and live homepage have no newsletter signup URL in the Latent Abstractions section. Confirm the intended destination separately.

### Reproduction checks

- The HotSpot 11 example printed 64 and 0. The dumps contained 64 and zero matching 64 KiB test arrays respectively. Clearing the list removed the reference. A production leak cannot be diagnosed from these two synthetic runs.
- The concurrency exercise ran with Microsoft OpenJDK 21.0.8 on loopback. The selector handler spins on the serving thread, so the prediction was that it would take longer. One batch of 40 requests took 0.230 s on the virtual-thread server and 0.438 s on the event loop. These short, different workloads cannot reproduce the original four-phase comparison. The first technical dead end was the Day 99 benchmark instructions. The linked revision lacks the runner. The revised article flags that limitation and points to the guide.
- For the hypothetical AI exercise, a revised instruction invalidates the assumptions behind the old summary, index entries and pending action. Check whether the reader can separate the case study from the workshop and the proposed revision check.
- OpenJDK 11 printed `ready=true, current=false` for the note. A second reader has yet to reproduce it. The note appears once in each home feed, search, Writing and Short notes. All 106 eligible articles had distinct 1200 × 630 cards with matching social and schema URLs. Four pilot cards and long titles were inspected at 320 px. A one-title change replaced one card.
- Chromium at 400% zoom from 1280 px reported a 320 px document and a 406 px table in both themes. No horizontal document scrolling was needed.

### Script inventory and Lighthouse

The live archive and Day 88 reference Google Analytics via googletagmanager.com, AdSense via googlesyndication.com and X via static.ads-twitter.com. The project head extension owns the Google includes. The footer includes the Twitter pixel partial. The Cloudflare analytics snippet is commented out. The same three script hosts appeared as blocked requests locally before and after. The Atlas also references Google Fonts and jsDelivr. The interactive check supplied the existing Cytoscape script from a local copy. The privacy page mentions analytics, third-party services and direct contact in general terms. Review the specific ad and X integrations against that wording separately. References and attempted requests cannot establish what providers collect.

Mobile Lighthouse 13.9.1 used the same loopback server, blocked destinations and default mobile settings. Two paired runs gave the ranges below. Small variations between runs do not establish a trend.

| Page | Performance before → after | Accessibility before → after | Layout shift before → after |
| --- | --- | --- | --- |
| Writing | 100 → 100 | 100 → 100 | 0.0105 → 0 |
| Day 99 | 97–98 → 98 | 91 → 92 | 0.0019–0.0062 → 0.0072–0.0167 |

Day 99 varied across runs. Lighthouse identified the new version blockquote in the repeat, and the baseline included the wordmark and opening paragraph. No additional script destinations appeared. Recheck the warning with cold local fonts before changing its position.

### Next reader check

Start each person on the relevant entry page with analytics blocked. Record only the task, attempts, number who found the destination, number who completed it and first wrong page label. No names, queries, free text or recordings. No human attempts or wrong turns have been observed yet.

1. Ask for the author's role, an observation and a limit behind a portfolio claim.
2. Ask how to investigate heap growth. Count finding Day 66 separately from returning to the checklist and explaining the two runs.
3. Ask whether Day 88 is current and how to challenge a claim without sending anything.

The next change to test is a symptom-based guide label in Writing. Compare its find rate with the current title before changing navigation. If readers find the article but cannot explain the dumps, revise the checklist instead. Repeat after two weeks if a reader review is authorized. Aggregate views alone cannot show completion.

### Verification commands

With the pinned theme initialized, put Hugo Extended 0.166.0 on PATH and run `./tests/verify-landing.ps1 -Hugo hugo` followed by `node --test tests/writing-fixtures.mjs`. The former checks one production build. The latter creates disposable builds for withheld and malformed content. The final local run passed 7 landing checks, 9 writing checks, 16 fixture checks, the SEO suite and the support suite. Existing language deprecations and omitted raw HTML on Days 71 and 95 still produce warnings.
