import { motion } from "framer-motion";
import { Zap, Globe, ShieldCheck, BadgeDollarSign } from "lucide-react";

const STATS = [
  { icon: Globe, value: "10,000+", label: "Crypto & stock assets" },
  { icon: Zap, value: "Realtime", label: "Streaming via Binance" },
  { icon: BadgeDollarSign, value: "$0", label: "Free forever, no key" },
  { icon: ShieldCheck, value: "WCAG AA", label: "Accessible by design" },
];

export function StatsBand() {
  return (
    <section className="mx-auto max-w-content px-5 py-14 sm:px-8">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="card flex flex-col gap-2 p-5"
          >
            <s.icon className="h-5 w-5 text-brand" />
            <div className="text-2xl font-extrabold tracking-tight">{s.value}</div>
            <div className="text-sm text-ink-muted">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
