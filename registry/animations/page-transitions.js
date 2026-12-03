import { reduced, duration, animate, observe, listen } from "./common.js";
export function mount(el,o={}){const target=el.querySelector('[data-route]')??el;const a=animate(target,{opacity:[0,1],transform:['translateY(8px)','translateY(0px)']},o,200);return()=>a.cancel()}
