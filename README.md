# 24p Motion Library

A lightweight, source-first motion design system for OAS, PurpleGuide, SourceJay, the universal LMS and future websites.

**Build once. Select what you need. Copy into the target project's `src/animations/`. Customize locally.** No global runtime or backend is needed.

## Start here

1. [Motion Library 101](docs/101.md) — beginner-friendly walkthrough with working import examples.
2. [Animation catalog](docs/CATALOG.md) — all 12 effects, references and integration markers.
3. [Performance & release checklist](docs/PERFORMANCE.md) — testing, accessibility and pre-launch requirements.
4. [Guidance Engine](docs/GUIDANCE.md) — cursor companion, point-of-hover video zoom and media setup.
5. [Original V1 notes](docs/ORIGINAL-V1-NOTES.md) — implementation notes preserved from the first prototype.

## Preview the animations

```sh
git clone https://github.com/project-mtfbwu/24p-motion-library.git
cd 24p-motion-library
```

Open `index.html` in a modern browser. It is a self-contained playground with 12 live previews, 5 website presets, adjustable duration/easing/accent, and ZIP export. No npm install is required for the playground. If local file restrictions cause trouble, run `python3 -m http.server 8000` from this directory and open http://localhost:8000.

Choose the desired animations, export the ZIP, extract into your website. Or use the source importer below.

## Selectively import from source

Node.js 18+ is sufficient for the importer; no dependencies required.

```sh
# List the catalog
node scripts/import.mjs --list

# From this repository, copy selected modules to another existing project
node scripts/import.mjs --target ../oas-website moving-border scroll-expand scroll-reveal guidance-engine

# Optional Motion.dev adapter (install motion in the TARGET project)
node scripts/import.mjs --target ../purpleguide --motion scroll-reveal animated-stepper

# Inspect planned files without writing
node scripts/import.mjs --dry-run --target ../sourcejay moving-border
```

Guidance automatically includes cursor-trail and sample MP4 assets. Common helpers, React hook, example markup and an import record are included. Existing different files are never overwritten: review and merge changes manually. The importer creates no runtime dependency on this repository. It does not modify package.json or install packages.

## Stack

| Layer | Choice |
|---|---|
| Simple effects | CSS / SVG / browser APIs |
| Primary advanced motion | Motion.dev (optional motion/mini adapter) |
| Cursor | Canvas 2D, requestAnimationFrame |
| Scroll | Native scroll, IntersectionObserver, CSS sticky |
| Media | Native HTML5 video; production Cloudflare R2/CDN |
| React | Client-side hook, individual source imports |
| Catalog | JSON + native HTML playground |

React Bits, Aceternity, Codrops and Motion are design references, not copied third-party components. The shipped starter modules are our own implementations. Respect upstream licenses if importing third-party source in the future; see the existing [LICENSE](LICENSE).

## Structure

```text
index.html                 Offline Motion Lab
registry/
  registry.json            Metadata, markers, references
  animations/              Individual source modules
  examples/                Markup snippets (not standalone pages)
public/media/              Two sample five-second clips
scripts/import.mjs         Selective source importer
docs/                      101, catalog, guidance, performance
motion-lab-master.zip      Original archived V1 download
```

## Status

V1 is a starter library, not production-certified. Earlier prototype checks passed in Chromium. Production React/Next.js integration, Motion adapter, Safari, Firefox, physical mobile devices, slow-network/CDN benchmarks and full accessibility testing remain required. Guidance uses one video player plus text fallback; production double buffering and viewport-aware preloading are future work.

Release effects in each website's final pre-launch phase, behind feature flags where possible. Make UX useful, keep motion intentional and measure actual performance rather than assuming it is lag-free.
