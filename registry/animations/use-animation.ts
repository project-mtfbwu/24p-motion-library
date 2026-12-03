"use client";
import { useEffect, useRef } from "react";
// Mount an animation on an existing DOM node. Memoize options with useMemo.
export function useAnimation<T extends HTMLElement>(mount: (el: T, options?: any) => () => void, options?: any) {
  const ref = useRef<T>(null);
  useEffect(() => { if (ref.current) return mount(ref.current, options); }, [mount, options]);
  return ref;
}
