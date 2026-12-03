# Animation catalog

All 12 starter implementations. Source is independent of website branding. References are design inspiration, not copied source.

## Moving Border

A traveling stroke around an existing button. Pauses offscreen.

- [Source](../registry/animations/moving-border.js) · [Markup example](../registry/examples/moving-border.html) · [Reference](https://ui.aceternity.com/components/moving-border)
- Technology: CSS / SVG
- Default preview duration: 3500 ms
- Source size: 1751 bytes (uncompressed, excluding shared helpers/dependencies/media)
- Registry dependencies: common.js

```js
mount(button, { accent: "#b9f36a", duration: 3500 })
```

## Scroll Expand

Media grows as it moves through the viewport. No scroll locking.

- [Source](../registry/animations/scroll-expand.js) · [Markup example](../registry/examples/scroll-expand.html) · [Reference](https://reactbits.dev/animations/scroll-expand)
- Technology: Native scroll / CSS
- Default preview duration: 280 ms
- Source size: 726 bytes (uncompressed, excluding shared helpers/dependencies/media)
- Registry dependencies: common.js

```js
mount(section, { scrollRoot: window }) // mark the media with data-expand
```

## Scroll Reveal

Reveal content once it enters the viewport.

- [Source](../registry/animations/scroll-reveal.js) · [Markup example](../registry/examples/scroll-reveal.html) · [Reference](https://reactbits.dev/text-animations/scroll-reveal)
- Technology: Motion Mini / WAAPI
- Default preview duration: 400 ms
- Source size: 627 bytes (uncompressed, excluding shared helpers/dependencies/media)
- Registry dependencies: common.js

```js
mount(section) // add data-reveal to headings or cards
```

## Scroll Stack

Stack sticky cards during natural scrolling.

- [Source](../registry/animations/scroll-stack.js) · [Markup example](../registry/examples/scroll-stack.html) · [Reference](https://reactbits.dev/components/scroll-stack)
- Technology: Native CSS
- Default preview duration: 280 ms
- Source size: 434 bytes (uncompressed, excluding shared helpers/dependencies/media)
- Registry dependencies: common.js

```js
mount(section) // use data-stack-card on children; parent must allow sticky positioning
```

## Cursor Trail

Transparent thinking particles that follow the pointer. No replacement cursor.

- [Source](../registry/animations/cursor-trail.js) · [Markup example](../registry/examples/cursor-trail.html) · [Reference](https://reactbits.dev/animations/pixel-trail)
- Technology: Canvas 2D
- Default preview duration: 280 ms
- Source size: 1914 bytes (uncompressed, excluding shared helpers/dependencies/media)
- Registry dependencies: common.js

```js
mount(container, { accent: "#b9e75c" })
```

## Guidance Engine

Opt-in cursor-origin micro-video with poster/text fallback.

- [Source](../registry/animations/guidance-engine.js) · [Markup example](../registry/examples/guidance-engine.html) · [Reference](https://developer.mozilla.org/en-US/docs/Web/API/HTMLVideoElement)
- Technology: Native JS + video
- Default preview duration: 280 ms
- Source size: 5298 bytes (uncompressed, excluding shared helpers/dependencies/media)
- Registry dependencies: cursor-trail

```js
mount(container, { registry: { blueprint: { src: "/media/blueprint.mp4", text: "Plan first." } }, mountTrail }) // data-guide-toggle + data-guide="blueprint"
```

## Magnetic Button

Small cursor-responsive translation, resets on exit.

- [Source](../registry/animations/magnetic-button.js) · [Markup example](../registry/examples/magnetic-button.html) · [Reference](https://motion.dev/docs/react-gestures)
- Technology: Motion Mini / WAAPI
- Default preview duration: 180 ms
- Source size: 619 bytes (uncompressed, excluding shared helpers/dependencies/media)
- Registry dependencies: common.js

```js
mount(button, { duration: 180 })
```

## Card Swap

User-controlled creative card sequence.

- [Source](../registry/animations/card-swap.js) · [Markup example](../registry/examples/card-swap.html) · [Reference](https://reactbits.dev/components/card-swap)
- Technology: Motion Mini / WAAPI
- Default preview duration: 280 ms
- Source size: 592 bytes (uncompressed, excluding shared helpers/dependencies/media)
- Registry dependencies: common.js

```js
mount(deck) // data-card and data-next elements
```

## Animated Stepper

Accessible step transitions with previous and next controls.

- [Source](../registry/animations/animated-stepper.js) · [Markup example](../registry/examples/animated-stepper.html) · [Reference](https://reactbits.dev/components/stepper)
- Technology: Motion Mini / WAAPI
- Default preview duration: 280 ms
- Source size: 905 bytes (uncompressed, excluding shared helpers/dependencies/media)
- Registry dependencies: common.js

```js
mount(form) // data-step, data-prev, data-next, data-progress; add your own validation
```

## Glass Reflection

A reflective highlight crosses a surface on hover.

- [Source](../registry/animations/glass-reflection.js) · [Markup example](../registry/examples/glass-reflection.html) · [Reference](https://reactbits.dev/animations/glare-hover)
- Technology: CSS / WAAPI
- Default preview duration: 550 ms
- Source size: 926 bytes (uncompressed, excluding shared helpers/dependencies/media)
- Registry dependencies: common.js

```js
mount(button)
```

## Split Text

Stagger words while preserving readable, accessible text.

- [Source](../registry/animations/split-text.js) · [Markup example](../registry/examples/split-text.html) · [Reference](https://reactbits.dev/text-animations/split-text)
- Technology: Motion Mini / WAAPI
- Default preview duration: 400 ms
- Source size: 884 bytes (uncompressed, excluding shared helpers/dependencies/media)
- Registry dependencies: common.js

```js
mount(plainTextHeading) // intended for text-only headings
```

## Page Transitions

A small entrance effect for newly mounted route content.

- [Source](../registry/animations/page-transitions.js) · [Markup example](../registry/examples/page-transitions.html) · [Reference](https://motion.dev/docs/react-animation)
- Technology: Motion Mini / WAAPI
- Default preview duration: 200 ms
- Source size: 272 bytes (uncompressed, excluding shared helpers/dependencies/media)
- Registry dependencies: common.js

```js
mount(newRouteElement) // call when your router mounts new page content
```
