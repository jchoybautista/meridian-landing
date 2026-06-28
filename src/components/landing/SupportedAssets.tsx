import { CoinLogo } from "../CoinLogo";
import { COINS, STOCKS } from "../../data/coins";

export function SupportedAssets() {
  const coinRow = [...COINS, ...COINS];
  const stockRow = [...STOCKS, ...STOCKS];

  return (
    <section className="border-y border-white/5 bg-card/30 py-14">
      <div className="mx-auto max-w-content px-5 text-center sm:px-8">
        <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
          Thousands of assets, one workspace
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          Top crypto and the stocks you follow — all streaming side by side.
        </p>
      </div>

      {/* coins marquee */}
      <div className="relative mt-9 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-base to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-base to-transparent" />
        <div className="marquee-track animate-marquee-slow">
          {coinRow.map((c, i) => (
            <div key={`${c.symbol}-${i}`} className="mx-3 flex items-center gap-2 rounded-full border border-white/8 bg-card px-4 py-2">
              <CoinLogo symbol={c.symbol} size={24} />
              <span className="text-sm font-semibold">{c.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* stocks marquee (reverse-ish, faster) */}
      <div className="relative mt-4 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-base to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-base to-transparent" />
        <div className="marquee-track animate-marquee">
          {stockRow.map((s, i) => (
            <div key={`${s}-${i}`} className="mx-3 flex items-center gap-2 rounded-full border border-white/8 bg-card px-4 py-2">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-elevated text-[10px] font-bold text-ink-muted">
                {s.slice(0, 2)}
              </span>
              <span className="text-sm font-semibold">{s}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
