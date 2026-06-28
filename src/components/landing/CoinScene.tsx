import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Coin, type CoinSpec } from "./Coin";

/** Coins arranged along an implied curved "track", at varying depths. */
const SPECS: CoinSpec[] = [
  { symbol: "BTC", x: 52, y: 16, size: 132, depth: 1.0, delay: 0.1, floatRange: 16, rotate: -6 },
  { symbol: "ETH", x: 20, y: 30, size: 104, depth: 0.85, delay: 0.25, floatRange: 13, rotate: 8 },
  { symbol: "SOL", x: 76, y: 38, size: 92, depth: 0.8, delay: 0.4, floatRange: 14, rotate: -10 },
  { symbol: "XRP", x: 34, y: 60, size: 78, depth: 0.6, delay: 0.55, floatRange: 11, rotate: 6 },
  { symbol: "BNB", x: 64, y: 66, size: 86, depth: 0.65, delay: 0.7, floatRange: 12, rotate: -4 },
  { symbol: "ADA", x: 14, y: 74, size: 66, depth: 0.45, delay: 0.85, floatRange: 9, rotate: 10 },
];

export function CoinScene() {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(rawX, { stiffness: 60, damping: 18 });
  const py = useSpring(rawY, { stiffness: 60, damping: 18 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    rawX.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    rawY.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };
  const onLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative h-[360px] w-full sm:h-[440px] lg:h-[560px]"
      aria-hidden="true"
    >
      {/* ambient glows */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-glow/30 blur-[90px]" />
      <div className="pointer-events-none absolute right-6 top-1/2 h-56 w-56 rounded-full bg-brand/25 blur-[80px]" />
      <div className="pointer-events-none absolute bottom-6 left-10 h-48 w-48 rounded-full bg-sky-glow/20 blur-[80px]" />

      {/* the curved track ribbon */}
      <motion.svg
        viewBox="0 0 600 560"
        className="absolute inset-0 h-full w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 1 }}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="track" x1="0" y1="0" x2="600" y2="560" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#863bff" stopOpacity="0.0" />
            <stop offset="0.4" stopColor="#6366F1" stopOpacity="0.55" />
            <stop offset="0.75" stopColor="#47bfff" stopOpacity="0.5" />
            <stop offset="1" stopColor="#47bfff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M40 120 C 180 40, 240 200, 360 200 S 540 360, 470 460 S 200 520, 120 470"
          fill="none"
          stroke="url(#track)"
          strokeWidth="42"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.2, duration: 1.6, ease: "easeInOut" }}
          style={{ filter: "blur(0.5px)" }}
        />
      </motion.svg>

      {SPECS.map((s) => (
        <Coin key={s.symbol} spec={s} px={px} py={py} />
      ))}
    </div>
  );
}
