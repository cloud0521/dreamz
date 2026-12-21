# DreamZ performance audit

The source was measured before and after the changes using production builds on the same Windows machine. Deployment sizes are uncompressed decimal MB. Browser figures come from one cold-cache Chromium integration run per build, at a 390 × 844 viewport with the same local static server, no artificial network throttling, and a 1.2-second observation window after document load. Request counts and transferred JS/CSS cover same-origin resources. Transfer sizes include browser-reported protocol overhead and were not measured behind Vercel compression.

## Deployment output

| Output | Before | After |
| --- | ---: | ---: |
| DreamZ host pages and assets | 2.30 MB | 2.30 MB |
| Burgundy Romance | 10.91 MB | 7.00 MB |
| Timeless Ivory | 13.92 MB | 11.38 MB |
| Sage Garden | 18.41 MB | 18.22 MB |
| Midnight Elegance | 8.23 MB | 5.48 MB |
| Shared invitation music | 0 MB | 2.54 MB |
| **Total** | **53.77 MB** | **46.91 MB** |

The current root-toolchain build is **6,863,164 bytes (12.8%)** smaller than the original 53.77 MB output. Relative to the previous 47.16 MB build, consolidation and rebuilding reduced output by a further 246,813 bytes (0.5%). Images fell from 36.52 MB to 35.20 MB. Audio/video fell from 13.77 MB to 8.69 MB by eliminating two byte-identical music copies. The audit hashed each deployed image, font, and media file with SHA-256. Remaining exact duplicates account for 6.18 MB and were retained where the same file is emitted or addressed independently by different designs. The previous observed build duration was 15.24 s before and 13.38 s after; the current full clean-copy build completed successfully but a comparable duration was not separately recorded.

## Initial browser loading

| Page | Requests before → after | JS before → after | CSS before → after |
| --- | ---: | ---: | ---: |
| DreamZ home | 25 → 25 | 484.7 → 484.7 kB | 58.0 → 58.0 kB |
| Burgundy Romance | 11 → 9 | 553.3 → 346.0 kB | 37.1 → 37.1 kB |
| Timeless Ivory | 11 → 11 | 363.7 → 363.7 kB | 55.4 → 55.4 kB |
| Sage Garden | 66 → 22 | 284.0 → 284.0 kB | 83.7 → 83.7 kB |
| Midnight Elegance | 19 → 19 | 304.3 → 304.3 kB | 75.2 → 75.2 kB |

Each page requested resources only from its own invitation during initial loading. The shared track is requested on interaction. The main favicon now uses a 4,969-byte thumbnail of the original 568 kB artwork. The full-size image remains available to structured data. Burgundy no longer requests audio before the opening click. Invitation builds now use the root Vite and React toolchain; each invitation still emits an isolated page bundle to preserve its unique CSS and runtime behavior.

Sage Garden mounts its invitation sections when the opening sequence starts and attaches the existing motion observers at that point. The countdown, opening motion, and reduced-motion timing are retained. Both Burgundy attire illustrations and the Sage RSVP envelope changed to lossless WebP. Their decoded RGBA pixels and dimensions were compared to the originals.

## Cache and validation

Vercel is configured for immutable caching on the generated asset directories and content-addressed shared music. HTML, sitemap, robots, and RSVP routes keep their existing caching behavior. The centralized build hashes the audio, verifies that the demo bundle references the shared file, and verifies byte equality before removing each duplicate from the generated app directory. Standalone app sources retain their own audio fallback.

The root toolchain build and TypeScript checks passed. The build verified all four routes, showcase canonicals, indexing directives, sitemap entries, and nested resources. Before the build consolidation, all four opening flows were exercised in headless Chromium at phone and desktop widths. The playback calls used a test stub, and the audio URLs were verified independently. A byte-range request to shared audio returned HTTP 206 on the actual DreamZ dev server. Midnight's RSVP was submitted in demo mode with no live backend write. After consolidation, root development returned HTTP 200 for the homepage and all four invitation routes; the invalid-design API request returned HTTP 400 before any upstream call. No real RSVP was sent.

