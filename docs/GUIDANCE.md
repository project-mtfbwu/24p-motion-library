# Guidance Engine V1

North Star: discover what happens if I click, without interrupting normal browsing.

OFF by default. ON: transparent Canvas particle trail follows the pointer. Hover a marked target for 150ms: a 320px (viewport-limited) mini billboard expands from the exact pointer coordinates captured after the delay. Leave the target: collapse back to that origin. Escape, scrolling, and hidden tabs close the preview. Native cursor and original navigation stay intact.

## Integration
Import guidance-engine.js and cursor-trail.js (the importer resolves this). Include a stable root and a toggle. Example:
```html
<div id="guide-root">
  <button data-guide-toggle type="button" aria-pressed="false">Guidance OFF</button>
  <button data-guide="blueprint" type="button">Campaign Blueprint</button>
  <button data-guide="pointout" type="button">See how it works</button>
</div>
<script type="module">
  import { mount } from './src/animations/guidance-engine.js';
  const cleanup = mount(document.querySelector('#guide-root'), {
    accent: '#d9f762', duration: 280,
    registry: {
      blueprint: {src: '/media/oas_guidance_clip.mp4', text: 'Plan first. Spend later.'},
      pointout: {src: '/media/oas_pointout_clip.mp4', text: 'See how it works.'}
    }
  });
  // cleanup() when the root unmounts
</script>
```
For React use the client hook with a stable registry/options object. In production put the root on the layout, use a fixed floating toggle styled by the website, and mark only intentional hotspots. The engine does not style the toggle or automatically apply Moving Border: mount that module separately on marked controls if desired. The root bounds the particle canvas. Avoid huge document-sized canvases; production may need a viewport-based trail.

## Media
Create 3–6 second muted 640x360 billboard videos, listicles, before/after or simple point-outs. Prefer optimized MP4/H.264 or compatible WebM; target 50–150KB for simple clips, check actual readability and file size. Avoid GIF when video is smaller. Use versioned URLs on R2/CDN with correct Content-Type and CORS for fetch preloading. Example FFmpeg command:
```sh
ffmpeg -i input.mov -t 5 -vf "scale=640:360:force_original_aspect_ratio=decrease,pad=640:360:(ow-iw)/2:(oh-ih)/2" -r 24 -an -c:v libx264 -crf 24 -pix_fmt yuv420p -movflags +faststart output.mp4
```
Check final file size; CRF is not a guaranteed size target. The two provided sample videos are illustrative OAS creatives.

## V1 limits and future work
Current code prefetches first two registry entries after ON, skips prefetch with saveData, aborts requests and revokes object URLs on OFF. It has one video player and text fallback, not actual poster/double-buffer support. It does not have a viewport-aware scheduler yet. The particle trail currently continues underneath the preview. Test memory, touch behavior and rapid hover before release. Keyboard focus has a centered preview; reduced motion disables the particle trail and animation, but the user may still opt in to video. Add a separate no-motion media preference and accessible text equivalent for production. Touch preview should have a distinct tap target if normal navigation would leave the page.

Production next: two-layer media buffering, first-frame readiness, poster assets, visibility-driven prefetch, viewport canvas, mobile and Safari validation, analytics events and feature flag. These are planned, not implemented.
