import { useState } from "react";
import { motion } from "framer-motion";
import { useSearchParams, Link } from "react-router-dom";
import { Eye, EyeOff, ArrowRight, TrendingUp } from "lucide-react";
import { Logo } from "../components/Logo";

const APP_URL = "https://meridian-xi.vercel.app/";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

function InputField({
  label,
  type,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword ? (show ? "text" : "password") : type;

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-ink/80">{label}</label>
      <div className="relative">
        <input
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-ink placeholder:text-ink-muted/50 outline-none transition focus:border-brand/60 focus:bg-white/[0.06] focus:ring-1 focus:ring-brand/30"
          required
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted transition hover:text-ink"
            tabIndex={-1}
          >
            {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
      </div>
    </div>
  );
}

function SignUpForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    window.location.href = APP_URL;
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <InputField label="Full name" type="text" placeholder="Jonathan Doe" value={name} onChange={setName} />
      <InputField label="Email" type="email" placeholder="you@example.com" value={email} onChange={setEmail} />
      <InputField label="Password" type="password" placeholder="Min. 8 characters" value={password} onChange={setPassword} />

      <button
        type="submit"
        className="group mt-2 inline-flex items-center justify-between gap-4 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-[0_6px_28px_rgba(99,102,241,0.4)] transition hover:bg-brand-hover hover:brightness-110"
      >
        Create account
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </button>

      <p className="text-center text-xs text-ink-muted">
        Already have an account?{" "}
        <Link to="/signup?mode=signin" className="text-brand transition hover:text-brand-hover">
          Sign in
        </Link>
      </p>
    </form>
  );
}

function SignInForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    window.location.href = APP_URL;
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <InputField label="Email" type="email" placeholder="you@example.com" value={email} onChange={setEmail} />
      <InputField label="Password" type="password" placeholder="Your password" value={password} onChange={setPassword} />

      <button
        type="submit"
        className="group mt-2 inline-flex items-center justify-between gap-4 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-[0_6px_28px_rgba(99,102,241,0.4)] transition hover:bg-brand-hover hover:brightness-110"
      >
        Sign in
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </button>

      <p className="text-center text-xs text-ink-muted">
        Don&apos;t have an account?{" "}
        <Link to="/signup" className="text-brand transition hover:text-brand-hover">
          Sign up
        </Link>
      </p>
    </form>
  );
}

export function SignUpPage() {
  const [params] = useSearchParams();
  const [mode, setMode] = useState<"signup" | "signin">(
    params.get("mode") === "signin" ? "signin" : "signup"
  );

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-base px-5 py-16">
      {/* Background glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-0 h-[500px] w-[500px] rounded-full bg-brand/15 blur-[140px]" />
        <div className="absolute -right-24 bottom-0 h-[500px] w-[500px] rounded-full bg-violet-glow/15 blur-[140px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.04)_0%,transparent_70%)]" />
      </div>

      {/* Logo */}
      <motion.div
        custom={0}
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="relative mb-10"
      >
        <Link to="/">
          <Logo />
        </Link>
      </motion.div>

      {/* Card */}
      <motion.div
        custom={1}
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="relative w-full max-w-[420px] overflow-hidden rounded-3xl border border-white/10 bg-card/60 p-8 shadow-[0_32px_80px_rgba(0,0,0,0.5)] backdrop-blur-xl"
      >
        {/* Subtle top glow line */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent" />

        {/* Badge */}
        <div className="mb-6 flex items-center gap-2 text-xs font-medium text-ink-muted">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-up opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-up" />
          </span>
          Live market data · Free forever
        </div>

        {/* Heading */}
        <h1 className="text-2xl font-extrabold tracking-tight text-ink">
          {mode === "signup" ? (
            <>
              Start tracking{" "}
              <span className="inline-flex items-center gap-1">
                markets
                <TrendingUp className="mb-0.5 inline h-5 w-5 text-up" />
              </span>
            </>
          ) : (
            "Welcome back"
          )}
        </h1>
        <p className="mt-1.5 text-sm text-ink-muted">
          {mode === "signup"
            ? "Create your free Meridian account."
            : "Sign in to your Meridian account."}
        </p>

        {/* Tab switcher */}
        <div className="mt-6 flex rounded-xl border border-white/8 bg-white/[0.03] p-1">
          {(["signup", "signin"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setMode(tab)}
              className={`flex-1 rounded-lg py-2 text-sm font-semibold transition-all ${
                mode === tab
                  ? "bg-brand text-white shadow-[0_2px_12px_rgba(99,102,241,0.4)]"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              {tab === "signup" ? "Sign up" : "Sign in"}
            </button>
          ))}
        </div>

        {/* Form */}
        <div className="mt-6">
          {mode === "signup" ? <SignUpForm /> : <SignInForm />}
        </div>
      </motion.div>

      {/* Footer note */}
      <motion.p
        custom={2}
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="relative mt-8 text-center text-xs text-ink-muted/60"
      >
        No credit card required · No API key · Open source
      </motion.p>
    </div>
  );
}
