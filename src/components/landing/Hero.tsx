import { motion } from "framer-motion";
import { TrendingUp, LineChart, Activity, ArrowRightCircle, Play } from "lucide-react";
import { CoinScene } from "./CoinScene";

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      {/* layered background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="grid-backdrop absolute inset-0 opacity-60" />
        <div className="absolute -left-32 top-10 h-[420px] w-[420px] rounded-full bg-brand/20 blur-[120px]" />
        <div className="absolute right-0 top-0 h-[460px] w-[460px] rounded-full bg-violet-glow/20 blur-[130px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-base" />
      </div>

      <div className="relative mx-auto grid max-w-content grid-cols-1 items-center gap-8 px-5 pb-10 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pb-20">
        {/* copy */}
        <div className="max-w-[600px]">
          <motion.span
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-ink-muted backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-up opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-up" />
            </span>
            Live market data · Realtime via Binance
          </motion.span>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-5 text-[clamp(2.1rem,6vw,3.85rem)] font-extrabold leading-[1.04] tracking-tight"
          >
            Track every{" "}
            <span className="relative whitespace-nowrap">
              <TrendingUp className="mb-1 inline h-[0.9em] w-[0.9em] text-up" /> market
            </span>{" "}
            in <span className="text-gradient">real time</span>
            <LineChart className="mx-1.5 mb-1 inline h-[0.78em] w-[0.78em] text-brand" />, all in one{" "}
            <span className="whitespace-nowrap">
              place
              <Activity className="ml-1.5 mb-1 inline h-[0.78em] w-[0.78em] text-violet-glow" />
            </span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-5 max-w-[540px] text-[clamp(0.95rem,2.4vw,1.12rem)] leading-relaxed text-ink-muted"
          >
            Crypto and stocks, live in one dashboard. Stream prices, read market-cap
            heatmaps, chart candles tick-by-tick, and simulate a portfolio — free, open,
            and beautifully fast.
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#top"
              className="group inline-flex items-center justify-between gap-6 rounded-full bg-brand px-6 py-4 text-sm font-semibold text-white shadow-[0_6px_28px_rgba(99,102,241,0.4)] transition hover:bg-brand-hover hover:brightness-110 sm:min-w-[210px]"
            >
              Launch Meridian
              <ArrowRightCircle className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#inside"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-6 py-4 text-sm font-semibold text-ink transition hover:bg-white/[0.07]"
            >
              <Play className="h-4 w-4 fill-current" />
              View live demo
            </a>
          </motion.div>

          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-8 flex items-center gap-6 text-xs text-ink-muted"
          >
            <span>10,000+ assets</span>
            <span className="h-3 w-px bg-white/15" />
            <span>No account needed</span>
            <span className="h-3 w-px bg-white/15" />
            <span className="text-up">$0 forever</span>
          </motion.div>
        </div>

        {/* coin scene */}
        <div className="relative">
          <CoinScene />
        </div>
      </div>
    </section>
  );
}
