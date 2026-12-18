"use client";

import { useEffect, useState } from "react";

/** Count from 0 to `target` over `durationMs`, jumping immediately under reduced motion. */
export function useCountUp(
  target: number | null,
  active: boolean,
  durationMs = 600,
): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (target === null || !active) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }

    let frame = 0;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      const eased = 1 - (1 - t) ** 3;
      setValue(Math.round(target * eased));
      if (t < 1) {
        frame = requestAnimationFrame(step);
      }
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, active, durationMs]);

  return value;
}
