"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative overflow-hidden rounded-premium-lg glass-strong px-6 sm:px-12 py-12 sm:py-14 text-center"
        >
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-64 w-64 rounded-full bg-red/20 blur-[100px]" />
          <div className="relative">
            <span className="font-mono text-[11px] tracking-[0.2em] text-red">
              // OBUNA
            </span>
            <h2 className="mt-3 font-display font-bold text-2xl sm:text-3xl tracking-tight">
              Chegirmalardan birinchi bo&apos;lib xabar toping
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ink-muted max-w-md mx-auto">
              Yangi mahsulotlar, aksiyalar va maxsus takliflarni to&apos;g&apos;ridan-to&apos;g&apos;ri emailingizga yuboramiz.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-7 mx-auto flex max-w-md flex-col sm:flex-row gap-3"
            >
              <input
                type="email"
                required
                placeholder="Email manzilingiz"
                className="w-full rounded-premium-sm border border-border bg-white/5 px-4 py-3.5 text-sm outline-none placeholder:text-ink-faint focus:border-red transition-colors"
              />
              <button className="inline-flex items-center justify-center gap-2 rounded-premium-sm bg-red px-6 py-3.5 text-sm font-semibold text-white shadow-glow hover:bg-red-glow transition-colors shrink-0">
                Obuna bo&apos;lish
                <Send size={15} />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
