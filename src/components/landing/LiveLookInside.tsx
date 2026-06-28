import { AnimatePresence, motion } from "framer-motion";
import { LayoutDashboard, Grid3x3, CandlestickChart, Wallet, Star } from "lucide-react";
import type { LiveCoin } from "../../data/mockLive";
import { useAutoTour } from "../../hooks/useAutoTour";
import { Logo } from "../Logo";
import { DashboardMock } from "./mockups/DashboardMock";
import { HeatmapMock } from "./mockups/HeatmapMock";
import { ChartMock } from "./mockups/ChartMock";
import { PortfolioMock } from "./mockups/PortfolioMock";
import { WatchlistMock } from "./mockups/WatchlistMock";

const SCREENS = [
  { id: "Dashboard", icon: LayoutDashboard, render: (c: LiveCoin[]) => <DashboardMock coins={c} /> },
  { id: "Heatmap", icon: Grid3x3, render: () => <HeatmapMock /> },
  { id: "Charts", icon: CandlestickChart, render: () => <ChartMock /> },
  { id: "Portfolio", icon: Wallet, render: (c: LiveCoin[]) => <PortfolioMock coins={c} /> },
  { id: "Watchlist", icon: Star, render: (c: LiveCoin[]) => <WatchlistMock coins={c} /> },
];

export function LiveLookInside({ coins }: { coins: LiveCoin[] }) {
  const [active, select] = useAutoTour(SCREENS.length, 3400);
  const Screen = SCREENS[active];

  return (
    <section id="inside" className="relative mx-auto max-w-content px-5 py-20 sm:px-8">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-ink-muted">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
          </span>
          Live demo · auto-touring
        </span>
        <h2 className="mt-4 text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold tracking-tight">
          A live look inside Meridian
        </h2>
        <p className="mt-4 text-ink-muted">
          Watch it navigate itself — or jump to any screen. This is the real interface, running live.
        </p>
      </div>

      <div className="relative mx-auto max-w-4xl">
        <div className="pointer-events-none absolute -inset-10 -z-10 rounded-[3rem] bg-gradient-to-tr from-brand/15 via-violet-glow/10 to-sky-glow/10 blur-3xl" />
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-base shadow-[0_40px_100px_-30px_rgba(0,0,0,0.85)]">
          {/* title bar */}
          <div className="flex items-center gap-3 border-b border-white/8 bg-card/80 px-4 py-2.5">
            <div className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
              <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
              <span className="h-3 w-3 rounded-full bg-[#28C840]" />
            </div>
            <div className="mx-auto rounded-md bg-base/80 px-3 py-1 text-[11px] text-ink-muted">
              app.meridian.io/{Screen.id.toLowerCase()}
            </div>
          </div>

          <div className="flex">
            {/* sidebar nav */}
            <nav className="flex w-14 flex-col items-center gap-1 border-r border-white/8 bg-card/40 py-3 sm:w-44 sm:items-stretch sm:px-3">
              <div className="mb-3 hidden px-2 sm:block">
                <Logo size={22} />
              </div>
              <div className="mb-3 flex justify-center sm:hidden">
                <Logo showWord={false} size={22} />
              </div>
              {SCREENS.map((s, i) => {
                const on = i === active;
                return (
                  <button
                    key={s.id}
                    onClick={() => select(i)}
                    className={`flex items-center justify-center gap-2.5 rounded-lg px-2 py-2.5 text-sm transition-colors sm:justify-start ${
                      on ? "bg-brand/15 text-brand" : "text-ink-muted hover:bg-elevated hover:text-ink"
                    }`}
                  >
                    <s.icon className="h-4 w-4 shrink-0" />
                    <span className="hidden sm:inline">{s.id}</span>
                  </button>
                );
              })}
            </nav>

            {/* screen */}
            <div className="relative h-[340px] flex-1 sm:h-[400px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={Screen.id}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  {Screen.render(coins)}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* progress dots */}
          <div className="flex items-center justify-center gap-2 border-t border-white/8 py-3">
            {SCREENS.map((s, i) => (
              <button
                key={s.id}
                onClick={() => select(i)}
                aria-label={`Go to ${s.id}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === active ? "w-6 bg-brand" : "w-1.5 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
