"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counts from the number currently on screen to the new value, with an optional "pop".
 * Writes straight to the DOM each frame (no React re-render per frame), and keeps going
 * smoothly if the value changes again mid-count.
 */
export function AnimatedNumber({
  value,
  format,
  duration = 650,
  pop = false,
  className = "",
}: {
  value: number;
  format: (n: number) => string;
  duration?: number;
  pop?: boolean;
  className?: string;
}) {
  const el = useRef<HTMLSpanElement>(null);
  // What's on screen right now (mid-animation values included)
  const shown = useRef(value);
  // React only renders the first value; after that the effect owns the text
  const [initial] = useState(value);

  useEffect(() => {
    const node = el.current;
    if (!node) return;
    const from = shown.current;
    if (from === value) {
      node.textContent = format(value);
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      shown.current = value;
      node.textContent = format(value);
      return;
    }
    if (pop) {
      node.animate([{ transform: "scale(1)" }, { transform: "scale(1.08)" }, { transform: "scale(1)" }], { duration: 450, easing: "ease-out" });
    }
    const start = performance.now();
    let raf = 0;
    let last = node.textContent;
    const tick = (t: number) => {
      // rAF time can be a hair earlier than `start`, so clamp at 0 (no dip below the old value)
      const k = Math.min(1, Math.max(0, (t - start) / duration));
      const eased = 1 - Math.pow(1 - k, 3);
      shown.current = from + (value - from) * eased;
      // Only touch the DOM when the visible text changes (most frames it doesn't)
      const text = format(shown.current);
      if (text !== last) node.textContent = last = text;
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration, format, pop]);

  return (
    <span ref={el} className={`inline-block tabular-nums ${className}`}>
      {format(initial)}
    </span>
  );
}
