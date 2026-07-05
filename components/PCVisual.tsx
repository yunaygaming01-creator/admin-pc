"use client";

import { motion } from "framer-motion";

const chips = [
  { label: "RTX 4080", top: "8%", left: "-6%", delay: 0 },
  { label: "32GB DDR5", top: "38%", left: "-12%", delay: 0.6 },
  { label: "240Hz", top: "70%", left: "-4%", delay: 1.2 },
];

export default function PCVisual() {
  return (
    <div className="relative mx-auto aspect-square max-w-[460px]">
      {/* glow backdrop */}
      <div className="absolute inset-6 rounded-full bg-red/20 blur-[90px]" />

      {/* floating spec chips */}
      {chips.map((c) => (
        <motion.div
          key={c.label}
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: c.delay,
          }}
          style={{ top: c.top, left: c.left }}
          className="hidden sm:flex absolute z-20 items-center gap-2 glass rounded-premium-sm px-3 py-2 shadow-soft"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-red" />
          <span className="font-mono text-[11px] text-white/90 tracking-wide">
            {c.label}
          </span>
        </motion.div>
      ))}

      {/* PC tower */}
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 h-full w-full rounded-premium-lg glass-strong shadow-soft-lg overflow-hidden"
      >
        {/* top vent lines */}
        <div className="absolute top-0 left-0 right-0 h-10 flex gap-1.5 px-6 pt-3">
          {Array.from({ length: 14 }).map((_, i) => (
            <span key={i} className="h-full w-0.5 bg-white/10 rounded-full" />
          ))}
        </div>

        {/* central RGB fan ring */}
        <div className="absolute inset-0 grid place-items-center">
          <div className="relative h-52 w-52 sm:h-64 sm:w-64">
            <div className="absolute inset-0 rounded-full border-2 border-red/40" />
            <div className="absolute inset-3 rounded-full border border-white/10" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
              className="absolute inset-6 rounded-full"
              style={{
                background:
                  "conic-gradient(from 0deg, #FF2D2D, transparent 30%, transparent 70%, #FF2D2D)",
                maskImage:
                  "radial-gradient(circle, transparent 60%, black 62%)",
                WebkitMaskImage:
                  "radial-gradient(circle, transparent 60%, black 62%)",
              }}
            />
            <div className="absolute inset-10 rounded-full bg-base-elevated border border-white/10 grid place-items-center shadow-glow">
              <span className="font-display font-extrabold text-red text-lg tracking-tight">
                RGB
              </span>
            </div>
          </div>
        </div>

        {/* bottom spec strip */}
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
          <div className="glass rounded-premium-sm px-4 py-3 flex items-center justify-between">
            <div>
              <p className="font-mono text-[10px] text-ink-faint tracking-wider">
                ADMIN PC BUILD
              </p>
              <p className="text-sm font-semibold">ROG Strix Vengeance</p>
            </div>
            <span className="h-2.5 w-2.5 rounded-full bg-red shadow-glow animate-pulse-glow" />
          </div>
        </div>

        {/* animated glow sweep */}
        <motion.div
          animate={{ opacity: [0.15, 0.35, 0.15] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -inset-1 rounded-premium-lg"
          style={{
            background:
              "linear-gradient(120deg, transparent 20%, rgba(255,45,45,0.25) 50%, transparent 80%)",
          }}
        />
      </motion.div>
    </div>
  );
}
