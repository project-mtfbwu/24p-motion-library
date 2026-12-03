# Performance and release policy

## Principle
A beautiful site should not download an entire animation catalog. Native CSS first, then native APIs, then Motion Mini / lazy Motion only when required. React Bits and Aceternity are selective inspiration; don't copy whole libraries by default. Maintain brand tokens and individual imports.

## Targets (not measured guarantees)
- Additional initial motion JS: <= 15 KB compressed where practical.
- Guidance video requests while OFF: zero; no heavy media preload on initial site load.
- Clip target: 50–150 KB for simple five-second creative.
- 60 FPS where supported; never trade usable scrolling or input for a decorative effect.
- LCP <= 2.5 s, INP <= 200 ms, CLS <= 0.1 at p75 real visits; aspirational 1.8 s / 100 ms / 0.05.
- No layout shift caused by the guidance overlay.

## Test procedure
1. Establish baseline with animations disabled; run production build and record route-specific gzip/Brotli JS size, requests and media bytes.
2. Enable each effect individually. Compare mobile/desktop using DevTools and Lighthouse. For INP use real-user data or representative interaction traces; Lighthouse TBT is not INP.
3. Test mid/low-tier Android, iOS Safari, Chromium, Firefox, slow network, save-data and CPU throttling. Observe long tasks, dropped frames and memory with rapid navigation.
4. Confirm cleanup on unmount, no duplicate listeners, hidden tab pause, offscreen behavior, reduced-motion preference, keyboard, focus visibility, touch and screen reader paths.
5. Ensure content is readable before JS and if animation initialization fails. Use static fallback for unsupported effects.
6. For video: check muted/inline playback, first frame, poster/text fallback, codec compatibility and cancellation. Ensure OFF never downloads video.
7. Use feature flags and a rollback path. Re-test key CTAs and analytics before launch.

## Component intake
Record id, source/reference, license, supported options, required markup, dependencies, native vs optional Motion path, measured size, mobile and accessibility behavior, cleanup and failure mode. Keep imported third-party licenses separate. Do not claim a component is production-ready until verified on target site.

## Known V1 limits
Existing previews and ZIP export passed prior Chromium checks. Motion adapter, Safari, Firefox, physical mobile, real-world performance and production framework integration are pending. Continuous cursor canvas and scroll handlers should be profiled before release; scroll-expand currently recalculates on scroll and does not gate on viewport visibility. Avoid stacking heavy effects. No production benchmarking has been performed in this repository.
