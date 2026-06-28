import { CoinLogo, COIN_BRAND, type CoinSymbol } from "../../CoinLogo";
import { formatPct, type LiveCoin } from "../../../data/mockLive";

const HOLDINGS: { symbol: CoinSymbol; amount: number }[] = [
  { symbol: "BTC", amount: 0.42 },
  { symbol: "ETH", amount: 3.1 },
  { symbol: "SOL", amount: 28 },
  { symbol: "LINK", amount: 120 },
];

export function PortfolioMock({ coins }: { coins: LiveCoin[] }) {
  const rows = HOLDINGS.map((h) => {
    const coin = coins.find((c) => c.symbol === h.symbol)!;
    return { ...h, coin, value: coin.price * h.amount };
  });
  const total = rows.reduce((s, r) => s + r.value, 0);
  const dayChange = rows.reduce((s, r) => s + r.value * (r.coin.change24h / 100), 0);
  const dayPct = (dayChange / total) * 100;

  // donut arcs
  let acc = 0;
  const R = 34;
  const C = 2 * Math.PI * R;

  return (
    <div className="flex h-full flex-col p-4">
      <div className="mb-3 text-sm font-semibold">Portfolio</div>
      <div className="flex items-center gap-4">
        {/* donut */}
        <svg width="92" height="92" viewBox="0 0 92 92" className="-rotate-90">
          {rows.map((r) => {
            const frac = r.value / total;
            const dash = frac * C;
            const el = (
              <circle
                key={r.symbol}
                cx="46"
                cy="46"
                r={R}
                fill="none"
                stroke={COIN_BRAND[r.symbol] === "#000000" ? "#9945FF" : COIN_BRAND[r.symbol]}
                strokeWidth="11"
                strokeDasharray={`${dash} ${C - dash}`}
                strokeDashoffset={-acc}
              />
            );
            acc += dash;
            return el;
          })}
        </svg>
        <div>
          <div className="text-[11px] text-ink-muted">Total value</div>
          <div className="text-2xl font-extrabold tabular-nums">
            ${total.toLocaleString("en-US", { maximumFractionDigits: 0 })}
          </div>
          <div className={`text-xs font-semibold tabular-nums ${dayPct >= 0 ? "text-up" : "text-down"}`}>
            {formatPct(dayPct)} today (${Math.abs(dayChange).toLocaleString("en-US", { maximumFractionDigits: 0 })})
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-col">
        {rows.map((r) => (
          <div key={r.symbol} className="flex items-center gap-3 border-t border-line/60 py-2 text-sm first:border-0">
            <CoinLogo symbol={r.symbol} size={22} />
            <span className="font-medium">{r.symbol}</span>
            <span className="text-[11px] text-ink-muted">
              {r.amount} {r.symbol}
            </span>
            <span className="ml-auto font-semibold tabular-nums">
              ${r.value.toLocaleString("en-US", { maximumFractionDigits: 0 })}
            </span>
            <span className="w-12 text-right text-[11px] text-ink-muted tabular-nums">
              {((r.value / total) * 100).toFixed(0)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
