# Repeatable browser capture harness

Use the existing `cua_repl` browser and documented viewport capability. Browser control and screenshots must stay in `cua_repl`; do not use a separate Playwright/CDP client.

For each round, create `cook/stills/rNN`. Set viewport to 1440 × 1000, navigate to the local preview root, and save `tab.screenshot({fullPage:false})` as `desktop.jpg` and `tab.screenshot({fullPage:true})` as `full.jpg`. Read layout metrics with the read-only DOM evaluate API. Click the actual theme button for a light screenshot and return to dark before mobile capture. Set viewport to 390 × 844 and capture `mobile.jpg` plus `mobile-full.jpg`. Reset the viewport afterwards.

Use `node:fs/promises` only to write screenshot bytes returned by the supported browser API. The UI drawing, scrolling, theme changes, and all DOM reads use the documented CUA API. For full-page phone captures, read the document client width and scroll height, then pass those as the documented screenshot `clip` alongside `fullPage: true` to avoid trailing capture padding.

References retain their native viewports. Capture the candidate again at 1127 × 893 as `S01.jpg` and 1280 × 720 as `S02.jpg` for reference-matched comparisons. Use 1440 × 1000 for the additional desktop still. Confirm DOM width/height after setting viewport and taking a state observation.

Run comparisons with the repeatable PowerShell harness (ffmpeg is unavailable):

```powershell
./cook/compare.ps1 -Reference cook/refs/R01.jpg -Candidate cook/stills/rNN/S01.jpg -Output cook/compare/rNN/msar.jpg
./cook/compare.ps1 -Reference cook/refs/R02.jpg -Candidate cook/stills/rNN/S02.jpg -Output cook/compare/rNN/kiriti.jpg
```

Each comparison writes a JPEG and JSON with the 4 × 4 region HSV saturation/value measurements. These are measured color differences, not visual-quality or similarity scores.
