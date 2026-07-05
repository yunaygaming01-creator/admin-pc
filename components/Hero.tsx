"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Truck, Headset } from "lucide-react";
import PCVisual from "./PCVisual";

const features = [
  { icon: ShieldCheck, label: "100% Sifat kafolatlangan" },
  { icon: Truck, label: "Tez yetkazib berish" },
  { icon: Headset, label: "24/7 Qo'llab-quvvatlash" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-36 pb-20 sm:pt-44 sm:pb-28 overflow-hidden"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 bg-red-radial" />
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[560px] w-[560px] rounded-full bg-red/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-10 items-center">
          {/* Copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white/5 px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-ink-muted"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-red animate-pulse-glow" />
              O&apos;ZBEKISTON • №1 KOMPYUTER DO&apos;KONI
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.08 }}
              className="mt-6 font-display font-extrabold leading-[1.05] tracking-tight text-4xl sm:text-5xl xl:text-[3.4rem] text-balance"
            >
              O&apos;ZBEKISTONDAGI YIRIK{" "}
              <span className="text-red">KOMPYUTER</span> DO&apos;KONI
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.16 }}
              className="mt-5 max-w-lg text-base sm:text-lg text-ink-muted"
            >
              Gaming va kuchli kompyuterlar, sifatli periferiyalar va
              ishonchli xizmatlar — barchasi bir joyda, ADMIN PC&apos;da.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#products"
                className="group inline-flex items-center gap-2 rounded-premium-sm bg-red px-6 py-3.5 text-sm font-semibold text-white shadow-glow-lg hover:bg-red-glow transition-colors"
              >
                Mahsulotlarni ko&apos;rish
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-premium-sm border border-border-strong px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/5 transition-colors"
              >
                Biz haqimizda
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.32 }}
              className="mt-11 grid grid-cols-1 xs:grid-cols-3 sm:grid-cols-3 gap-3"
            >
              {features.map((f) => (
                <div
                  key={f.label}
                  className="glass rounded-premium-sm flex items-center gap-2.5 px-3.5 py-3"
                >
                  <f.icon size={17} className="text-red shrink-0" />
                  <span className="text-xs sm:text-[13px] text-ink-muted leading-tight">
                    {f.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
            className="relative"
          >
            <PCVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