The local paint samples were too limited to establish a Core Web Vitals improvement. DreamZ home LCP was 6.27 s before and 6.21 s after in the single local run. Vercel compression, Lighthouse scores, real-user LCP/INP/CLS, live RSVP and dashboard calls, and physical-device playback were not measured. Production profiling of the remaining main-site JavaScript and font loading is the next opportunity to investigate its initial paint.

## Final modular build check (December 13, 2026)

The current `build/client` contains 39,787,206 bytes (39.79 MB) across 318 files. This is 7.37 MB smaller than the previously recorded 47.16 MB modular output and 13.98 MB smaller than the original 53.77 MB output. These figures describe generated deployment files before Vercel compression.

A second cold-cache Chromium run used the Vercel rewrite and security headers in a local static preview, with no network throttling. Each route got a cleared browser cache at 390 × 844 and 1440 × 900. Resource transfers were observed through the first 3.5 seconds after load. Browser timing values below are local paint and long-task observations; the TBT column is a long-task proxy, not a Lighthouse TBT result. Values in kB are binary KiB rounded to one decimal.

| Page | Viewport | JS | CSS | Images | Fonts | Audio | Other | Total | Requests | FCP | LCP | CLS | TBT proxy |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| DreamZ home | 390 × 844 | 167.3 | 11.3 | 248.0 | 0 | 0 | 13.4 | 440.0 | 34 | 144 ms | 144 ms | 0 | 0 ms |
| DreamZ home | 1440 × 900 | 167.3 | 11.3 | 248.0 | 0 | 0 | 13.4 | 440.0 | 34 | 128 ms | 128 ms | 0 | 23 ms |
| Burgundy Romance | 390 × 844 | 166.1 | 19.8 | 1,665.5 | 234.8 | 0 | 7.0 | 2,093.2 | 32 | 84 ms | 400 ms | 0 | 0 ms |
| Burgundy Romance | 1440 × 900 | 166.1 | 19.8 | 1,910.9 | 234.8 | 0 | 7.0 | 2,338.6 | 33 | 80 ms | 408 ms | 0 | 0 ms |
| Timeless Ivory | 390 × 844 | 166.3 | 24.0 | 1,936.8 | 56.3 | 0 | 7.1 | 2,190.5 | 31 | 72 ms | 408 ms | 0 | 0 ms |
| Timeless Ivory | 1440 × 900 | 166.3 | 24.0 | 1,555.4 | 56.3 | 0 | 7.1 | 1,809.1 | 30 | 76 ms | 396 ms | 0 | 0 ms |
| Sage Garden | 390 × 844 | 128.4 | 30.9 | 2,166.4 | 0 | 0 | 7.0 | 2,332.7 | 34 | 68 ms | 68 ms | 0 | 0 ms |
| Sage Garden | 1440 × 900 | 128.4 | 30.9 | 2,166.4 | 0 | 0 | 7.0 | 2,332.7 | 34 | 84 ms | 460 ms | 0 | 0 ms |
| Midnight Elegance | 390 × 844 | 164.1 | 30.5 | 404.4 | 156.7 | 0 | 7.0 | 762.7 | 41 | 96 ms | 96 ms | 0 | 0 ms |
| Midnight Elegance | 1440 × 900 | 164.1 | 30.5 | 519.5 | 156.7 | 0 | 7.0 | 877.8 | 41 | 72 ms | 412 ms | 0 | 0 ms |

The local environment could not fetch the site's Google Fonts stylesheets, so remote font transfer is not represented in these totals; the local invitation font files did load. Audio uses `preload="none"` and stayed at 0 bytes before music interaction; the shared music file is 2.54 MB and was not played during this read-only pass. No Lighthouse CLI or browser extension was available, so no Lighthouse performance score is reported.

All four invitation routes were additionally checked at 320, 375, 390, 430, 768, 1024, and 1440 CSS pixels. They rendered their matching design root and had no document or body width overflow at those widths. Browser checks exercised each cover/open action; they did not submit RSVPs, verify a live spreadsheet write, or measure physical-device audio playback. The local headless browser did not raise JavaScript exceptions for the tested route loads and openings.

