/**
 * Animated mock-data generators. Everything that looks "live" on the page
 * (ticking prices, candles, heatmap, sparklines) is driven from here — no
 * backend, no API keys, so the page always runs.
 */
import { COINS, type CoinSeed } from "./coins";

export interface LiveCoin extends CoinSeed {
  dir: "up" | "down" | "flat";
}

/** Nudge a price by a small random-walk step and recompute the 24h change. */
export function stepCoin(c: LiveCoin): LiveCoin {
  const volatility = 0.0016; // ~0.16% per tick
  const drift = (Math.random() - 0.5) * 2 * volatility;
  const nextPrice = Math.max(c.price * (1 + drift), 0.0001);
  const delta = nextPrice - c.price;
  const dir: LiveCoin["dir"] =
    Math.abs(delta) < c.price * 0.00001 ? "flat" : delta > 0 ? "up" : "down";
  // 24h change drifts gently around its seed.
  const nextChange = c.change24h + drift * 100 * 0.6;
  return { ...c, price: nextPrice, change24h: nextChange, dir };
}

export function initialLiveCoins(): LiveCoin[] {
  return COINS.map((c) => ({ ...c, dir: "flat" }));
}

/** A short OHLC candle series for the chart mockup. */
export interface Candle {
  o: number;
  h: number;
  l: number;
  c: number;
}

export function makeCandles(count: number, start = 100, vol = 4): Candle[] {
  const out: Candle[] = [];
  let prev = start;
  for (let i = 0; i < count; i++) {
    const o = prev;
    const c = o + (Math.random() - 0.48) * vol;
    const h = Math.max(o, c) + Math.random() * vol * 0.6;
    const l = Math.min(o, c) - Math.random() * vol * 0.6;
    out.push({ o, h, l, c });
    prev = c;
  }
  return out;
}

export function nextCandle(prev: Candle, vol = 4): Candle {
  const o = prev.c;
  const c = o + (Math.random() - 0.48) * vol;
  const h = Math.max(o, c) + Math.random() * vol * 0.6;
  const l = Math.min(o, c) - Math.random() * vol * 0.6;
  return { o, h, l, c };
}

/** A smooth sparkline path (0..1 normalized) of `n` points. */
export function makeSpark(n: number, seed = Math.random() * 100): number[] {
  const pts: number[] = [];
  let v = 0.5;
  let s = seed;
  for (let i = 0; i < n; i++) {
    s = (s * 9301 + 49297) % 233280;
    const r = s / 233280;
    v = Math.min(0.95, Math.max(0.05, v + (r - 0.5) * 0.22));
    pts.push(v);
  }
  return pts;
}

export function sparkToPath(pts: number[], w: number, h: number): string {
  const step = w / (pts.length - 1);
  return pts
    .map((p, i) => `${i === 0 ? "M" : "L"} ${(i * step).toFixed(1)} ${((1 - p) * h).toFixed(1)}`)
    .join(" ");
}

export function formatPrice(p: number): string {
  if (p >= 1000) return p.toLocaleString("en-US", { maximumFractionDigits: 0 });
  if (p >= 1) return p.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return p.toLocaleString("en-US", { minimumFractionDigits: 4, maximumFractionDigits: 4 });
}

export function formatPct(p: number): string {
  return `${p >= 0 ? "+" : ""}${p.toFixed(2)}%`;
}
