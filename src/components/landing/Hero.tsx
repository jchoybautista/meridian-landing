import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { TrendingUp, LineChart, Activity, ArrowRightCircle, Play } from "lucide-react";
import { CoinScene } from "./CoinScene";
import { CoinLogo } from "../CoinLogo";
import type { LiveCoin } from "../../data/mockLive";

const VIDEO_SRC =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_065045_c44942da-53c6-4804-b734-f9e07fc22e08.mp4";

const FADE_DURATION = 0.5;

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Hero({ coins }: { coins: LiveCoin[] }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let rafId: number;

    function updateFade() {
      if (!video || !video.duration) { rafId = requestAnimationFrame(updateFade); return; }
      const { currentTime, duration } = video;
      if (currentTime < FADE_DURATION) {
        video.style.opacity = String(currentTime / FADE_DURATION);
      } else if (duration - currentTime <= FADE_DURATION) {
        video.style.opacity = String(Math.max(0, (duration - currentTime) / FADE_DURATION));
      } else {
        video.style.opacity = "1";
      }
      rafId = requestAnimationFrame(updateFade);
    }

    function onCanPlay() { video!.play().catch(() => {}); rafId = requestAnimationFrame(updateFade); }
    function onEnded() {
      video!.style.opacity = "0";
      setTimeout(() => { if (video) { video.currentTime = 0; video.play(); } }, 100);
    }

    video.addEventListener("canplay", onCanPlay, { once: true });
    video.addEventListener("ended", onEnded);
    video.play().catch(() => {});

    return () => { cancelAnimationFrame(rafId); video.removeEventListener("ended", onEnded); };
  }, []);

  const tickerRow = [...coins, ...coins];

  return (
    <section id="top" className="relative flex min-h-screen flex-col overflow-hidden">

      {/* ── Background layers ── */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover opacity-0"
          muted
          playsInline
        >
          <source src={VIDEO_SRC} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-base/30" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-base" />
      </div>

      {/* ── Main content ── */}
      <div className="relative z-10 mx-auto grid w-full max-w-content flex-1 grid-cols-1 items-center gap-8 px-5 pt-28 sm:px-8 sm:pt-32 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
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
              href="https://meridian-xi.vercel.app/"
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

      {/* ── Bottom crypto ticker (hero.html style) ── */}
      <div className="relative z-10 w-full pb-10">
        <div className="mx-auto flex max-w-5xl items-center gap-10 px-5 sm:px-8">
          <p className="flex-shrink-0 text-sm leading-snug text-ink-muted/60">
            Popular Crypto coins
          </p>
          <div
            className="flex-1 overflow-hidden"
            style={{
              WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
              maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            }}
          >
            <div className="flex w-max animate-marquee items-center gap-10">
              {tickerRow.map((c, i) => (
                <div key={`${c.symbol}-${i}`} className="flex flex-shrink-0 items-center gap-2">
                  <CoinLogo symbol={c.symbol} size={20} />
                  <span className="text-sm font-semibold text-ink/70">{c.symbol}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
