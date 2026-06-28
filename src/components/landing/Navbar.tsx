import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, ArrowRight } from "lucide-react";
import { Logo } from "../Logo";
import { MobileMenu } from "./MobileMenu";

export const NAV_LINKS = ["Markets", "Heatmap", "Portfolio", "Watchlist", "Docs"];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled ? "border-b border-white/5 bg-base/80 backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-content items-center justify-between px-5 py-3.5 sm:px-8">
          <a href="#top" aria-label="Meridian home">
            <Logo />
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="text-sm font-medium text-ink-muted transition-colors hover:text-ink"
              >
                {l}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-2.5 md:flex">
            <Link
              to="/signup?mode=signin"
              className="rounded-full px-4 py-2 text-sm font-semibold text-ink-muted transition-colors hover:text-ink"
            >
              Sign in
            </Link>
            <a
              href="https://meridian-xi.vercel.app/"
              className="group inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white shadow-[0_4px_20px_rgba(99,102,241,0.35)] transition hover:bg-brand-hover"
            >
              Launch App
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink md:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </nav>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
