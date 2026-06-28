import { useEffect, useState } from "react";
import { COINS } from "../../../data/coins";
import { formatPct } from "../../../data/mockLive";

interface Cell {
  symbol: string;
  change: number;
  span: string; // tailwind col/row span classes
}

const LAYOUT: Record<string, string> = {
  BTC: "col-span-3 row-span-2",
  ETH: "col-span-3 row-span-2",
  SOL: "col-span-2 row-span-1",
  BNB: "col-span-2 row-span-1",
  XRP: "col-span-2 row-span-1",
  DOGE: "col-span-2 row-span-1",
  ADA: "col-span-2 row-span-1",
  AVAX: "col-span-2 row-span-1",
};

const ORDER = ["BTC", "ETH", "SOL", "BNB", "XRP", "DOGE", "ADA", "AVAX"];

function cellColor(change: number) {
  const a = Math.min(Math.abs(change) / 6, 1) * 0.5 + 0.12;
  return change >= 0 ? `rgba(34,197,94,${a})` : `rgba(239,68,68,${a})`;
}

export function HeatmapMock() {
  const [cells, setCells] = useState<Cell[]>(() =>
    ORDER.map((s) => ({
      symbol: s,
      change: COINS.find((c) => c.symbol === s)!.change24h,
      span: LAYOUT[s],
    })),
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setCells((prev) =>
        prev.map((c) => ({ ...c, change: c.change + (Math.random() - 0.5) * 0.5 })),
      );
    }, 1600);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex h-full flex-col p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-semibold">Market-cap heatmap</span>
        <span className="text-[10px] text-ink-muted">24h change</span>
      </div>
      <div className="grid flex-1 auto-rows-fr grid-cols-6 gap-1.5">
        {cells.map((c) => (
          <div
            key={c.symbol}
            className={`${c.span} flex flex-col items-center justify-center rounded-lg transition-colors duration-700`}
            style={{ background: cellColor(c.change) }}
          >
            <span className="text-sm font-bold">{c.symbol}</span>
            <span
              className={`text-[11px] font-semibold tabular-nums ${
                c.change >= 0 ? "text-up" : "text-down"
              }`}
            >
              {formatPct(c.change)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
