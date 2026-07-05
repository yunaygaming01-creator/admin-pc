"use client";

import { motion } from "framer-motion";
import { stats } from "@/lib/data";

export default function Stats() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-premium-lg px-6 sm:px-10 py-10 sm:py-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
              className="text-center lg:text-left lg:border-l lg:first:border-l-0 lg:border-border lg:pl-8 lg:first:pl-0"
            >
              <p className="font-display font-extrabold text-3xl sm:text-4xl text-red font-tabular">
                {s.value}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-ink-muted">
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
