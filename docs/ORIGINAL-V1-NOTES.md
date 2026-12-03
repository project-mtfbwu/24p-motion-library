# Motion Lab — selective animation registry (V1)
Each animation is an independent ES module exporting `mount(element, options) -> cleanup()`. The modules enhance your existing DOM, not a locked design. CSS design tokens are optional. The offline playground uses the native browser animation adapter; the optional Motion.dev adapter is exported for compatible components. No third-party component source has been copied: reference links are inspiration only.

## Install into an existing React / Next.js / Vite app
Copy `src/animations/` to your project. Import individual modules, not a barrel. For JavaScript, call mount after the DOM exists and call its cleanup on removal. For React use `use-animation.ts` (client-side only). Example:
```tsx
"use client";
import { useMemo } from "react";
import { useAnimation } from "./animations/use-animation";
import { mount } from "./animations/moving-border";
export function CTA() {
 const options = useMemo(() => ({ accent: "#c9f36b", duration: 3500 }), []);
 const ref = useAnimation<HTMLButtonElement>(mount, options);
 return <button ref={ref}>Explore</button>;
}
```
For Motion-compatible components, install `npm install motion` and import `motionAnimate` from `motion-adapter.js`, then pass `{animate: motionAnimate}` in options. The offline demo uses native WAAPI instead. React/TypeScript projects may need `allowJs` or a local declaration for JS modules. Do not call mount during server rendering. Dynamic import heavier modules when needed. Do not mount two effects that both write the same transform on one element; use nested wrappers.

## Guidance
Add a `data-guide-toggle` button and `data-guide="blueprint"` on relevant targets inside a root. Mount the engine with `{registry: {blueprint:{src:'/media/blueprint.mp4',text:'Plan first.'}}}`. Media URLs are supplied by the website; copy sample assets to `public/media/` or host production clips on R2. No guidance media loads until ON. The engine attempts to fetch the first two clips with abortable requests; cross-origin media needs CORS. Current implementation uses one video element and a text fallback, not full double buffering or a production viewport scheduler. It captures the cursor origin after the hover delay. Touch previews use tap; guidance does not prevent the target's normal click/navigation. Add a dedicated tap target if navigation immediately leaves a page.

## Validation before launch
Measure route-level gzip/brotli JS size including dependencies, LCP, INP, CLS and animation smoothness on real devices. Validate keyboard, screen reader, reduced motion, touch, Safari and Firefox. Avoid scroll locks and keep critical text visible even if scripts fail. The sample source byte counts are uncompressed and do not include runtime or media. Components are starter implementations, not third-party library equivalents or production certified.
