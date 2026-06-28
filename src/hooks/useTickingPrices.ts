import { useEffect, useRef, useState } from "react";
import { initialLiveCoins, stepCoin, type LiveCoin } from "../data/mockLive";

/** Drives the whole page's "live" coin prices on a shared interval. */
export function useTickingPrices(intervalMs = 1400): LiveCoin[] {
  const [coins, setCoins] = useState<LiveCoin[]>(initialLiveCoins);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced.current) return;
    const id = setInterval(() => {
      setCoins((prev) => prev.map((c) => (Math.random() < 0.7 ? stepCoin(c) : { ...c, dir: "flat" })));
    }, intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return coins;
}
