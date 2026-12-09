"use client";

import { useEffect, useRef, useState } from "react";

type CountUpProps = {
  /** Final number to count up to. */
  value: number;
  /** Rendered directly after the number, e.g. "+". */
  suffix?: string;
  /** Animation length in milliseconds. */
  duration?: number;
};

/**
 * Counts from 0 to `value` the first time it enters the viewport.
 * Respects the user's reduced-motion preference by showing the final
 * figure immediately instead of animating.
 */
export default function CountUp({
  value,
  suffix = "",
  duration = 1500,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  const frame = useRef(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      frame.current = requestAnimationFrame(() => setDisplay(value));
      return () => cancelAnimationFrame(frame.current);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || started.current) return;

        started.current = true;
        observer.disconnect();

        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(value * eased));

          if (progress < 1) {
            frame.current = requestAnimationFrame(tick);
          }
        };

        frame.current = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [value, duration]);

  return (
    <span ref={ref}>
      <span aria-hidden="true">
        {display}
        {suffix}
      </span>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </span>
  );
}
