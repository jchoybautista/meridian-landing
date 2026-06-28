import { CoinLogo, type CoinSymbol } from "../../CoinLogo";
import { formatPrice, formatPct, type LiveCoin } from "../../../data/mockLive";
import { Sparkles, TrendingUp } from "lucide-react";

const LIST: CoinSymbol[] = ["BTC", "ETH", "SOL", "BNB"];

export function DashboardMock({ coins }: { coins: LiveCoin[] }) {
  const list = LIST.map((s) => coins.find((c) => c.symbol === s)!);
  const fg = 72; // fear & greed (greed)

  return (
    <div className="grid h-full grid-cols-3 grid-rows-[auto_1fr] gap-2.5 p-3.5">
      {/* promo tile */}
      <div className="col-span-2 flex flex-col justify-between overflow-hidden rounded-lg bg-gradient-to-br from-brand via-indigo-600 to-violet-deep p-3 text-white">
        <span className="inline-flex w-fit items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[9px] font-medium backdrop-blur">
          <Sparkles className="h-2.5 w-2.5" /> Live market data
        </span>
        <div>
          <div className="text-sm font-extrabold leading-tight">Track every market in one place.</div>
          <span className="mt-1.5 inline-flex items-center gap-1 rounded bg-white/90 px-2 py-1 text-[10px] font-semibold text-brand">
            <TrendingUp className="h-3 w-3" /> Explore
          </span>
        </div>
      </div>

      {/* fear & greed */}
      <div className="card flex flex-col items-center justify-center gap-1 p-2">
        <div className="text-[9px] text-ink-muted">Fear & Greed</div>
        <div className="relative grid h-12 w-12 place-items-center">
          <svg viewBox="0 0 40 40" className="h-12 w-12 -rotate-90">
            <circle cx="20" cy="20" r="16" fill="none" stroke="#1F2937" strokeWidth="5" />
            <circle
              cx="20"
              cy="20"
              r="16"
              fill="none"
              stroke="#22C55E"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={`${(fg / 100) * 2 * Math.PI * 16} 999`}
            />
          </svg>
          <span className="absolute text-sm font-bold">{fg}</span>
        </div>
        <div className="text-[9px] font-semibold text-up">Greed</div>
      </div>

      {/* global stats */}
      <div className="card flex flex-col justify-center gap-0.5 p-3">
        <div className="text-[9px] text-ink-muted">Market cap</div>
        <div className="text-base font-bold">$2.71T</div>
        <div className="text-[10px] font-semibold text-up">+1.84%</div>
      </div>

      {/* prices list */}
      <div className="card col-span-2 flex flex-col p-2.5">
        <div className="mb-1 px-1 text-[9px] font-semibold uppercase tracking-wide text-ink-muted">
          Top coins
        </div>
        {list.map((c) => {
          const up = c.change24h >= 0;
          return (
            <div key={c.symbol} className="flex items-center gap-2 px-1 py-1">
              <CoinLogo symbol={c.symbol} size={18} />
              <span className="text-xs font-medium">{c.symbol}</span>
              <span className="ml-auto text-xs tabular-nums">${formatPrice(c.price)}</span>
              <span
                className={`w-12 text-right text-[10px] font-semibold tabular-nums ${
                  up ? "text-up" : "text-down"
                }`}
              >
                {formatPct(c.change24h)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
