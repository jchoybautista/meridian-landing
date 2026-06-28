import { useEffect, useState } from "react";

/** Cycles an index 0..count-1 on an interval — drives the auto-navigating tour. */
export function useAutoTour(count: number, intervalMs = 3200): [number, (i: number) => void] {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), intervalMs);
    return () => clearInterval(id);
  }, [count, intervalMs, paused]);

  // Manual selection briefly pauses auto-advance so a click feels intentional.
  const select = (i: number) => {
    setIndex(i);
    setPaused(true);
    window.setTimeout(() => setPaused(false), 6000);
  };

  return [index, select];
}
