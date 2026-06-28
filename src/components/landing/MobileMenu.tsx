import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { X, ArrowRight } from "lucide-react";
import { Logo } from "../Logo";
import { NAV_LINKS } from "./Navbar";

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="fixed right-0 top-0 z-50 flex h-[100dvh] w-[min(86vw,340px)] flex-col border-l border-white/10 bg-card p-6 shadow-[-12px_0_48px_rgba(0,0,0,0.5)] md:hidden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink-muted hover:text-ink"
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="my-6 h-px bg-white/10" />

            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((l, i) => (
                <motion.a
                  key={l}
                  href={`#${l.toLowerCase()}`}
                  onClick={onClose}
                  className="rounded-lg px-3 py-3 text-lg font-semibold text-ink transition-colors hover:bg-elevated"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.16 + i * 0.06 }}
                >
                  {l}
                </motion.a>
              ))}
            </nav>

            <div className="mt-auto flex flex-col gap-3">
              <a
                href="https://meridian-xi.vercel.app/"
                onClick={onClose}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white"
              >
                Launch App <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/signup?mode=signin"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-ink"
              >
                Sign in
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
