import { motion } from "framer-motion";
import { ArrowRightCircle } from "lucide-react";

export function CtaBand() {
  return (
    <section className="mx-auto max-w-content px-5 py-20 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl border border-white/10 px-6 py-16 text-center sm:px-16"
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand/25 via-violet-deep/20 to-base" />
        <div className="absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full bg-violet-glow/30 blur-[100px]" />
        <div className="absolute -bottom-24 -left-10 -z-10 h-72 w-72 rounded-full bg-brand/25 blur-[100px]" />

        <h2 className="mx-auto max-w-2xl text-[clamp(1.9rem,4.5vw,3rem)] font-extrabold leading-tight tracking-tight">
          Start tracking the markets in seconds
        </h2>
        <p className="mx-auto mt-4 max-w-md text-ink-muted">
          No sign-up, no API key, no cost. Open Meridian and the data is already live.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="https://meridian-xi.vercel.app/"
            className="group inline-flex items-center gap-2 rounded-full bg-brand px-7 py-4 text-sm font-semibold text-white shadow-[0_6px_28px_rgba(99,102,241,0.45)] transition hover:bg-brand-hover hover:brightness-110"
          >
            Launch Meridian
            <ArrowRightCircle className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#features"
            className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.03] px-7 py-4 text-sm font-semibold text-ink transition hover:bg-white/[0.07]"
          >
            Explore features
          </a>
        </div>
      </motion.div>
    </section>
  );
}
