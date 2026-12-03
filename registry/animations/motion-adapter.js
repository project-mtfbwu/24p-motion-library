import { animate } from "motion/mini";
// Opt in only where needed; native WAAPI remains the default.
export function motionAnimate(el, frames, opts) {
  const controls = animate(el, frames, { duration: opts.duration / 1000, ease: opts.easing });
  return { cancel: () => controls.cancel() };
}
