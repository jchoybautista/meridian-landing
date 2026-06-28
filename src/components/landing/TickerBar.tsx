import { CoinLogo } from "../CoinLogo";
import { formatPrice, formatPct, type LiveCoin } from "../../data/mockLive";

function TickerItem({ c }: { c: LiveCoin }) {
  const positive = c.change24h >= 0;
  return (
    <div className="flex items-center gap-2.5 px-5">
      <CoinLogo symbol={c.symbol} size={22} />
      <span className="text-sm font-semibold text-ink">{c.symbol}</span>
      <span className="text-sm tabular-nums text-ink-muted">${formatPrice(c.price)}</span>
      <span className={`text-xs font-semibold tabular-nums ${positive ? "text-up" : "text-down"}`}>
        {formatPct(c.change24h)}
      </span>
    </div>
  );
}

export function TickerBar({ coins }: { coins: LiveCoin[] }) {
  // Two copies back-to-back so the marquee loops seamlessly (-50% translate).
  const row = [...coins, ...coins];
  return (
    <div className="relative border-y border-white/5 bg-card/60 py-3">
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-base to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-base to-transparent"
        aria-hidden
      />
      <div className="marquee-track animate-marquee">
        {row.map((c, i) => (
          <TickerItem key={`${c.symbol}-${i}`} c={c} />
        ))}
      </div>
    </div>
  );
}
