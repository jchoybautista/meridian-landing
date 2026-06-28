import { useMemo } from "react";
import { CoinLogo, type CoinSymbol } from "../../CoinLogo";
import { Sparkline } from "./Sparkline";
import { formatPrice, formatPct, makeSpark, type LiveCoin } from "../../../data/mockLive";
import { Star } from "lucide-react";

const ROWS: CoinSymbol[] = ["BTC", "ETH", "SOL", "LINK", "AVAX"];

export function WatchlistMock({ coins }: { coins: LiveCoin[] }) {
  const sparks = useMemo(() => ROWS.map((s) => makeSpark(24, s.charCodeAt(0))), []);
  const list = ROWS.map((s) => coins.find((c) => c.symbol === s)!).filter(Boolean);

  return (
    <div className="flex h-full flex-col p-4">
      <div className="mb-3 flex items-center gap-2">
        <Star className="h-4 w-4 fill-brand text-brand" />
        <span className="text-sm font-semibold">My watchlist</span>
        <span className="ml-auto text-[10px] text-ink-muted">Synced</span>
      </div>
      <div className="flex flex-col">
        {list.map((c, i) => {
          const up = c.change24h >= 0;
          return (
            <div
              key={c.symbol}
              className="flex items-center gap-3 border-b border-line/60 py-2.5 last:border-0"
            >
              <CoinLogo symbol={c.symbol} size={28} />
              <div className="min-w-0">
                <div className="text-sm font-semibold leading-tight">{c.symbol}</div>
                <div className="truncate text-[11px] text-ink-muted">{c.name}</div>
              </div>
              <div className="ml-auto hidden sm:block">
                <Sparkline points={sparks[i]} up={up} />
              </div>
              <div className="w-[88px] text-right">
                <div className="text-sm font-semibold tabular-nums">${formatPrice(c.price)}</div>
                <div className={`text-[11px] font-semibold tabular-nums ${up ? "text-up" : "text-down"}`}>
                  {formatPct(c.change24h)}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
