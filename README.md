# Mohibul Hassan's Blog

Personal website and writing archive for Mohibul Hassan Chowdhury.

The site is built with [Hugo](https://gohugo.io/) and the [PaperMod](https://adityatelange.github.io/hugo-PaperMod/) theme, then deployed to Netlify.

## Development

Use Hugo extended 0.166.0, matching the Netlify build.

Run a local preview:

```powershell
hugo server
```

Run a production build:

```powershell
hugo --gc --minify --enableGitInfo
```

Verify the homepage against a separate production build, including links, feeds, and the existing SEO and support checks:

```powershell
./tests/verify-landing.ps1
# Or use Hugo from PATH:
./tests/verify-landing.ps1 -Hugo hugo
```

This writes to the ignored `.tools/landing-production` directory, so a running local preview cannot overwrite the output being checked.

Homepage copy, tools, and selected articles live in `data/home.yml`. Selected articles must already be published; Hugo reports an error if a selected source is missing or a draft. The homepage has its own layout and stylesheet, while articles and archives retain PaperMod.

The default homepage uses the expressive motion variant. The system sketch repeats its request flow with a two-second pause between cycles. Click the diagram, or press Enter or Space while it has focus, to pause or resume playback. The loop pauses offscreen, in background tabs, during keyboard navigation, and for reduced motion or printing.

The homepage uses self-hosted [DM Sans](https://fonts.google.com/specimen/DM+Sans) and [Caveat](https://fonts.google.com/specimen/Caveat), distributed under the SIL Open Font License. The font files and licenses are in `static/fonts/`. The interface illustration is original SVG code. Existing writing and site content retain the rights below.

## Rights

All original writing and site content are owned by Mohibul Hassan Chowdhury. All rights reserved unless a specific page says otherwise.
