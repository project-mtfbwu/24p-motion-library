/** Shared helpers; no browser work until a component is mounted. */
export const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
export const duration=(o, fallback=280)=>Math.max(0,Number(o.duration??fallback));
export const nativeAnimate=(el,frames,opts={})=>el.animate(frames,{duration:opts.duration??280,easing:opts.easing??'ease-out',fill:opts.fill??'both'});
export const animate=(el,frames,o={},ms=280)=> (o.animate??nativeAnimate)(el,frames,{duration:reduced()?0:duration(o,ms),easing:o.easing??'ease-out',fill:'both'});
export function observe(el,cb,root=null){const io=new IntersectionObserver(([e])=>cb(e.isIntersecting),{root,threshold:.08});io.observe(el);return()=>io.disconnect()}
export function listen(el,type,fn,opts){el.addEventListener(type,fn,opts);return()=>el.removeEventListener(type,fn,opts)}
